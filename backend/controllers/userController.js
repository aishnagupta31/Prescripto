import validator from 'validator'
import bcrypt from 'bcrypt'
import userModel from '../models/userModel.js'
import jwt from 'jsonwebtoken'
import { v2 as cloudinary } from 'cloudinary'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appointmentModel.js'
import razorpay from 'razorpay'

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password)
      return res.json({ success: false, message: 'Missing details' })
    if (!validator.isEmail(email))
      return res.json({ success: false, message: 'Enter a valid email' })
    const existingUser = await userModel.findOne({ email })
    if (existingUser)
      return res.json({ success: false, message: 'Email already registered' })
    if (password.length < 8)
      return res.json({ success: false, message: 'Password must be at least 8 characters' })
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)
    const newUser = new userModel({ name, email, password: hashedPassword })
    const user = await newUser.save()
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
    res.json({ success: true, token, message: 'Registration successful' })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
}

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await userModel.findOne({ email })
    if (!user) return res.json({ success: false, message: 'User does not exist' })
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.json({ success: false, message: 'Invalid credentials' })
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
    res.json({ success: true, token, message: 'Login successful' })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
}

const getProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id).select('-password')
    if (!user) return res.json({ success: false, message: 'User not found' })
    res.json({ success: true, userData: user })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
}

const updateProfile = async (req, res) => {
  try {
    const { name, phone, address, dob, gender } = req.body
    const imageFile = req.file
    let imageUrl
    if (imageFile) {
      const upload = await cloudinary.uploader.upload(imageFile.path, { resource_type: 'image' })
      imageUrl = upload.secure_url
    }
    const updateData = { name, phone, address, dob, gender }
    if (imageUrl) updateData.image = imageUrl
    await userModel.findByIdAndUpdate(req.user.id, updateData, { new: true })
    res.json({ success: true, message: 'Profile updated successfully' })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

//API to book appointment
const bookAppointment = async (req, res) => {
  try {
    const userId = req.user.id; // ✅ extract userId from JWT middleware
    const { docId, slotDate, slotTime } = req.body;

    // fetch doctor data
    const docData = await doctorModel.findById(docId).select('-password');

    if (!docData.available) {
      return res.json({ success: false, message: 'Doctor not available' });
    }

    // handle slots
    let slots_booked = docData.slots_booked || {};

    if (slots_booked[slotDate]) {
      if (slots_booked[slotDate].includes(slotTime)) {
        return res.json({ success: false, message: 'Slot not available' });
      } else {
        slots_booked[slotDate].push(slotTime);
      }
    } else {
      slots_booked[slotDate] = [slotTime];
    }

    // fetch user info
    const userData = await userModel.findById(userId).select('-password');
    delete docData.slots_booked;

    // create appointment
    const appointmentData = {
      userId,
      docId,
      userData,
      docData,
      amount: docData.fees,
      slotTime, 
      slotDate, 
      date: Date.now(),
    };

    const newAppointment = new appointmentModel(appointmentData);
    await newAppointment.save();

    // update doctor slot info
    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    res.json({ success: true, message: 'Appointment Booked' });
  } catch (error) {
    console.log('Book Appointment Error:', error);
    res.json({ success: false, message: error.message });
  }
};

//API to get user appointments for frontend my-appointments
const listAppointment = async (req, res) => {
  try {
    const userId = req.user.id;

    const appointments = await appointmentModel.find({ userId });

    res.json({ success: true, appointments });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

//API to cancel appointment
const cancelAppointment = async (req, res) => {
  try {
    const appointmentId = req.body.appointmentId;
    const userId = req.user.id;

    console.log("Cancel request - userId:", userId, "appointmentId:", appointmentId);

    const appointmentData = await appointmentModel.findById(appointmentId);
    console.log("appointmentData:", appointmentData);

    if (!appointmentData) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }

    if (appointmentData.userId.toString() !== userId.toString()) {
      return res.status(403).json({ success: false, message: "Unauthorized action" });
    }

    // Cancel the appointment
    await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true });

    // Release slot
    const { docId, slotDate, slotTime } = appointmentData;
    const doctorData = await doctorModel.findById(docId);

    if (doctorData.slots_booked[slotDate]) {
      doctorData.slots_booked[slotDate] = doctorData.slots_booked[slotDate].filter(
        (e) => e !== slotTime
      );
    }

    await doctorModel.findByIdAndUpdate(docId, {
      slots_booked: doctorData.slots_booked,
    });

    return res.json({ success: true, message: "Appointment cancelled" });
  } catch (error) {
    console.log("Cancel Appointment Error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const razorpayInstance = new razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
})

//API to make payment of appoinment using razorpay
const paymentRazorpay = async (req, res) => {
  try {
    const {appointmentId} = req.body
    const appointmentData = await appointmentModel.findById(appointmentId)

    if(!appointmentData || appointmentData.cancelled){
      return res.json({success:false, message: "Appointment Cancelled or not found"})
    }

    //creating options fo razorpay payment
    const options = {
      amount: appointmentData.amount * 100,
      currency: process.env.CURRENCY,
      receipt: appointmentId,
    }

    const order = await razorpayInstance.orders.create(options)

    res.json({success:true, order})
  } catch (error) {
    console.log(error)
    res.json({success: false, message: error.message})
  }
}

//API to verify payment of razorpay
const verifyRazorpay = async (req, res) => {
  try{
    const {razorpay_order_id} = req.body
    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id)

    if(orderInfo.status === 'paid'){
      await appointmentModel.findByIdAndUpdate(orderInfo.receipt, {payment: true})
      res.json({success: true, message: "Payment Successful"})
    } else{
      res.json({success: false, message: "Payment Failed"})
    }
  } catch(error){
    console.log(error)
    res.json({success: false, message: error.message})
  }
}
export { registerUser, loginUser, getProfile, updateProfile, bookAppointment, listAppointment, cancelAppointment, paymentRazorpay, verifyRazorpay}
