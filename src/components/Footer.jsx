import React from 'react';

function Footer ({darkMode}) {

  return (
    <footer className={`${darkMode ? "bg-black text-gray-300" : "bg-amber-700 text-black" } mt-32 py-12 font-sans`}>
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="flex items-start">
            <div className="flex items-center gap-2">
              <div>
                <img src="data:image/png;base64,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" alt="" />
              </div>

            </div>
          </div>

          <div>
            <h3 className="text-[#020202] text-2xl font-semibold mb-4">About Us</h3>
            <p className="text-sm leading-relaxed">
              We are committed to delivering high-quality products at unbeatable prices 
              with fast nationwide delivery and excellent customer service.
            </p>
          </div>

          <div>
            <h3 className="text-[#000000] text-2xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Home</a></li>
              <li><a href="#" className="hover:underline">New Arrivals</a></li>
              <li><a href="#" className="hover:underline">Top Sellers</a></li>
              <li><a href="#" className="hover:underline">Categories</a></li>
              <li><a href="#" className="hover:underline">Contact Us</a></li>
              <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#000000] text-2xl font-semibold mb-4">Contact</h3>
            <div className="text-sm space-y-1">
              <p>Email: support@yourstore.com</p>
              <p>Phone: +92 300 1234567</p>
              <p>Location: Lahore, Pakistan</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8">
          <div>
            <h3 className="text-[#000000] text-2xl font-semibold mb-4">Shipping Info</h3>
            <p className="text-sm mb-4">Nationwide shipping within 3–5 business days. Express delivery available.</p>
            <p className="text-sm">Free shipping on orders above Rs. 2000.</p>
          </div>

          <div>
            <h3 className="text-[#000000] text-2xl font-semibold mb-4">International Markets</h3>
            <p className="text-sm mb-4">Serving UAE, UK, and USA with delivery in 7–10 business days.</p>
            <p className="text-sm">International shipping within 10–15 business days. Express delivery available.</p>
          </div>

          <div>
            <h3 className="text-[#000000] text-2xl font-semibold mb-4">Payment Methods</h3>
            <div className="flex flex-wrap gap-2">
              <div className="h-8 w-12 bg-white rounded text-black text-[10px] flex items-center justify-center font-bold">VISA</div>
              <div className="h-8 w-12 bg-white rounded text-black text-[10px] flex items-center justify-center font-bold">MASTER</div>
              <div className="h-8 w-12 bg-[#000000] rounded text-white text-[8px] flex items-center justify-center font-bold">JAZZ CASH</div>
              <div className="h-8 w-12 bg-green-500 rounded text-white text-[8px] flex items-center justify-center font-bold">EASYPAISA</div>
            </div>
          </div>

          <div>
            <h3 className="text-[#000000] text-2xl font-semibold mb-4">Download Our App</h3>
            <div className="flex flex-col gap-3 max-w-[150px]">
               <div className="bg-white border border-gray-600 rounded-md p-1 flex items-center gap-2 cursor-pointer">
                  <img src="data:image/png;base64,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" alt="" />
                  {/* <div className="w-5 h-5 bg-white rounded-full"></div>
                  <div className="text-[8px]">GET IT ON <span className="block text-[12px] font-bold">Google Play</span></div> */}
               </div>
               <div className="border bg-amber-50 border-gray-600 rounded-md p-1 flex items-center gap-2 cursor-pointer">
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT5wbyQA1MXQWe_E1TtPb5zBklQjH_N_xVnQ&s" alt="" />
               </div>
            </div>
          </div>
        </div>

        {/* Footer Copyright */}
        <div className= {` ${!darkMode ? "text-black pt-8" : "text-white pt-8"}  border-t border-gray-80 text-center text-xs`} >
          <p>© 2026 DarazStore. All rights reserved - Hyder Ali Pink</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;