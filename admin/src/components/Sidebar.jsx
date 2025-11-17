import React, { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { DoctorContext } from '../context/DoctorContext'

const Sidebar = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  return (
    <div className='min-h-screen bg-white border-r border-gray-200 w-72 flex-shrink-0'>
      {aToken && (
        <ul className='text-[#515151] mt-6'>
          <NavLink
            to='/admin-dashboard'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-9 cursor-pointer transition-all duration-200 hover:bg-[#F2F3FF] ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5f6fff]' : ''
              }`
            }
          >
            <img src={assets.home_icon} alt='dashboard' className='w-5' />
            <p className='text-base font-medium hidden md:block'>Dashboard</p>
          </NavLink>

          <NavLink
            to='/all-appointments'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-9 cursor-pointer transition-all duration-200 hover:bg-[#F2F3FF] ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5f6fff]' : ''
              }`
            }
          >
            <img src={assets.appointment_icon} alt='appointments' className='w-5' />
            <p className='text-base font-medium hidden md:block'>Appointments</p>
          </NavLink>

          <NavLink
            to='/add-doctor'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-9 cursor-pointer transition-all duration-200 hover:bg-[#F2F3FF] ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5f6fff]' : ''
              }`
            }
          >
            <img src={assets.add_icon} alt='add doctor' className='w-5' />
            <p className='text-base font-medium hidden md:block'>Add Doctor</p>
          </NavLink>

          <NavLink
            to='/doctor-list'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-9 cursor-pointer transition-all duration-200 hover:bg-[#F2F3FF] ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5f6fff]' : ''
              }`
            }
          >
            <img src={assets.people_icon} alt='doctor list' className='w-5' />
            <p className='text-base font-medium hidden md:block'>Doctors List</p>
          </NavLink>
        </ul>
      )}

      {dToken && (
        <ul className='text-[#515151] mt-6'>
          <NavLink
            to='/doctor-dashboard'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-9 cursor-pointer transition-all duration-200 hover:bg-[#F2F3FF] ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5f6fff]' : ''
              }`
            }
          >
            <img src={assets.home_icon} alt='dashboard' className='w-5' />
            <p className='text-base font-medium hidden md:block'>Dashboard</p>
          </NavLink>

          <NavLink
            to='/doctor-appointments'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-9 cursor-pointer transition-all duration-200 hover:bg-[#F2F3FF] ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5f6fff]' : ''
              }`
            }
          >
            <img src={assets.appointment_icon} alt='appointments' className='w-5' />
            <p className='text-base font-medium hidden md:block'>Appointments</p>
          </NavLink>

          <NavLink
            to='/doctor-profile'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-9 cursor-pointer transition-all duration-200 hover:bg-[#F2F3FF] ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5f6fff]' : ''
              }`
            }
          >
            <img src={assets.people_icon} alt='doctor list' className='w-5' />
            <p className='text-base font-medium hidden md:block'>Profile</p>
          </NavLink>
        </ul>
      )}
    </div>
  )
}

export default Sidebar
