import LeftNavIcons from "./LeftNavIcons"
import SearchBar from "./SearchBar"

export default function Navbar({darkMode, setDarkMode}){



    return (
        <nav className={`${ !darkMode ? "bg-amber-700 text-white" : "bg-black text-white"}`}>
  <div className="max-w-7xl mx-auto px-4">
    <div className="flex h-20 items-center justify-between">
      
      <div className="flex items-center gap-8">
        <img
          src="https://imgcdn.latestmodapks.com/api/resize?url=https://www.latestmodapks.com/wp-content/uploads/2022/11/daraz-apk.png&width=160"
          alt="Logo"
          className="h-18"
        />
        <button onClick={()=>{ console.log("Navbar.jsx: Button clicked!")
          setDarkMode((prev)=> !prev)}} className={`px-4 py-2 ${ !darkMode ? "bg-amber-700 text-white" : "bg-black text-white"} rounded`} >{darkMode ? "Light-Mode" : "Dark-Mode"}</button>

        <ul className="hidden md:flex gap-6 text-sm font-medium">
          <li className="hover:text-blue-600 cursor-pointer">Dashboard</li>
          <li className="hover:text-blue-600 cursor-pointer">Products</li>
          <li className="hover:text-blue-600 cursor-pointer">About</li>
        </ul>
      </div>
         


    <SearchBar/>
<LeftNavIcons/>

      

    </div>
  </div>
</nav>

    )
}