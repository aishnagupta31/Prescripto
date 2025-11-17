import React from 'react'
import { useContext } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { useEffect } from 'react'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const DoctorAppointments = () => {

  const { dToken, appointments, getAppointments, cancelAppointment, completeAppointment } = useContext(DoctorContext)
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext)

  useEffect(() => {
    if (dToken) {
      getAppointments()
    }
  }, [dToken])

  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium'>All Appointments</p>

      <div className='bg-white rounded text-sm max-h-[80vh] min-h-[50vh] overflow-y-scroll'>

        <div className='max-sm:hidden grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] gap-1 py-3 px-6 border-b border-gray-200'>
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        {
          appointments.reverse().map((item, index) => (
            <div
              className='flex flex-col sm:grid sm:grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] gap-3 sm:gap-1 border-b border-gray-200 py-4 px-6 text-gray-600 hover:bg-gray-100'
              key={index}
            >
              <p className='hidden sm:block'>{index + 1}</p>

              <div className='flex items-center gap-3'>
                <img className='w-10 h-10 rounded-full' src={item.userData.image} alt="" />
                <div className='flex flex-col'>
                  <p className='font-medium'>{item.userData.name}</p>
                  <p className='sm:hidden text-xs'>{calculateAge(item.userData.dob)} yrs</p>
                </div>
              </div>

              <div className='flex items-center'>
                <p className='text-xs inline px-3 py-1 rounded-full border border-[#5f6fff] text-[#5f6fff]'>
                  {item.payment ? 'ONLINE' : 'CASH'}
                </p>
              </div>

              <p className='hidden sm:block'>{calculateAge(item.userData.dob)}</p>

              <p className='font-medium'>
                {slotDateFormat(item.slotDate)}, {item.slotTime}
              </p>

              <p className='font-medium'>{currency}{item.amount}</p>

              <div className='flex items-center gap-3'>
                {
                  item.cancelled ? (
                    <p className='text-red-400 text-xs font-medium'>Cancelled</p>
                  ) : item.isCompleted ? (
                    <p className='text-green-500 text-xs font-medium'>Completed</p>
                  ) : (
                    <div className='flex gap-3'>
                      <img
                        onClick={() => cancelAppointment(item._id)}
                        className='w-9 cursor-pointer'
                        src={assets.cancel_icon}
                        alt=""
                      />
                      <img
                        onClick={() => completeAppointment(item._id)}
                        className='w-9 cursor-pointer'
                        src={assets.tick_icon}
                        alt=""
                      />
                    </div>
                  )
                }
              </div>

            </div>
          ))
        }
      </div>
    </div>
  )
}

export default DoctorAppointments
