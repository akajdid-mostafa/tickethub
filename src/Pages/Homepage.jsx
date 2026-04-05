import React, { Fragment, useState } from 'react'
import { Col, Container, Nav, Row } from 'react-bootstrap'
import { CardEvents } from '../Components/Card/Card'
import SecFaq from '../Components/Pages/SecFaq'
import SecCreate from '../Components/Pages/SecCreate'
import { NavLink } from 'react-router-dom'

const Homepage = () => {
    const [tooglePlan, settooglePlan] = useState("Mothly")

    const dataUsedFeatures = [
        {
            title: "Public or private event listings",
            desc: "You can choose whether you want your event to be searchable and open for anyone to find, or whether you want to keep it private just for those invited."
        },
        {
            title: "Unlimited events",
            desc: "You can choose whether you want your event to be searchable and open for anyone to find, or whether you want to keep it private just for those invited."
        },
        {
            title: "Unlimited ticket types",
            desc: "You can choose whether you want your event to be searchable and open for anyone to find, or whether you want to keep it private just for those invited."
        },
    ]

    const [ToogleAccordion, setToogleAccordion] = useState(0)

    const setToogleAccordionWrap = (e) => {
        if (e == ToogleAccordion) {
            setToogleAccordion(-1)
        } else {
            setToogleAccordion(e)
        }
    }

    const dataEvents = [
        {
            img: "./../images/ev (1).jpg",
            title: "September Perform 2023",
            date: "Sep 31-36 , 2023",
            location: "San Diego, California - US"
        },
        {
            img: "./../images/ev (2).jpg",
            title: "September Perform 2023",
            date: "Sep 31-36 , 2023",
            location: "San Diego, California - US"
        },
        {
            img: "./../images/ev (3).jpg",
            title: "September Perform 2023",
            date: "Sep 31-36 , 2023",
            location: "San Diego, California - US"
        },
    ]


    return (
        <Fragment>
            {/* start:hero */}
            <section className='relative overflow-hidden min-h-[calc(100vh_-_88px)] lg:min-h-[calc(100vh_-_98px)] bg-Mbg flex flex-wrap pb-0'>
                <Container className='relative z-[2] w-full'>
                    <Row>
                        <Col md={7} className='mb-4 md:md-0'>
                            <h1 className='font-medium text__56 mb-2'>The Simplest Way to Buy and Sell Event Tickets</h1>
                            <p className='text__18 text-Mgray'>With our platform, you can easily manage all aspects of your event, <br className='hidden xl:block' /> from scheduling to budget.</p>

                            <NavLink to="/auth/login" className='my-6 md:my-14 font-medium text__16 inline-block cursor-pointer font-medium text__14 text-white btnClass !py-[16px] bg-Mpurple'>Create Event</NavLink>

                            <ul className='gap-y-3 flex flex-wrap'>
                                <li className='w-full'>
                                    <div className="flex items-center gap-2">
                                        <img src="./../images/star.svg" alt="" />
                                        <div className='flex items-center gap-2'>
                                            <span className='font-medium text__20'>5.0</span>
                                            <span className='font-medium text__20 ml-3'>Google</span>
                                            <span className='text__16 text-Mgray'>+450 reviews</span>
                                        </div>
                                    </div>
                                </li>
                                <li className='w-full'>
                                    <div className="flex items-center gap-2">
                                        <img src="./../images/star.svg" alt="" />
                                        <div className='flex items-center gap-2'>
                                            <span className='font-medium text__20'>5.0</span>
                                            <span className='font-medium text__20 ml-3'>TrustPilot</span>
                                            <span className='text__16 text-Mgray'>+350 reviews</span>
                                        </div>
                                    </div>
                                </li>
                                <li className='w-full'>
                                    <div className="flex items-center gap-2">
                                        <img src="./../images/star.svg" alt="" />
                                        <div className='flex items-center gap-2'>
                                            <span className='font-medium text__20'>5.0</span>
                                            <span className='font-medium text__20 ml-3'>Captera</span>
                                            <span className='text__16 text-Mgray'>+200 reviews</span>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </Col>
                        <Col md={5}>
                            <img src="./../images/weird_abs_01_single_09-ai 1.png" className='md:max-w-[28rem] lg:max-w-[120rem] md:w-[38rem] md:-translate-x-[5rem] lg:-translate-x-[7rem] md:-translate-y-[2rem]' alt="" />
                        </Col>
                    </Row>
                </Container>
            </section>
            {/* end:hero */}


            <section className='bg-Mbg py-[20px]'>
                <Container>
                    <div className="flex xl:!flex-nowrap flex-wrap items-center justify-center gap-2 md:gap-3 lg:gap-4">
                        <img src="./../images/br (1).png" className='w-[6rem] md:w-[10rem] xl:w-auto' alt="" />
                        <img src="./../images/br (5).png" className='w-[6rem] md:w-[10rem] xl:w-auto' alt="" />
                        <img src="./../images/br (2).png" className='w-[6rem] md:w-[10rem] xl:w-auto' alt="" />
                        <img src="./../images/br (3).png" className='w-[6rem] md:w-[10rem] xl:w-auto' alt="" />
                        <img src="./../images/br (4).png" className='w-[6rem] md:w-[10rem] xl:w-auto' alt="" />
                    </div>
                </Container>
            </section>

            <section className='bg-Mbg'>
                <Container>

                    <div className="text-center mb-10">
                        <h2 className='font-medium text__48'>Why 80,000+ event creators <br className='hidden sm:block' /> trust Ticky</h2>
                    </div>

                    <Row className='gap-y-6'>
                        <Col lg={4}>
                            <div className="p-4 w-full bg-white rounded-[24px] h-full shadow-[40px_40px_120px_0px_rgba(46,47,58,0.04)]">
                                <div className="w-[64px] lg:w-[80px] h-[64px] lg:h-[80px] rounded-full flex items-center justify-center bg-MsoftPurple border border-solid border-Mpurple mb-4">
                                    <img src="./../images/coins.svg" alt="" />
                                </div>

                                <h4 className='font-medium text__24 mb-2'>Unbeatable value</h4>
                                <p className='text__16'>Flexible and fair pricing helps your event budget go further. There are no contracts or tiers. Just the same great service and support for everyone. Save 73% on your ticketing vs our lead competitor*.</p>
                            </div>
                        </Col>
                        <Col lg={4}>
                            <div className="p-4 w-full bg-white rounded-[24px] h-full shadow-[40px_40px_120px_0px_rgba(46,47,58,0.04)]">
                                <div className="w-[64px] lg:w-[80px] h-[64px] lg:h-[80px] rounded-full flex items-center justify-center bg-MsoftPurple border border-solid border-Mpurple mb-4">
                                    <img src="./../images/hand-coins-currency.svg" alt="" />
                                </div>

                                <h4 className='font-medium text__24 mb-2'>Easy-to-use</h4>
                                <p className='text__16'>You’re busy planning your event, so let us make the ticketing easy. Our feature-rich platform is simple, yet powerful, making anything possible. And if you need our help, we’re on hand 24/7.</p>
                            </div>
                        </Col>
                        <Col lg={4}>
                            <div className="p-4 w-full bg-white rounded-[24px] h-full shadow-[40px_40px_120px_0px_rgba(46,47,58,0.04)]">
                                <div className="w-[64px] lg:w-[80px] h-[64px] lg:h-[80px] rounded-full flex items-center justify-center bg-MsoftPurple border border-solid border-Mpurple mb-4">
                                    <img src="./../images/airline-ticket-hand.svg" alt="" />
                                </div>

                                <h4 className='font-medium text__24 mb-2'>More than ticketing</h4>
                                <p className='text__16'>What if the next ticket you sold could have a positive impact on the planet? With Ticket Tailor it can. We’re not climate-experts, or as legendary as Attenborough, but you would be choosing.</p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>



            <section>
                <Container>
                    <Row className='gap-y-6'>
                        <Col className='my-auto md:!order-1 order-2' md={6}>
                            <img src="./../images/ssaffsa.png" alt="" />
                        </Col>
                        <Col className='my-auto order-1 md:!order-2' md={6}>
                            <h3 className='text__48 font-medium mb-2'>Data security is our priority</h3>
                            <p className='text__16 text-Mgray'>Whether it’s the option to add 2 Factor Authentication for your login, regular pen-testing, or our sophisticated data encryption processes, we work tirelessly to make sure your data is safe.</p>
                        </Col>
                    </Row>
                </Container>
            </section>


            <section className='pt-10'>
                <Container>
                    <Row className='gap-y-6'>
                        <Col className='my-auto' md={6}>
                            <h3 className='text__48 font-medium mb-2'>World-leading payments compliance</h3>
                            <p className='text__16 text-Mgray'>Whether it’s the option to add 2 Factor Authentication for your login, regular pen-testing, or our sophisticated data encryption processes, we work tirelessly to make sure your data is safe.</p>
                        </Col>
                        <Col className='my-auto' md={6}>
                            <img src="./../images/adad.png" alt="" />
                        </Col>
                    </Row>
                </Container>
            </section>


            <section className='bg-Mbg'>
                <Container>

                    <div className="text-center mb-10">
                        <h2 className='font-medium text__48'>Unbeatable prices, no contracts, <br className='md:block hidden' /> simple.</h2>
                    </div>

                    <Row className='gap-y-6'>
                        <Col md={6} xl={3}>
                            <div className="text-center md:!text-left">
                                <div className="text-center inline-block mb-3 max-w-[300px] md:max-w-full">
                                    <p className='inline-block text__16 mb-3'>(Get two months free)</p>
                                    <img src="./../images/arrowdown.svg" className='mx-auto' alt="" />
                                </div>
                            </div>

                            <div className="grid grid-rows-1 grid-cols-2 gap-3 p-2 bg-[#F2F2F2] font-medium text__14 rounded-full text-center mx-auto max-w-[300px] md:max-w-full">
                                <div onClick={() => settooglePlan("Mothly")} className={"w-full py-2 rounded-full cursor-pointer " + (tooglePlan == "Mothly" ? "bg-Mpurple text-white" : "text-Mpurple")}>
                                    Mothly
                                </div>
                                <div onClick={() => settooglePlan("Yearly")} className={"w-full py-2 rounded-full cursor-pointer " + (tooglePlan == "Yearly" ? "bg-Mpurple text-white" : "text-Mpurple")}>
                                    Yearly
                                </div>
                            </div>

                            <p className='text__16 my-5'>The pricing plans above show our fees. In order to take payments online via credit or debit card you will also need a payment.</p>

                            <div className="text-center md:!text-left">
                                <a href="#!" className='font-medium text__14 inline-block cursor-pointer font-medium text__14 text-Mpurple !border-Mpurple btnClass hover:bg-Mpurple hover:text-white'>Expand full  comparison</a>
                            </div>

                        </Col>
                        <Col md={6} xl={3}>
                            <div className="w-full p-4 rounded-[20px] bg-white">
                                <h5 className='font-medium text__24 mb-2'>Free events</h5>
                                <h3 className='font-medium text__48'>$0<span className='text__18'>/month</span></h3>
                                <NavLink to="/auth/login" className='my-4 font-medium text__16 inline-block cursor-pointer font-medium text__14 text-white btnClass !py-[16px] bg-Mpurple'>Select Plan</NavLink>

                                <h5 className='font-medium text__16 text-Mgray'>Core includes:</h5>

                                <hr className='my-4 !border-[#F5F5F5]' />

                                <ul className='flex flex-wrap gap-3 font-medium text__16'>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/tick-circle.svg" alt="" />
                                        <span>Event Theming & Branding</span>
                                    </li>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/tick-circle.svg" alt="" />
                                        <span>Assigned Seat Ticketing</span>
                                    </li>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/tick-circle.svg" alt="" />
                                        <span>Attendee Email Marketing</span>
                                    </li>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/close-circle.svg" alt="" />
                                        <span>Virtual Events</span>
                                    </li>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/close-circle.svg" alt="" />
                                        <span>Attendee Support</span>
                                    </li>
                                </ul>
                            </div>
                        </Col>
                        <Col md={6} xl={3}>
                            <div className="w-full p-4 rounded-[20px] bg-white">
                                <h5 className='font-medium text__24 mb-2'>Pre pay</h5>
                                <h3 className='font-medium text__48'>$25<span className='text__18'>/month</span></h3>
                                <NavLink to="/auth/login" className='my-4 font-medium text__16 inline-block cursor-pointer font-medium text__14 text-white btnClass !py-[16px] bg-Mpurple'>Select Plan</NavLink>

                                <h5 className='font-medium text__16 text-Mgray'>Core includes:</h5>

                                <hr className='my-4 !border-[#F5F5F5]' />

                                <ul className='flex flex-wrap gap-3 font-medium text__16'>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/tick-circle.svg" alt="" />
                                        <span>Event Theming & Branding</span>
                                    </li>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/tick-circle.svg" alt="" />
                                        <span>Assigned Seat Ticketing</span>
                                    </li>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/tick-circle.svg" alt="" />
                                        <span>Attendee Email Marketing</span>
                                    </li>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/tick-circle.svg" alt="" />
                                        <span>Virtual Events</span>
                                    </li>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/tick-circle.svg" alt="" />
                                        <span>Attendee Support</span>
                                    </li>
                                </ul>
                            </div>
                        </Col>
                        <Col md={6} xl={3}>
                            <div className="w-full p-4 rounded-[20px] bg-white">
                                <h5 className='font-medium text__24 mb-2'>Pay as you go</h5>
                                <h3 className='font-medium text__48'>$45<span className='text__18'>/month</span></h3>
                                <NavLink to="/auth/login" className='my-4 font-medium text__16 inline-block cursor-pointer font-medium text__14 text-white btnClass !py-[16px] bg-Mpurple'>Select Plan</NavLink>

                                <h5 className='font-medium text__16 text-Mgray'>Core includes:</h5>

                                <hr className='my-4 !border-[#F5F5F5]' />

                                <ul className='flex flex-wrap gap-3 font-medium text__16'>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/tick-circle.svg" alt="" />
                                        <span>Event Theming & Branding</span>
                                    </li>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/tick-circle.svg" alt="" />
                                        <span>Assigned Seat Ticketing</span>
                                    </li>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/tick-circle.svg" alt="" />
                                        <span>Attendee Email Marketing</span>
                                    </li>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/tick-circle.svg" alt="" />
                                        <span>Virtual Events</span>
                                    </li>
                                    <li className='w-full flex items-center gap-2'>
                                        <img src="./../images/tick-circle.svg" alt="" />
                                        <span>Attendee Support</span>
                                    </li>
                                </ul>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>


            <section>
                <Container>
                    <Row className='gap-y-6'>
                        <Col className='md:!order-1 order-2 my-auto' md={6}>
                            <img src="./../images/content.png" alt="" />
                        </Col>
                        <Col className='order-1 md:!order-2 my-auto' md={6}>
                            <h3 className='text__48 font-medium mb-2'>Features at your fingertips</h3>
                            <p className='text__16 text-Mgray mb-10'>You have access to all of our features, whatever size your event, free or paid tickets.</p>

                            <div className="flex flex-wrap gap-3">
                                {
                                    dataUsedFeatures.map((obj, i) => {
                                        return <div className={"p-4 rounded-2xl w-full cursor-pointer " + (ToogleAccordion == i ? "bg-[#FAFAFA]" : "border border-solid border-[#F5F5F5]")} onClick={() => setToogleAccordionWrap(i)}>
                                            <div className="flex items-center justify-between">
                                                <h5 className='font-medium text__20'>{obj.title}</h5>
                                                <img src="./../images/majesticons_chevron-down-line.svg" className={"transition-all duration-500 " + (ToogleAccordion == i ? "rotate-180" : "")} alt="" />
                                            </div>
                                            <div className={"py-2 " + (ToogleAccordion == i ? "block" : "hidden")}>
                                                <p className='text__16'>{obj.desc}</p>
                                            </div>
                                        </div>
                                    })
                                }
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>


            <section className='bg-Mbg'>
                <Container>
                    <div className="mb-10">
                        <h3 className='text__48 font-medium mb-2'>Discover live events</h3>
                        <p className='text__16 text-Mgray'>Take a peek at some amazing events using Ticket Tailor.</p>
                    </div>

                    <Row className='mb-6 gap-y-6'>
                        {
                            dataEvents.map((obj) => {
                                return <Col md={6} lg={4}>
                                    <CardEvents data={obj} />
                                </Col>
                            })
                        }

                    </Row>

                    <div className="text-center">
                        <div className="inline-block relative">
                            <NavLink to="/discover" className={'inline-block cursor-pointer font-medium text__14 text-Mpurple !border-Mpurple btnClass hover:bg-Mpurple hover:text-white relative z-2'}>Discover More
                            </NavLink>

                            <img className='absolute top-1/2 -right-[5rem]' src="./../images/fdgdfhfh.svg" alt="" />
                        </div>
                    </div>
                </Container>
            </section>


            <SecFaq />

            <SecCreate />
        </Fragment >
    )
}

export default Homepage
