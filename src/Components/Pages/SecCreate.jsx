import React from 'react'
import { Container } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'

const SecCreate = () => {
    return (
        <section className='bg-[#F8F8F8]'>
            <Container>
                <div className="w-full bg-Mpurple px-4 py-[4rem] md:py-[6rem] text-center rounded-[32px] relative">
                    <img src="./../images/Background Pattern.png" className='absolute w-ful h-full left-0 top-0' alt="" />
                    <div className="relative z-2">
                        <h2 className='font-medium text__48 text-white mb-2'>Sign up and get started</h2>
                        <p className='text__16 mb-8 md:mb-12 text-[#F5F5F5]'>Our ticketing platform is made for you - and loved by everyone.</p>

                        <div className="text-center">
                            <div className="inline-block relative">
                                <NavLink to="/auth/login" className='font-medium text__16 inline-block cursor-pointer font-medium text__14 text-Mblack btnClass !py-[16px] bg-white'>Create Event</NavLink>

                                <img className='absolute top-1/2 -right-[6rem] lg:-right-[9rem] w-[5rem] lg:w-auto' src="./../images/arrowws.svg" alt="" />
                            </div>
                        </div>


                    </div>
                </div>
            </Container>
        </section>
    )
}

export default SecCreate
