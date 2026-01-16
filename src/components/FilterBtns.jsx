import { useState } from "react";
import { useProducts } from "../Hooks/useProducts";


export default function FilterBtns({ setCategory }) {

  const {Products} = useProducts()


  
  
  return (
    <div className="flex flex-wrap justify-center  items-center gap-x-4 gap-y-6 mt-10 px-6 ">
      <button
        onClick={() => setCategory("")}
        className=" inline-flex items-center justify-center whitespace-nowrap
rounded-full px-5 py-2.5 font-semibold text-white
bg-gradient-to-r from-pink-400 via-pink-500 to-fuchsia-500
hover:to-amber-700
shadow-lg hover:shadow-pink-400/50
transition-all duration-300 ease-out
focus:outline-none focus:ring-4 focus:ring-pink-300 flex items-center gap-2 border-none bg-transparent cursor-pointer relative group"
        >Reset Filter</button>


        
          
      <button 
        onClick={() => setCategory("men's clothing")}
        className=" inline-flex items-center justify-center whitespace-nowrap
rounded-full px-5 py-2.5 font-semibold text-white
bg-gradient-to-r from-pink-400 via-pink-500 to-fuchsia-500
hover:to-amber-700
shadow-lg hover:shadow-pink-400/50
transition-all duration-300 ease-out
focus:outline-none focus:ring-4 focus:ring-pink-300 flex items-center gap-2 border-none bg-transparent cursor-pointer relative group "
        >men's clothing
      </button>
        

      <button
        onClick={() => setCategory("jewelery")}
        className=" inline-flex items-center justify-center whitespace-nowrap
rounded-full px-5 py-2.5 font-semibold text-white
bg-gradient-to-r from-pink-400 via-pink-500 to-fuchsia-500
hover:to-amber-700
shadow-lg hover:shadow-pink-400/50
transition-all duration-300 ease-out
focus:outline-none focus:ring-4 focus:ring-pink-300 flex items-center gap-2 border-none bg-transparent cursor-pointer relative group"
      >jewelery</button>

      <button
        onClick={() => setCategory("electronics")}
        className=" inline-flex items-center justify-center whitespace-nowrap
rounded-full px-5 py-2.5 font-semibold text-white
bg-gradient-to-r from-pink-400 via-pink-500 to-fuchsia-500
hover:to-amber-700
shadow-lg hover:shadow-pink-400/50
transition-all duration-300 ease-out
focus:outline-none focus:ring-4 focus:ring-pink-300 flex items-center gap-2 border-none bg-transparent cursor-pointer relative group"
      >electronics</button>

      <button
        onClick={() => setCategory("women's clothing")}
        className=" inline-flex items-center justify-center whitespace-nowrap
rounded-full px-5 py-2.5 font-semibold text-white
bg-gradient-to-r from-pink-400 via-pink-500 to-fuchsia-500
hover:to-amber-700
shadow-lg hover:shadow-pink-400/50
transition-all duration-300 ease-out
focus:outline-none focus:ring-4 focus:ring-pink-300 flex items-center gap-2 border-none bg-transparent cursor-pointer relative group"
      >women's clothing</button>
    </div>
  );
}
