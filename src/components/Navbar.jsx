export default function Navbar({darkMode, setDarkMode}){



    return (
        <nav style={{backgroundImage:`url(${"https://i.pinimg.com/736x/b1/9d/ae/b19dae49caf623431eefaa175b82865e.jpg"})`, backgroundSize: "cover", 
        backgroundPosition: "center" }} className=" border-b">
  <div className="max-w-7xl mx-auto px-4">
    <div className="flex h-16 items-center justify-between">
      
      <div className="flex items-center gap-8">
        <img
          src="https://myschoolworx.com/wp-content/uploads/2023/03/quickbooks_logo-white.png"
          alt="Logo"
          className="h-12"
        />
        <button onClick={()=>{ console.log("Navbar.jsx: Button clicked!")
          setDarkMode((prev)=> !prev)}} className="px-4 py-2 bg-amber-700 text-white rounded" >{darkMode ? "Light-Mode" : "Dark-Mode"}</button>

        <ul className="hidden md:flex gap-6 text-sm font-medium">
          <li className="hover:text-blue-600 cursor-pointer">Dashboard</li>
          <li className="hover:text-blue-600 cursor-pointer">Products</li>
          <li className="hover:text-blue-600 cursor-pointer">About</li>
        </ul>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative">
          🛒
        </button>

        <button className="relative">
          🔔
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
            1
          </span>
        </button>

        <img
          src="https://i.guim.co.uk/img/media/93000f2568af365b8bf70dd8af20913ebc30a20e/0_529_2076_1245/master/2076.jpg?width=700&quality=85&auto=format&fit=max&s=8a268d6657b48cdd4c3af46eac0735fe"
          alt="Avatar"
          className="h-8 w-8 rounded-full cursor-pointer"
        />

        <button className="md:hidden">
          ☰
        </button>
      </div>

    </div>
  </div>
</nav>

    )
}