/* eslint-disable react/no-unescaped-entities */

import { useEffect, useState } from "react"

import Service from "./Service";

const servicesData = [
  {
    icon: "/images/icon-dev.svg",
    title: "Frontend  development",
    description: "The most modern and high-quality design made at a professional level.",
    more:"moredetails"
  },
  {
    icon: "/images/icon-dev.svg",
    title: "Backend developmet",
    description: "High-quality development of sites at the professional level.",
     more:"moredetails"
  },
  {
    icon: "/images/icon-dev.svg",
    title: "Web development",
    description: "High-quality development of sites at the professional level." ,
     more:"moredetails"
  },
  {
    icon: "/images/icon-dev.svg",
    title: "Fullstack development",
    description: "High-quality development of sites at the professional level." ,
     more:"moredetails"
  }
 
];


const About = () => {
  const [testimonials , setTestimonials ] = useState([]);
  useEffect(()=> {
    fetch('testimonials.json').then(res => res.json()).then(data => {
      console.log(data)
      setTestimonials(data)
    });
  }, [])
  return (
    <article className="about  active" data-page="about">

    <header>
      <h2 className="h2 article-title">About me</h2>
    </header>

    <section className="about-text">
      <p>
      I'm a dedicated MERN stack developer experienced in crafting dynamic web applications.
             My proficiency in MongoDB, Express.js, React, and Node.js allows me to seamlessly merge the front-end and
              back-end, resulting in efficient and engaging digital solutions. With a keen eye for user experience and a 
              problem-solving mindset, I'm committed to delivering high-quality software that makes a meaningful impact.
      </p>
    </section>


    {/* <!--
      - service
    --> */}

    <section className="service">

      <h3 className="h3 service-title">What i'm doing</h3>

      <ul className="service-list">

      {servicesData.map((service, index) => (
            <Service
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              more={service.more}
            />
          ))}

      </ul>

    </section>


  </article>
  )
}

export default About