import React from 'react'

function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 p-10 bg-[#0d0d0d07]">
      <div className="text-black text-[14pt] font-semibold ml-2.5">
        Loading
        <span className="ml-1 opacity-0 animate-[blink_1.5s_infinite]">.</span>
        <span className="ml-1 opacity-0 animate-[blink_1.5s_infinite_0.3s]">.</span>
        <span className="ml-1 opacity-0 animate-[blink_1.5s_infinite_0.6s]">.</span>
      </div>

      <div className="flex items-center box-border p-[5px] w-[200px] h-[30px] bg-[#212121] rounded-full shadow-[inset_-2px_2px_4px_0px_#0c0c0c]">
        
        <div className="relative flex flex-col justify-center h-5 w-0 overflow-hidden rounded-full bg-gradient-to-t from-[#de4a0f] to-[#f9c74f] animate-[loading_4s_ease-out_infinite]">
          
          <div className="absolute flex items-center gap-[18px]">
            {[...Array(10)].map((_, i) => (
              <div 
                key={i} 
                className="w-[10px] h-[45px] opacity-30 rotate-[45deg] bg-gradient-to-br from-white to-transparent"
              />
            ))}
          </div>

        </div>
      </div>

      <style>{`
        @keyframes loading {
          0% { width: 0; }
          80%, 100% { width: 100%; }
        }
        @keyframes blink {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  )
}

export default Loading
