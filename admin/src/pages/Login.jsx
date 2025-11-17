import React from 'react'
import { useState } from 'react'
import { useContext } from 'react';
import { AdminContext } from '../context/AdminContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { DoctorContext } from '../context/DoctorContext';

const Login = () => {

    const [state, setState] = useState('Admin');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const { setAToken, backendUrl } = useContext(AdminContext)
    const { setDToken } = useContext(DoctorContext)

    const onSubmitHandler = async (event) => {
        event.preventDefault()

        try {
            if (state === 'Admin') {
                const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
                if (data.success) {
                    localStorage.setItem('aToken', data.token)
                    setAToken(data.token)
                } else {
                    toast.error(data.message)
                }
            } else {
                const { data } = await axios.post(backendUrl + '/api/doctor/login', { email, password })
                if (data.success) {
                    localStorage.setItem('dToken', data.token)
                    setDToken(data.token)
                    console.log(data.token)
                } else {
                    toast.error(data.message)
                }
            }
        } catch (error) {
            toast.error('Login failed, please try again')
        }
    }

    return (
        <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
            <div className='flex flex-col gap-4 m-auto items-start p-10 w-[380px] sm:w-[430px] bg-white rounded-2xl shadow-[0_-12px_28px_rgba(0,0,0,0.12)] text-[#5E5E5E] text-sm'>

                <p className='text-2xl fon-semibold m-auto'>
                    <span className='text-[#5f6fff]'> {state} </span> Login
                </p>

                <div className='w-full'>
                    <p>Email</p>
                    <input onChange={(e) => setEmail(e.target.value)} value={email} className='w-full p-2 mt-1 rounded bg-[#f1f4ff] outline-none' type="email" required />
                </div>

                <div className='w-full'>
                    <p>Password</p>
                    <input onChange={(e) => setPassword(e.target.value)} value={password} className='w-full p-2 mt-1 rounded bg-[#f1f4ff] outline-none' type="password" required />
                </div>

                <button className='bg-[#5f6fff] text-white w-full py-2 rounded-md text-base'>
                    Login
                </button>

                {
                    state === 'Admin'
                        ? <p>Doctor Login? <span className='text-[#5f6fff] underline cursor-pointer' onClick={() => setState('Doctor')}>Click here</span></p>
                        : <p>Admin Login? <span className='text-[#5f6fff] underline cursor-pointer' onClick={() => setState('Admin')}>Click here</span></p>
                }

            </div>
        </form>
    )
}

export default Login
