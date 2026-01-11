import { useState } from "react";
import { useProducts } from "../Hooks/useProducts";


export default function FilterBtns({setCategory}) {
    // const {Products, loading} = useProducts(category)

  return (
    <div className="flex justify-center mt-5 ">
        <button onClick={()=>setCategory("")} className="flex items-center gap-2 border-none bg-transparent cursor-pointer relative group">
        <span className="relative text-lg tracking-widest uppercase pb-1.5 pr-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-black after:origin-bottom-right after:scale-x-0 after:transition-transform after:duration-200 group-hover:after:origin-bottom-left group-hover:after:scale-x-100">
          Clear All
        </span>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-2 -translate-x-2 transition-transform duration-300 group-hover:translate-x-0 active:scale-90"
          viewBox="0 0 46 16"
        >
          <path
            d="M8,0,6.545,1.455l5.506,5.506H-30V9.039H12.052L6.545,14.545,8,16l8-8Z"
            transform="translate(30)"
            fill="currentColor"
          />
        </svg>
      </button>
      <button onClick={()=>setCategory("men's clothing")} className="flex items-center gap-2 border-none bg-transparent cursor-pointer relative group">
        <span className="relative text-lg tracking-widest uppercase pb-1.5 pr-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-black after:origin-bottom-right after:scale-x-0 after:transition-transform after:duration-200 group-hover:after:origin-bottom-left group-hover:after:scale-x-100">
          men's clothing
        </span>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-2 -translate-x-2 transition-transform duration-300 group-hover:translate-x-0 active:scale-90"
          viewBox="0 0 46 16"
        >
          <path
            d="M8,0,6.545,1.455l5.506,5.506H-30V9.039H12.052L6.545,14.545,8,16l8-8Z"
            transform="translate(30)"
            fill="currentColor"
          />
        </svg>
      </button>
      <button onClick={()=>setCategory("jewelery")} className="flex items-center gap-2 border-none bg-transparent cursor-pointer relative group">
        <span className="relative text-lg tracking-widest uppercase pb-1.5 pr-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-black after:origin-bottom-right after:scale-x-0 after:transition-transform after:duration-200 group-hover:after:origin-bottom-left group-hover:after:scale-x-100">
          Jewelery
        </span>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-2 -translate-x-2 transition-transform duration-300 group-hover:translate-x-0 active:scale-90"
          viewBox="0 0 46 16"
        >
          <path
            d="M8,0,6.545,1.455l5.506,5.506H-30V9.039H12.052L6.545,14.545,8,16l8-8Z"
            transform="translate(30)"
            fill="currentColor"
          />
        </svg>
      </button>

      <button onClick={()=>setCategory("electronics")} className="flex items-center gap-2 border-none bg-transparent cursor-pointer relative group">
        <span className="relative text-lg tracking-widest uppercase pb-1.5 pr-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-black after:origin-bottom-right after:scale-x-0 after:transition-transform after:duration-200 group-hover:after:origin-bottom-left group-hover:after:scale-x-100">
          electronics{" "}
        </span>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-2 -translate-x-2 transition-transform duration-300 group-hover:translate-x-0 active:scale-90"
          viewBox="0 0 46 16"
        >
          <path
            d="M8,0,6.545,1.455l5.506,5.506H-30V9.039H12.052L6.545,14.545,8,16l8-8Z"
            transform="translate(30)"
            fill="currentColor"
          />
        </svg>
      </button>
      <button onClick={()=>setCategory("women's clothing")} className="flex items-center gap-2 border-none bg-transparent cursor-pointer relative group">
        <span className="relative text-lg tracking-widest uppercase pb-1.5 pr-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-black after:origin-bottom-right after:scale-x-0 after:transition-transform after:duration-200 group-hover:after:origin-bottom-left group-hover:after:scale-x-100">
          women's clothing
        </span>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-2 -translate-x-2 transition-transform duration-300 group-hover:translate-x-0 active:scale-90"
          viewBox="0 0 46 16"
        >
          <path
            d="M8,0,6.545,1.455l5.506,5.506H-30V9.039H12.052L6.545,14.545,8,16l8-8Z"
            transform="translate(30)"
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  );
}
