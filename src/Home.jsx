
import React from "react";

import heroBg from "./assets/hero/hero.jpg";
import designImg from "./assets/services/design.png";
import prototypeImg from "./assets/services/prototype.png";
import manufactureImg from "./assets/services/manufacture.png";

import Hammer from "./assets/feature/hammer.png";
import Hook from "./assets/feature/hook.png";
import Box from "./assets/feature/box.png";
import Achievements from "./assets/feature/Achievements.png";

import BenefitImg from "./assets/Benefits/Benefits.png";

import Icon1 from "./assets/process/icons1.png";
import Icon2 from "./assets/process/icons2.png";
import Icon3 from "./assets/process/icons3.png";
import Icon4 from "./assets/process/icons4.png";
import HowImage from "./assets/process/Howitworks.png";

import Pick from "./assets/images3/pick.png";
import Avibo from "./assets/images3/avibo.png";
import Charged from "./assets/images3/charged.png";
import Clients from "./assets/images3/Clients.png";
import Frame from "./assets/images3/Frame.png";

import HeadingImg from "./assets/footer/heading.png";
import Insta from "./assets/footer/insta.png";
import Fb from "./assets/footer/fb.png";
import Tweet from "./assets/footer/tweet.png";
import PaymentImg from "./assets/footer/pay.png";

import { Card, CardContent } from "@mui/material";

                              /*     ___  Navbar _____      */

const Navbar = () => {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4 md:px-6">

        <h1 className="text-xl md:text-2xl font-black text-white">Concept Labs 3D</h1>

        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8 text-white font-medium">
            <li className="hover:text-blue-300 cursor-pointer">Home</li>
            <li className="hover:text-blue-300 cursor-pointer">About Us</li>
            <li className="hover:text-blue-300 cursor-pointer">Services</li>
            <li className="hover:text-blue-300 cursor-pointer">Solutions</li>
            <li className="hover:text-blue-300 cursor-pointer">Contact</li>
          </ul>

          <div className="flex items-center gap-4 ml-6">
            <button className="px-5 py-2 text-white rounded-md transition hover:bg-white hover:text-black">
              Sign Up
            </button>

            <button className="px-5 py-2 bg-blue-600 text-white rounded-md transition hover:bg-blue-700">
              Login
            </button>
          </div>
        </div>

        <div className="md:hidden text-white text-2xl">☰</div>
      </div>
    </nav>
  );
};
 

                /*     ____  Hero _____      */



const Hero = () => {
  return (
    <div
      className="w-full min-h-screen bg-cover bg-center flex items-center px-4 md:px-6"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="text-white max-w-lg mt-24 md:mt-0">

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          TURNING YOUR IDEAS<br />INTO REAL PRODUCTS
        </h1>

        <ul className="mt-5 space-y-3 text-base sm:text-lg">
          <li className="flex items-center gap-2">✔ Innovative Product Design Solutions</li>
          <li className="flex items-center gap-2">✔ Swift and Precise Prototyping Services</li>
          <li className="flex items-center gap-2">✔ High-Quality Manufacturing Excellence</li>
        </ul>
     
        <div className="mt-8 flex gap-4">
          <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition">
            See Our Products
          </button>
          <button className="px-6 py-3 bg-transparent border border-white text-white font-semibold rounded-md hover:bg-white hover:text-black transition">
            Contact Us
          </button>

        </div>

      </div>
    </div>
  );
};



                              /*     ___  Services _____      */



const Services = () => {
  const data = [
    { img: designImg, points: ["3D CAD Modelling", "Concept Sketching", "Industrial Design"] },
    { img: prototypeImg, points: ["Functional Prototypes", "Electronic Prototypes", "3D Printing & More"] },
    { img: manufactureImg, points: ["Design For Manufacturing", "Full Scale Manufacturing", "Packaging & Assembly"] }
  ];

  return (
    <div className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold">
          Product Development <span className="text-blue-600 underline">Services</span>
        </h2>
        <p className="text-gray-600 mt-2">Guiding you in all aspects of product design and development</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {data.map((item, index) => (
          <Card key={index} className="shadow-md hover:shadow-xl transition rounded-xl">
            <img src={item.img} className="w-full h-48 object-cover" alt="service" />
            <CardContent>
              <ul className="space-y-2 text-center text-gray-700">
                {item.points.map((pt, i) => <li key={i}>{pt}</li>)}
              </ul>

              <div className="h-[1px] bg-gray-300 my-4"></div>

              <button className="w-full bg-blue-600 text-white py-2 rounded">
                Learn More
              </button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

           
                              /*     ___  Featured Project      */


const FeaturedProjects = () => {
  const projects = [Hammer, Hook, Box];

  return (
    <div className="w-full bg-white py-24 px-4 md:px-6">

      <div className="flex flex-col md:flex-row items-center justify-center text-center md:text-left gap-5">
        <h1 className="text-3xl md:text-4xl font-bold text-black">
          Have a product idea? Let’s chat.
        </h1>

        <button className="px-6 py-2 bg-white text-purple-600 border border-purple-600 rounded-full font-medium">
          conceptlabs3d@email.com
        </button>
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-center mt-20">
        Take A Look At Our <span className="border-b-4 border-blue-600 pb-1">Featured Projects</span>
      </h1>

      <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
        Guiding you in all aspects of product design and development.
      </p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">
        {projects.map((img, i) => (
          <img key={i} src={img} alt="Project preview"
            className="w-full h-64 object-cover rounded-xl shadow-md hover:scale-105 transition" />
        ))}
      </div>

      <div className="mt-28 flex justify-center px-4">
        <img src={Achievements} alt="Company achievements"
          className="w-full max-w-5xl rounded-xl" />
      </div>

    </div>
  );
};
                   

                              /*     ___  Benefits _____      */



const BenefitsSection = () => {
  return (
    <div className="w-full bg-white py-24 px-4 md:px-6 max-w-7xl mx-auto">

      <h1 className="text-3xl md:text-4xl font-bold">
        What Benefit Will <span className="text-blue-600">You Get</span>
      </h1>

      <div className="mt-10 grid md:grid-cols-2 gap-12 items-center">

        <ul className="space-y-5 text-gray-700">
          {[
            "Lorem ipsum dolor sit amet consectetur.",
            "Lorem ipsum",
            "Lorem ipsum dolor sit amet",
            "Lorem ipsum dolor sit amet"
          ].map((text, i) => (
            <li key={i} className="flex items-center gap-3">
              <div className="w-6 h-6 bg-blue-600 text-white flex items-center justify-center rounded-full text-sm">✓</div>
              {text}
            </li>
          ))}
        </ul>

        <div className="flex justify-center">
          <img src={BenefitImg} alt="Benefits" className="w-full max-w-md rounded-xl shadow-md" />
        </div>

      </div>
    </div>
  );
};

               
                              /*     ___ Launch Process _____      */


const LaunchProcess = () => {
  const steps = [
    { icon: Icon1, title: "Conceptualization", desc: "We meet with you to learn about your business..." },
    { icon: Icon2, title: "Design & Prototyping", desc: "We develop a customized strategy..." },
    { icon: Icon3, title: "Testing", desc: "We execute and refine until perfect..." },
    { icon: Icon4, title: "Production & Launch", desc: "We scale and deliver results..." }
  ];

  return (
    <div className="w-full bg-white py-20 px-4 md:px-6 max-w-7xl mx-auto">

      <div className="grid md:grid-cols-2 gap-16">

        <div className="space-y-10">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-5 items-start">
              <img src={step.icon} alt={step.title} className="w-12 h-12" />
              <div>
                <h2 className="text-xl font-semibold text-black">{step.title}</h2>
                <p className="text-gray-600 mt-1">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div>
          <h1 className="text-3xl md:text-4xl font-bold">
            How it <span className="text-blue-600">Works</span>
          </h1>

          <p className="text-gray-600 mt-4">
            We believe the best results come from understanding our clients deeply.
          </p>

          <img src={HowImage} alt="How it works"
            className="w-full max-w-sm mt-6 rounded-lg" />
        </div>

      </div>

    </div>
  );
};
               

                              /*     ___  Portfolio_____      */


const Portfolio = () => {
  return (
    <div className="w-full bg-white py-20 px-4 md:px-6 max-w-7xl mx-auto">


      <h1 className="text-3xl md:text-4xl font-bold text-center">
        Our <span className="text-blue-600">Work</span>
      </h1>

      <p className="text-gray-600 text-center mt-3">
        A glimpse of our portfolio
      </p>

      <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 gap-8">

        {[{ img: Pick, name: "Pick Axe" }, { img: Avibo, name: "Avibo Hook" }, { img: Charged, name: "Charged Box" }].map((p, i) => (
          <div key={i} className="flex flex-col items-center">
            <img src={p.img} alt={p.name} className="rounded-xl shadow-md w-40 md:w-56" />
            <p className="mt-2 text-black font-medium text-lg">{p.name}</p>
          </div>
        ))}

      </div>


      <div className="mt-20 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">
          What Our Client Said <span className="text-blue-600">About Us</span>
        </h1>

        <div className="relative flex justify-center mt-8 px-4">
          <img src={Clients} alt="Client Reviews"
            className="w-full max-w-xl rounded-xl" />

          <div className="absolute right-4 bottom-[-40px] flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-gray-200 text-gray-600 text-xl font-bold">
              ←
            </button>
            <button className="w-10 h-10 rounded-full bg-blue-600 text-white text-xl font-bold shadow-md">
              →
            </button>
          </div>
        </div>
      </div>


      <div className="mt-24 text-center px-2">
        <h1 className="text-3xl md:text-4xl font-bold">
          More than <span className="text-blue-600">10,000</span> teams use Collab's
        </h1>
        <p className="text-gray-600 mt-3">
          Lorem ipsum dolor sit amet consectetur.
        </p>
      </div>

      <div className="flex justify-center mt-10 overflow-hidden">
        <img src={Frame} alt="Frame" className="w-full max-w-4xl" />
      </div>


      {/* FAQ + EMAIL */}
      <div className="mt-14 grid md:grid-cols-2 gap-10">

        <div className="space-y-6">
          {[
            "How do I sign up for the project?",
            "What things should I prepare before starting?",
            "Does my company need help for marketing advice?"
          ].map((q, i) => (
            <div key={i}>
              <div className="flex justify-between items-center">
                <p className="text-black font-medium text-lg">{q}</p>
                <button className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
                  +
                </button>
              </div>
              <div className="border-b border-gray-300 mt-3"></div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-bold">How We Can Help You?</h1>
          <p className="text-gray-600">
            Follow our newsletter. We regularly update our projects.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 mt-5">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 border border-gray-300 rounded-lg w-full bg-gray-100"
            />
            <button className="px-6 py-2 bg-blue-600 text-white rounded-xl">
              Let’s Talk
            </button>
          </div>

          <button className="text-blue-600 font-medium text-lg flex items-center gap-2 mt-3">
            More FAQ <span className="text-xl">→</span>
          </button>
        </div>

      </div>

    </div>
  );
};
     

                              /*     ___  Footer _____      */


const Footer = () => {
  return (
    <div className="w-full">

      <div className="w-full flex flex-col md:flex-row justify-between items-start px-6 md:px-10 py-14 bg-gray-100">

        <div className="flex flex-col items-start mb-10 md:mb-0">
          <img src={HeadingImg} alt="Footer Heading" className="w-48 md:w-60 mb-6" />

          <div className="flex items-center gap-5 mb-6">
            <img src={Insta} className="w-7 h-7" />
            <img src={Fb} className="w-7 h-7" />
            <img src={Tweet} className="w-7 h-7" />
          </div>

          <button className="text-white font-semibold bg-blue-600 px-8 py-3 rounded-full">
            Contact Us
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 text-black text-lg">
          <div className="flex flex-col gap-3">
            <p>Work With Us</p>
            <p>Advertise With Us</p>
            <p>Support Us</p>
            <p>Business Advices</p>
          </div>

          <div className="flex flex-col gap-3">
            <p>Private Coaching</p>
            <p>Our Work</p>
            <p>Our Commitment</p>
            <p>Our Team</p>
          </div>

          <div className="flex flex-col gap-3">
            <p>About Us</p>
            <p>Terms & Conditions</p>
            <p>Report a Bug</p>
          </div>
        </div>

      </div>

      <div className="w-full flex flex-col md:flex-row justify-between items-center px-6 md:px-10 py-10 bg-blue-900">

        <p className="text-white text-sm md:text-lg text-center md:text-left">
          © 2022 Embrace, Inc. - All Rights Reserved
        </p>

        <div className="flex flex-col items-center md:items-end mt-6 md:mt-0">
          <p className="text-white text-sm md:text-lg mb-3">
            We accept following payment methods
          </p>
          <img src={PaymentImg} className="w-40 md:w-52" />
        </div>

      </div>

    </div>
  );
};



export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <FeaturedProjects />
      <BenefitsSection />
      <LaunchProcess />
      <Portfolio />
      <Footer />
    </>
  );
}
