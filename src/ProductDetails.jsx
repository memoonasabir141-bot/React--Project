import React from "react";
import PickAxeImg from "./assets/Prodetails/pickaxe.png";
import Hammer from "./assets/feature/hammer.png";
import Hook from "./assets/feature/hook.png";
import Box from "./assets/feature/box.png";
import HeadingImg from "./assets/footer/heading.png";
import Insta from "./assets/footer/insta.png";
import Fb from "./assets/footer/fb.png";
import Tweet from "./assets/footer/tweet.png";
import PaymentImg from "./assets/footer/pay.png";

// ---------------- NAVBAR ----------------
const Navbar = () => {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-black/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-4 md:px-6">
        <h1 className="text-xl md:text-2xl font-extrabold text-white">
          Concept Labs 3D
        </h1>

        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8 text-white font-medium">
            <li className="hover:text-blue-400 cursor-pointer">Home</li>
            <li className="hover:text-blue-400 cursor-pointer">Products</li>
            <li className="hover:text-blue-400 cursor-pointer">About</li>
            <li className="hover:text-blue-400 cursor-pointer">Contact</li>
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

// ---------------- FOOTER ----------------
const Footer = () => {
  return (
    <footer className="w-full mt-20">
      <div className="w-full flex flex-col md:flex-row justify-between items-start px-6 md:px-10 py-14 bg-gray-100">
        <div className="flex flex-col items-start mb-10 md:mb-0">
          <img src={HeadingImg} alt="Footer Heading" className="w-48 md:w-60 mb-6" />
          <div className="flex items-center gap-5 mb-6">
            <img src={Insta} className="w-7 h-7" />
            <img src={Fb} className="w-7 h-7" />
            <img src={Tweet} className="w-7 h-7" />
          </div>
         
          <p>Get the latest news, tips, & resources for small</p>
          <p>product businesses and hardware startups</p>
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
    </footer>
  );
};

// ---------------- PRODUCT DETAILS PAGE ----------------
const ProductDetails = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 pt-28">
        {/* MAIN PRODUCT CONTENT */}
        <div className="w-full bg-white py-20 px-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="flex items-center gap-10">
            <img
              src={PickAxeImg}
              alt="Pick Axe"
              className="w-[260px] md:w-[320px] object-contain"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-black">Pick Axe</h1>
            <p className="mt-2 text-gray-700 font-medium">
              Tool For Digging And Breaking Rocks In Construction.
            </p>
            <p className="mt-6 text-gray-600 leading-7">
           Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.


            </p>
            <p className="mt-6 text-gray-600 leading-7">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
          </div>
        </div>

        {/* DESCRIPTION SECTION */}
        <div className="w-full mt-16 bg-white py-14 px-6 md:px-10 max-w-7xl mx-auto">
          <h2 className="font-[Raleway] font-bold text-[48px] leading-[100%] text-blue-600 mb-6">
            Description
          </h2>
          <p className="text-gray-700 leading-7 text-lg">
           On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment, so blinded by desire, that they cannot foresee the pain and trouble that are bound to ensue; and equal blame belongs to those who fail in their duty through weakness of will, which is the same as saying through shrinking from toil and pain. These cases are perfectly simple and easy to distinguish. 
          </p>
          <p className="text-gray-700 leading-7 text-lg mt-6">
        In a free hour, when our power of choice is untrammeled and when nothing prevents our being able to do what we like best, every pleasure is to be welcomed and every pain avoided. But in certain circumstances and owing to the claims of duty or the obligations of business it will frequently occur that pleasures have to be repudiated and annoyances accepted. The wise man therefore always holds in these matters to this principle of selection: he rejects pleasures to secure other greater pleasures, or else he endures pains to avoid worse pains.
          </p>
        </div>

        {/* OUR RECENT PROJECTS SECTION */}
        <div className="w-full mt-20 max-w-7xl mx-auto px-6">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
            Our Recent <span className="text-blue-600 font-extrabold underline">Projects</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* HOOK */}
            <div className="border bg-white rounded-md shadow-sm p-4 flex flex-col items-center">
              <div className="relative w-full">
                <span className="absolute -left-10 top-1/2 -translate-y-1/2 rotate-90 
                text-blue-600 font-semibold tracking-widest text-sm">
                  AVIBO HOOK
                </span>
                <img
                  src={Hook}
                  className="w-full h-56 object-contain bg-transparent p-4"
                  alt="Hook"
                />
              </div>
              <div className="h-[3px] bg-blue-600 w-full mt-3"></div>
              <h2 className="font-bold text-lg mt-4 text-center">Avibo Hook: Attachment For Extension Pole.</h2>
              <p className="text-gray-600 text-sm mt-2 text-center">
                Lorem ipsum dolor sit amet consectetur adipiscing elit.
              </p>
              <button className="mt-6 px-5 py-2 border border-blue-600 text-blue-600 rounded-md 
                hover:bg-blue-600 hover:text-white transition mx-auto">
                Read more
              </button>
            </div>

            {/* BOX */}
            <div className="border bg-white rounded-md shadow-sm p-4 flex flex-col items-center">
              <div className="relative w-full">
                <span className="absolute -left-10 top-1/2 -translate-y-1/2 rotate-90 
                text-blue-600 font-semibold tracking-widest text-sm">
                  CHARGED BOX
                </span>
                <img
                  src={Box}
                  className="w-full h-56 object-contain bg-transparent p-4"
                  alt="Box"
                />
              </div>
              <div className="h-[3px] bg-blue-600 w-full mt-3"></div>
              <h2 className="font-bold text-lg mt-4 text-center">Charged Box:  Lorem ipsum dolor sit amet consectetur.</h2>
              <p className="text-gray-600 text-sm mt-2 text-center">
                Lorem ipsum dolor sit amet consectetur adipiscing elit.
              </p>
              <button className="mt-6 px-5 py-2 border border-blue-600 text-blue-600 rounded-md 
                hover:bg-blue-600 hover:text-white transition mx-auto">
                Read more
              </button>
            </div>

            {/* HAMMER */}
            <div className="border bg-white rounded-md shadow-sm p-4 flex flex-col items-center">
              <div className="relative w-full">
                <span className="absolute -left-10 top-1/2 -translate-y-1/2 rotate-90 
                text-blue-600 font-semibold tracking-widest text-sm">
                  PICK AXE
                </span>
                <img
                  src={Hammer}
                  className="w-full h-56 object-contain bg-transparent p-4"
                  alt="Hammer"
                />
              </div>
              <div className="h-[3px] bg-blue-600 w-full mt-3"></div>
              <h2 className="font-bold text-lg mt-4 text-center">Pick Axe:  Tool for digging and breaking rocks in construction.</h2>
              <p className="text-gray-600 text-sm mt-2 text-center">
                Lorem ipsum dolor sit amet consectetur adipiscing elit.
              </p>
              <button className="mt-6 px-5 py-2 border border-blue-600 text-blue-600 rounded-md 
                hover:bg-blue-600 hover:text-white transition mx-auto">
                Read more
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ProductDetails;
