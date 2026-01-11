import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import MainSection from "./components/MainSection";
import FilterBtns from "./components/FilterBtns";
import { useProducts } from "./Hooks/useProducts";

function App() {
  const [category, setCategory] = useState();
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`min-h-screen ${
        darkMode ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      {" "}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <FilterBtns setCategory={setCategory} />
      <MainSection category={category} />
    </div>
  );
}

export default App;
