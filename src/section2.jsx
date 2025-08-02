import React from 'react';

import img4 from "./IMG/TV4.jpeg"


function Section2() {
  
  return (
    <div className="p-4 md:p-10 bg-white text-black">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Images Section */}
     <div className=" sm:w-[200px] relative">

  <i className="fa-solid fa-chevron-left absolute top-9 -right-[-94%] text-3xl sm:hidden"></i>
  <div className="flex  sm:flex-wrap ">
    <img src={img4} alt="product" className=" ml-5 w-[45%] h-[45%] sm:w-full sm:ml-0" />
    <img src={img4} alt="product" className="w-[45%] h-[45%] sm:w-full" />
    <img src={img4} alt="product" className="hidden w-[45%] h-[45%] sm:w-full sm:block" />
    <img src={img4} alt="product" className="hidden w-[45%] h-[45%] sm:w-full sm:block" />
    <i className="fa-solid fa-chevron-right  absolute top-9 -left-[-94%] text-3xl sm:hidden"></i>
    
   
  </div>
</div>

        {/*  TV  Image Center Section*/}
        
        <div className="text-center relative   ">
          <img src={img4} alt="product" className="w-[500px] mt-28" />
          {/* mobile view */}
  <div className="absolute top-[20%] right-36  sm:mr-[-630px] sm:-top-1">
  <div className="relative">
    <i className="fa-solid fa-shopping-cart text-5xl font-semibold"></i>
    
    <div className="absolute -top-4 -right-2">
      <h1 className="bg-[#F94C66] rounded-full w-6 h-6 text-white text-sm flex items-center justify-center">
        6
      </h1>
    </div>
  </div>
</div>

        
          </div>

        {/* Right Details Section */}
        <div className=" space-y-5 ml-5">
          <p><strong>Brand:</strong> LG</p>
          <p><strong>Model:</strong> OLLED2524</p>
          <p><strong>Availability:</strong> Only 2 in stock</p>

          <h1 className="text-xl font-semibold">
            Dignissimos. Dolore, pariatur libero tempore fuga aliquam.
          </h1>

          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
            <li>Dignissimos. Dolore, pariatur libero tempore fuga aliquam.</li>
            <li>Dignissimos. Dolore, pariatur libero tempore fuga aliquam.</li>
            <li>Dignissimos. Dolore, pariatur libero tempore fuga aliquam.</li>
            <li>Dignissimos. Dolore, pariatur libero tempore fuga aliquam.</li>
            <li>Dignissimos. Dolore, pariatur libero tempore fuga aliquam.</li>
          </ul>

          {/* mobile view */}
<div className='space-y-4'>
  
          <div className="flex gap-2 ">
            <button className="bg-gray-200 px-2 py-2 rounded-md font-medium sm:px-4 ">106 cm (42)</button>
            <p className="px-2 py-2 bg-gray-100 rounded-md sm:px-4 ">121 cm (43)</p>
            <p className="px-2 py-2 bg-gray-100 rounded-md sm:px-4">121 cm (43)</p>
          </div>

          <div className="flex gap-2 ">
            <p className="px-2 py-2 bg-gray-100 rounded-md sm:px-4">121 cm (43)</p>
            <p className="px-2 py-2 bg-gray-100 rounded-md sm:px-4">121 cm (43)</p>
            <p className="px-2 py-2 bg-gray-100 rounded-md sm:px-4">121 cm (43)</p>
          </div>

          <div>
            <h3 className="text-sm font-medium">USD (incl. of all taxes):</h3>
            <h1 className="text-2xl font-bold">
              $600.72 <span className="text-gray-400 line-through text-lg ml-2">$800.00</span>
            </h1>
          </div>
</div>

          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center border rounded-md px-2">
              <p className="px-2 cursor-pointer" id="minus">-</p>
              <p id="conter">1</p>
              <p className="px-2 cursor-pointer" id="plus">+</p>
            </div>
            <button className="bg-[#F94C66] text-white px-4 py-2 rounded-md">Buy Now</button>
            <button className="bg-gray-200 px-4 py-2 rounded-md">Add to Cart</button>
          </div>
        </div>
      </div>

      
    </div>
    
  );
}

export default Section2;
