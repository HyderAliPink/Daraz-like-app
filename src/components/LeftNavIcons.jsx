import React from 'react'

function LeftNavIcons() {
  return (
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
          className="h-14 w-14 rounded-full cursor-pointer"
        />

        <button className="md:hidden">
          ☰
        </button>
      </div>
  )
}

export default LeftNavIcons
