import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const AllAppointments = () => {

  const { aToken, appointments, getAllAppointments, cancelAppointment } = useContext(AdminContext)
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext)

  useEffect(() => { if(aToken){ getAllAppointments() } }, [aToken])

  return (
    <div className='w-full max-w-[70%] mt-2 px-4'>
      <p className='mb-3 text-xl font-semibold text-gray-700'>All Appointments</p>

      <div className='bg-white rounded-xl shadow-sm border border-gray-200 text-sm max-h-[90vh] overflow-y-auto'>
        
        <div className='hidden sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] py-3 px-5 border-b border-gray-200 bg-gray-50 text-gray-600 font-medium'>
          <p>#</p><p>Patient</p><p>Age</p><p>Date & Time</p><p>Doctor</p><p>Fees</p><p>Actions</p>
        </div>

        {appointments.map((item, index) => (
          <div key={index} className='sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] flex flex-wrap justify-between items-center py-3 px-5 border-b border-gray-100 hover:bg-gray-50'>
            <p className='max-sm:hidden'>{index + 1}</p>

            <div className='flex items-center gap-3'>
              <img className='w-9 h-9 rounded-full' src={item.userData.image} alt="" />
              <p>{item.userData.name}</p>
            </div>

            <p className='max-sm:hidden'>{calculateAge(item.userData.dob)}</p>

            <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>

            <div className='flex items-center gap-3'>
              <img className='w-9 h-9 rounded-full bg-gray-200' src={item.docData.image} alt="" />
              <p>{item.docData.name}</p>
            </div>

            <p className='font-medium'>{currency}{item.amount}</p>

            {item.cancelled ? 
              <p className='text-red-500 font-semibold text-xs'>Cancelled</p>
             : item.isCompleted ?
             <p className='text-green-500 font-semibold text-xs'>Completed</p>: <img onClick={() => cancelAppointment(item._id)} className='w-7 cursor-pointer opacity-70 hover:opacity-100' src={assets.cancel_icon} alt="" />
            }
          </div>
        ))}

      </div>
    </div>
  )
}

export default AllAppointments
