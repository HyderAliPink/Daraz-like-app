import { useState } from "react";
import Navbar from "./components/Navbar";
import MainSection from "./components/MainSection";
import FilterBtns from "./components/FilterBtns";
import Carousel from "./components/Carousel";
import Footer from "./components/Footer";
import { useProducts } from "./Hooks/useProducts";
import Loading from "./loaders/Loading";

function App() {
  const [category, setCategory] = useState();
  
  const [darkMode, setDarkMode] = useState(false);
  const { Products} = useProducts()
   
   

  return (
    <div
      className={`min-h-screen ${
        darkMode ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      {" "}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Carousel/>
      <FilterBtns setCategory={setCategory} />
      {Products.length === 0 ?  
        <Loading/> : <MainSection category={category} darkMode={darkMode} setDarkMode={setDarkMode} /> } 
        <Footer darkMode={darkMode}/> 
        
        
        
        
       

      

    </div>
  );
}

export default App;
