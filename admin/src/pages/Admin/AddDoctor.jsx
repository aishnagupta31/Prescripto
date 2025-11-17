import React from 'react'
import { assets } from '../../assets/assets'
import { useState } from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const AddDoctor = () => {

    const [docImg, setDocImg] = useState(false)
    const[name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [experience, setExperience] = useState('1 Year');
    const [fees, setFees] = useState('');
    const [about, setAbout] = useState('');
    const [speciality, setSpeciality] = useState('General physician');
    const [degree, setDegree] = useState('');
    const [address1, setAddress1] = useState('');
    const [address2, setAddress2] = useState('');

    const {backendUrl, aToken} = useContext(AdminContext);

    const onSubmitHandler = async (event) => {
        event.preventDefault()

        try{
            if(!docImg){
                return toast.error('Image not selected')
            }
            const formData = new FormData();
            formData.append('image', docImg)
            formData.append('name', name)
            formData.append('email', email)
            formData.append('password', password)
            formData.append('experience', experience)
            formData.append('fees', Number(fees))
            formData.append('about', about)
            formData.append('speciality', speciality)
            formData.append('degree', degree)
            formData.append('address', JSON.stringify({line1:address1, line2:address2}))

            const {data} = await axios.post(backendUrl + '/api/admin/add-doctor', formData, {
                headers: {
                    'aToken': aToken,
                    'Content-Type': 'multipart/form-data'
                }
            })
            if(data.success){
                toast.success(data.message)
                setDocImg(false);
                setName('');
                setPassword('');
                setEmail('');
                setAddress1('');
                setAddress2('');
                setDegree('');
                setAbout('');
                setFees('');
            }else{
                toast.error(data.message)
            }
        }catch (error){
            console.error(error)
            toast.error('Something went wrong while adding doctor')
        }
    }
   return ( 
    <form onSubmit={onSubmitHandler} className='m-5 w-full'>
        <p className='mb-3 text-lg font-medium'>Add Doctor</p>
        <div className='bg-white px-8 py-8 border border-gray-200 rounded-md w-full max-w-5xl max-h-[80vh] overflow-y-scroll'>
            <div className='flex items-center gap-4 mb-8 text-gray-500'>
                <label htmlFor='doc-img'>
                    <img className='w-16 bg-gray-100 rounded-full cursor-pointer' src={docImg ?URL.createObjectURL(docImg) : assets.upload_area} alt="" />
                </label>

                <input onChange={(e)=>setDocImg(e.target.files[0])} type="file" id='doc-img' hidden/>
                <p>Upload doctor <br /> picture</p>
            </div>

            <div className='flex flex-col lg:flex-row items-start gap-10 text-gray-600'>
                <div className='flex flex-col gap-4 w-full lg:w-1/2'>
                    <div>
                        <p>Doctor name</p>
                        <input onChange={(e)=> setName(e.target.value)} value={name} className='border border-gray-300 rounded-lg px-3 py-2 w-full outline-none focus:border-[#5f6fff]' type="text" placeholder='Name' required/>
                    </div>

                    <div>
                        <p>Doctor Email</p>
                        <input onChange={(e)=> setEmail(e.target.value)} value={email} className='border border-gray-300 rounded-lg px-3 py-2 w-full outline-none focus:border-[#5f6fff]' type="email" placeholder='Email' required/>
                    </div>

                    <div>
                        <p>Doctor Password</p>
                        <input onChange={(e)=> setPassword(e.target.value)} value={password} className='border border-gray-300 rounded-lg px-3 py-2 w-full outline-none focus:border-[#5f6fff]' type="password" placeholder='Password' required/>
                    </div>

                    <div>
                        <p>Experience</p>
                        <select onChange={(e)=> setExperience(e.target.value)} value={experience} className='border border-gray-300 rounded-lg px-3 py-2 w-full outline-none focus:border-[#5f6fff]'>
                            <option value="1 Year">1 Year</option>
                            <option value="2 Year">2 Year</option>
                            <option value="3 Year">3 Year</option>
                            <option value="4 Year">4 Year</option>
                            <option value="5 Year">5 Year</option>
                            <option value="6 Year">6 Year</option>
                            <option value="7 Year">7 Year</option>
                            <option value="8 Year">8 Year</option>
                            <option value="9 Year">9 Year</option>
                            <option value="10 Year">10 Year</option>
                        </select>
                    </div>

                    <div>
                        <p>Fees</p>
                        <input onChange={(e)=> setFees(e.target.value)} value={fees} className='border border-gray-300 rounded-lg px-3 py-2 w-full outline-none focus:border-[#5f6fff]' type="number" placeholder='fees' required/>
                    </div>
                </div>

                <div className='flex flex-col gap-4 w-full lg:w-1/2'>
                    <div>
                        <p>Speciality</p>
                        <select onChange={(e)=> setSpeciality(e.target.value)} value={speciality} className='border border-gray-300 rounded-lg px-3 py-2 w-full outline-none focus:border-[#5f6fff]'>
                            <option value="General Physician">General Physician</option>
                            <option value="Gynecologist">Gynecologist</option>
                            <option value="Dermatologist">Dermatologist</option>
                            <option value="Pediatricians">Pediatricians</option>
                            <option value="Neurologist">Neurologist</option>
                            <option value="Gastroenterologist">Gastroenterologist</option>
                        </select>
                    </div>

                    <div>
                        <p>Education</p>
                        <input onChange={(e)=> setDegree(e.target.value)} value={degree} className='border border-gray-300 rounded-lg px-3 py-2 w-full outline-none focus:border-[#5f6fff]' type="text" placeholder='Education' required/>
                    </div>

                    <div>
                        <p>Address</p>
                        <input onChange={(e)=> setAddress1(e.target.value)} value={address1} className='border border-gray-300 rounded-lg px-3 py-2 w-full outline-none focus:border-[#5f6fff]' type="text" placeholder='address 1' required/>
                        <input onChange={(e)=> setAddress2(e.target.value)} value={address2} className='border border-gray-300 rounded-lg px-3 py-2 w-full mt-2 outline-none focus:border-[#5f6fff]' type="text" placeholder='address 2' required/>
                    </div>
                </div>
            </div>

            <div className='mt-6 text-gray-600'>
                <p>About Doctor</p>
                <textarea onChange={(e)=> setAbout(e.target.value)} value={about} className='border border-gray-300 rounded-lg px-3 py-2 w-full outline-none focus:border-[#5f6fff]' placeholder='write about doctor' rows={5} required/>
            </div>

            <button type='submit' className='mt-6 bg-[#5f6fff] text-white px-6 py-2 rounded-full hover:bg-[#4b56e6] transition-all w-fit'>Add doctor</button>
        </div>
    </form>
  )
}

export default AddDoctor
