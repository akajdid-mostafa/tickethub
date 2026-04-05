import React from 'react'
import { NavLink } from 'react-router-dom'

export const CardEvents = (props) => {
    return (
        <NavLink to="/event/detail" className='w-full inline-block p-4 rounded-[20px] bg-white'>
            <img src={props.data.img} className='w-full h-[250px] rounded-2xl object-cover mb-3' alt="" />
            <h5 className='font-medium text__20 mb-2'>{props.data.title}</h5>
            <p className='text__16 text-Mgray flex gap-1'>
                <span className='font-medium flex-shrink-0'>{props.data.date}</span>
                <span className='flex-shrink-0'>·</span>
                <span className='flex-shrink-0'>{props.data.location}</span>
            </p>
        </NavLink>
    )
}