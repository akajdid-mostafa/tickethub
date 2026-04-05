import React from 'react'
import { useState } from 'react'
import { Fragment } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import SecCreate from '../Components/Pages/SecCreate'
import { NavLink } from 'react-router-dom'

const About = () => {
  const dataUsedFeatures = [
    {
      title: "Our Mission",
      desc: "We believe that every event should be a memorable one. That's why we take the time to understand your needs and goals, and then we work with you to create an event that is truly unique."
    },
    {
      title: "Our History",
      desc: "We believe that every event should be a memorable one. That's why we take the time to understand your needs and goals, and then we work with you to create an event that is truly unique."
    },
    {
      title: "Our Values",
      desc: "We believe that every event should be a memorable one. That's why we take the time to understand your needs and goals, and then we work with you to create an event that is truly unique."
    },
    {
      title: "What's Next?",
      desc: "We believe that every event should be a memorable one. That's why we take the time to understand your needs and goals, and then we work with you to create an event that is truly unique."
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


  const dataTeam = [
    {
      img: './../images/pr (4).png',
      name: "Nolan Korsgaard",
      job: "Founder & Owners",
      facebook: "#!",
      linkedin: "#!",
      twitter: "#!"
    },
    {
      img: './../images/pr (5).png',
      name: "Jaylon Vaccaro",
      job: "Founder & Owners",
      facebook: "#!",
      linkedin: "#!",
      twitter: "#!"
    },
    {
      img: './../images/pr (6).png',
      name: "Ryan Gouse",
      job: "Founder & Owners",
      facebook: "#!",
      linkedin: "#!",
      twitter: "#!"
    },
    {
      img: './../images/pr (7).png',
      name: "Cooper Saris",
      job: "Engineering Manager",
      facebook: "#!",
      linkedin: "#!",
      twitter: "#!"
    },
    {
      img: './../images/pr (8).png',
      name: "Marcus Philips",
      job: "Software Engineer",
      facebook: "#!",
      linkedin: "#!",
      twitter: "#!"
    },
    {
      img: './../images/pr (1).png',
      name: "Brandon Herwitz",
      job: "Tech Engineering Manager",
      facebook: "#!",
      linkedin: "#!",
      twitter: "#!"
    },
    {
      img: './../images/pr (2).png',
      name: "Miracle Dorwart",
      job: "Product Designer",
      facebook: "#!",
      linkedin: "#!",
      twitter: "#!"
    },
    {
      img: './../images/pr (3).png',
      name: "Miracle Siphron",
      job: "Content",
      facebook: "#!",
      linkedin: "#!",
      twitter: "#!"
    },
  ]
  return (
    <Fragment>
      <section className='bg-Mbg'>
        <Container>

          <div className="text-center mb-10 relative">
            <h3 className='text__48 font-medium mb-2 relative z-2'>We're on a mission</h3>
            <p className='font-medium text__18 mb-6'>To be the best-loved event ticketing platform in the world.</p>

            <NavLink to="/auth/login" className='my-14 font-medium text__16 inline-block cursor-pointer font-medium text__14 text-white btnClass !py-[16px] bg-Mpurple'>Create Event</NavLink>

            <img src="./../images/dsggg.svg" className='absolute w-[5rem] lg:w-auto -top-[3rem] left-[10%] md:left-[15%] xl:left-[25%] -translate-x-1/2' alt="" />
          </div>

        </Container>
      </section>


      <section>
        <Container>
          <Row className='gap-y-6'>
            <Col className='my-auto' md={6}>
              <img src="./../images/sdfgsdgsdg.png" alt="" />
            </Col>
            <Col className='my-auto' md={6}>
              <h3 className='text__48 font-medium mb-2'>What We Do</h3>
              <p className='text__16 text-Mgray mb-10'>We plan and execute all types of events, from small corporate gatherings to large-scale weddings. We offer a wide range of services, including venue selection, catering, entertainment, and logistics.</p>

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


      <section>
        <Container>
          <div className="text-center mb-10">
            <h3 className='text__48 font-medium mb-2'>Grow your product with the <br className='md:block hidden' /> right team</h3>
            <p className='text__16 text-Mgray'>The team behind GrowUp are spread around the globe, but come together for one purpose: <br className='md:block hidden' /> to make email easier and more robust for professional creators like you.</p>
          </div>

          <Row className='text-center gap-y-6'>
            {
              dataTeam.map((obj) => {
                return <Col className='col-6' md={6} lg={3}>
                  <div className="rounded-[12px] w-full sm:w-[200px] h-[200px] border border-solid !border-[#6A5BC1] mb-3 mx-auto bg-[##6b5cc214] overflow-hidden">
                    <img src={obj.img} className='object-cover w-full h-full' alt="" />
                  </div>
                  <h5 className='font-medium text__20 mb-1'>{obj.name}</h5>
                  <p className='text__14 text-Mgray mb-3'>{obj.job}</p>
                  <div className="flex items-center gap-2 justify-center">
                    <a href={obj.facebook}><img src="./../images/sos (4).svg" alt="" /></a>
                    <a href={obj.linkedin}><img src="./../images/sos (5).svg" alt="" /></a>
                    <a href={obj.twitter}><img src="./../images/sos (1).svg" alt="" /></a>
                  </div>
                </Col>
              })
            }

          </Row>
        </Container>
      </section>


      <section className='bg-Mbg'>
        <Container>
          <Row className='gap-y-6'>
            <Col lg={4}>
              <div className="p-4 w-full bg-white rounded-[24px] h-full shadow-[40px_40px_120px_0px_rgba(46,47,58,0.04)]">
                <div className="w-[64px] lg:w-[80px] h-[64px] lg:h-[80px] rounded-full flex items-center justify-center bg-MsoftPurple border border-solid border-Mpurple mb-4">
                  <img src="./../images/24-support-circle-checkmark.svg" alt="" />
                </div>

                <h4 className='font-medium text__24 mb-2'>Support that never sleeps</h4>
                <p className='text__16'>Well almost! Our support team are stationed all over the world – to give you fast, friendly advice anywhere, any time.</p>
              </div>
            </Col>
            <Col lg={4}>
              <div className="p-4 w-full bg-white rounded-[24px] h-full shadow-[40px_40px_120px_0px_rgba(46,47,58,0.04)]">
                <div className="w-[64px] lg:w-[80px] h-[64px] lg:h-[80px] rounded-full flex items-center justify-center bg-MsoftPurple border border-solid border-Mpurple mb-4">
                  <img src="./../images/coins.svg" alt="" />
                </div>

                <h4 className='font-medium text__24 mb-2'>Get paid directly</h4>
                <p className='text__16'>We don’t touch your ticket money. When a ticket is sold, you get paid into your payment account instantly and directly.</p>
              </div>
            </Col>
            <Col lg={4}>
              <div className="p-4 w-full bg-white rounded-[24px] h-full shadow-[40px_40px_120px_0px_rgba(46,47,58,0.04)]">
                <div className="w-[64px] lg:w-[80px] h-[64px] lg:h-[80px] rounded-full flex items-center justify-center bg-MsoftPurple border border-solid border-Mpurple mb-4">
                  <img src="./../images/hand-coins-currency.svg" alt="" />
                </div>

                <h4 className='font-medium text__24 mb-2'>Make everything simple</h4>
                <p className='text__16'>We guide you through to get you set up and selling fast. You’re in control – customise as much or as little as you like.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <SecCreate />
    </Fragment>
  )
}

export default About
