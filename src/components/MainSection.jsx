import { useState } from "react";
import { useProducts } from "../Hooks/useProducts";

export default function MainSection({category, darkMode}) {
  const { Products, loading } = useProducts(category);
  

  // console.log(Products[1]);

  return (
    <div className={`${Products.length < 5 ? "flex justify-center " : "mx-12 grid gap-6 grid-cols-1 mt-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"}`}>
      
      {Products.map((product)=>{
        return (
          <div key={product.id} className="relative w-full max-w-[360px] aspect-square bg-transparent group mx-auto">
  <div className="absolute  inset-0 flex items-center justify-center">
    <div className={`absolute ${!darkMode ? "bg-gradient-to-r from-neutral-100 to-neutral-400" : "bg-black"}  w-48 h-48  sm:w-56 sm:h-56 ${!darkMode ? "shadow-[0_0_3px_1px_#1818183d,2px_2px_3px_#18181865,inset_2px_2px_2px_#ffffff]" : "shadow-[0_0_3px_1px_#e7e7e73d,2px_2px_3px_#e7e7e765,inset_2px_2px_2px_#181818]"} transition-all duration-300 delay-500 group-hover:opacity-0 group-hover:rounded-lg group-hover:delay-0`}>
      <img  
        src={product.image}
        alt={product.title}
        className="absolute  inset-0 m-auto w-28 sm:w-36 object-fill drop-shadow-md transition-opacity duration-300 delay-300 group-hover:opacity-0 group-hover:delay-0"
      />
    </div>

    <div className={`absolute flex items-center gap-5 ${!darkMode ? "bg-neutral-200" : "bg-black"} p-5 w-48 h-48 sm:w-56 sm:h-56 rounded-xl shadow-[0_0_3px_1px_#1818183d,2px_2px_3px_#18181865,inset_2px_2px_2px_#ffffff] invisible transition-all duration-300 z-10 group-hover:visible group-hover:w-[95vw] sm:group-hover:w-[330px] group-hover:delay-500`}>
      <div className="flex flex-col h-full opacity-0 transition-opacity duration-300 delay-0 group-hover:opacity-100 group-hover:delay-300">
        <span className="text-base sm:text-lg font-extrabold line-clamp-2">
          {product.title}
        </span>

        <p className="text-sm text-gray-600 line-clamp-2">
          {product.category}
        </p>

        <p className="mt-1 text-xl font-bold text-emerald-600">
          ${product.price}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="text-sm font-medium">
            ⭐ {product.rating.rate} ({product.rating.count})
          </span>

          <button className="bg-amber-700 hover:bg-amber-600 text-white text-sm px-4 py-1.5 rounded-lg transition">
            Buy
          </button>
        </div>
      </div>

      <div className="relative w-full h-full">
        <div className="absolute -left-1/4 top-0 w-full h-full flex items-center justify-center opacity-0 scale-50 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100 group-hover:-top-1/4 group-hover:left-0 group-hover:delay-300">
          <img
            src={product.image}
            alt={product.title}
            className="w-28 sm:w-36 object-contain"
          />
        </div>
      </div>
    </div>
  </div>
</div>


        )
      })}

    </div>
  );
}
