import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true,
  },
  docId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'doctor',
    required: true,
  },
  userData: {
    type: Object,
    required: true,
  },
  docData: {
    type: Object,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  slotTime: {
    type: String,
    required: true,
  },
  slotDate: {
    type: String,
    required: true,
  },

  isCompleted: {
    type: Boolean,
    default: false
  },

  payment: {
    type: Boolean,
    default: false,
  },

  cancelled: {
    type: Boolean,
    default: false,
  },

  date: {
    type: Date,
    default: Date.now,
  },
});

const appointmentModel =
  mongoose.models.appointment || mongoose.model('appointment', appointmentSchema);

export default appointmentModel;
