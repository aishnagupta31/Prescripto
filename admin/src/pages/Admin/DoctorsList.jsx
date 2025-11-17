import React from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useEffect } from 'react'

const DoctorsList = () => {

  const {doctors, aToken, getAllDoctors, changeAvailability} = useContext(AdminContext)

  useEffect(() => {
    if(aToken){
      getAllDoctors()
    }
  }, [aToken])

  return (
    <div className='m-5 max-h-[90vh] overflow-y-scroll'>
      <h1 className='text-lg font-medium'>All Doctors</h1>
      <div className='w-full flex flex-wrap gap-6 pt-5'>
        {
          doctors.map((item, index)=>( 
            <div className='border border-gray-300 rounded-xl max-w-60 overflow-hidden cursor-pointer p-3 bg-white shadow-sm hover:shadow-md transition-all' key={index}>
                <div className='overflow-hidden rounded-lg'>
                  <img src={item.image} alt="" className='w-full h-56 object-cover rounded-lg transform transition-transform duration-300 hover:scale-105'/>
                </div>
                <div className='mt-3'>
                  <p className='font-medium text-gray-800 text-center'>{item.name}</p>
                  <p className='text-sm text-gray-500 text-center'>{item.speciality}</p>
                  <div className='flex items-center justify-center gap-2 mt-2'>
                    <input onChange={()=>changeAvailability(item._id)} type="checkbox" checked={item.available} className='accent-indigo-500 cursor-pointer'/>
                    <p className='text-sm text-gray-600'>Available</p>
                  </div>
                </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default DoctorsList
