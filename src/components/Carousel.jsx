import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useProducts } from "../Hooks/useProducts";

import React from "react";

function Carousel() {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay(2000)]);
  const {Products, loading } = useProducts()
  console.log();
  

  return ( 

  
    <div  className=" h-96 overflow-hidden  hidden sm:block" ref={emblaRef}>
      <div className="flex">
        <div className="flex-[0_0_100%] min-w-0 bg-blue-200 h-96">
          <img className="h-full w-full"
            src="https://darazapp-6174.netlify.app/assets/caro1-Chb1GZEY.webp"
            alt=""
          />
        </div>
        <div className="flex-[0_0_100%] min-w-0 bg-blue-200 h-96">
          <img className="h-full w-full"
            src="https://darazapp-6174.netlify.app/assets/caro7-DD63uFTV.webp"
            alt=""
          />
        </div>
        <div className="flex-[0_0_100%] min-w-0 bg-blue-200 h-96">
          <img className="h-full w-full"
            src="https://darazapp-6174.netlify.app/assets/caro5-D0KYgUZT.webp"
            alt=""
          />
        </div>
        <div className="flex-[0_0_100%] min-w-0 bg-blue-200 h-96">
          <img className="h-full w-full"
            src="https://darazapp-6174.netlify.app/assets/caro5-D0KYgUZT.webp"
            alt=""
          />
        </div>
      </div>
    </div>
    
  );
}

export default Carousel;
