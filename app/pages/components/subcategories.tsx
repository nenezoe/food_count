"use client";
import Image from "next/image";
import { React, SetStateAction, useState, useEffect } from "react";
import Header from "./header";
import { Card } from "@material-tailwind/react";
import SubCategoryCard from "@/app/ui/SubcategoryCard";

const SubCategories = ({params, rating } : {params: {categoryId: string}}) => {
    const [isMenuOpen, setMenuOpen] = useState(false);
    const [showSidebar, setShowSidebar] = useState(false);



    const toggleMenu = () => {
      setMenuOpen(!isMenuOpen);
    };

  

  // Close sidebar when the window is resized
  const handleResize = () => {
    setShowSidebar(false);
  };

  useEffect(() => {
    // Add event listener for window resize
    window.addEventListener('resize', handleResize);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const exampleData = [
    {
        title: 'JBL Headset 7280 wireless bluetooth speaker',
        description: 'Product Description',
        rating: 5,
        price: 256,
        progress: 75,
        img: "/desktop.svg"
    },
    {
        title: 'Logitech MX Master 3 Wireless Mouse',
        description: 'Ergonomic mouse with customizable buttons for productivity.',
        rating: 4.8,
        price: 99,
        progress: 85,
        img: "/headphone.png"
    },
    {
        title: 'Sony WH-1000XM4 Noise-Canceling Headphones',
        description: 'Premium over-ear headphones with industry-leading noise cancellation.',
        rating: 4.9,
        price: 349,
        progress: 95,
        img: "/desktop.svg"
    },
    {
        title: 'Dell XPS 13 Ultrabook',
        description: 'Powerful and sleek laptop for professional use.',
        rating: 4.7,
        price: 1299,
        progress: 80,
        img: "/headphone.png"
    },

];

    return (
        //  {params.categoryId}
         
      <div>
      <Header />
      <div>
        <div className="hidden md:flex md:justify-center text-center  p-3">
          <ul className="flex md:justify-between p-5">
            <li className="md:mr-9 hover:underline hover:text-orange-500">
              HOME
            </li>
            <li className="md:mr-9 hover:underline hover:text-orange-500">
              SHOP
            </li>
            <li className="md:mr-9 hover:underline hover:text-orange-500">
              BLOG
            </li>
            <li className="md:mr-9 hover:underline hover:text-orange-500">
              PORTFOLIO
            </li>
            <li className="md:mr-9 hover:underline hover:text-orange-500">
              PAGES
            </li>
            <li className="md:mr-9 hover:underline hover:text-orange-500">
              CONTACT US
            </li>
          </ul>
        </div>
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              ></path>
            </svg>
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden">
            <ul className="flex flex-col p-5">
              <li className="hover:underline hover:text-orange-500">HOME</li>
              <li className="hover:underline hover:text-orange-500">SHOP</li>
              <li className="hover:underline hover:text-orange-500">BLOG</li>
              <li className="hover:underline hover:text-orange-500">PORTFOLIO</li>
              <li className="hover:underline hover:text-orange-500">PAGES</li>
              <li className="hover:underline hover:text-orange-500">
                CONTACT US
              </li>
            </ul>
          </div>
        )}
      </div>
      <hr />
      <div>
        <div>
        {/* <div className="listItems grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-16">
                {exampleData.map((item, index) => (
                    <div key={index} className="bg-white-200">
                        <SubCategoryCard
                            title={item.title}
                            description={item.description}
                            rating={item.rating}
                            price={item.price}
                            progress={item.progress}
                            img={item.img}
                        />
                    </div>
                ))}
            </div> */}
        </div>
        <div></div>
      </div>
    </div>

    )
}

export default SubCategories;