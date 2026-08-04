import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="bg-[#161616] border-b border-gray-800/60 py-3.5 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        <Link to="/" className="flex items-center gap-3 ">
           <div className="w-10 h-10 rounded-full flex items-center justify-center "> 
              <img  src="src/assets/logo-GdqARQRt.png"/>
          </div>
        
           <div>
             <span className="text-white font-bold text-xl block leading-tight">عدسة</span>
             <span className="text-[11px] text-orange-400 font-normal">عالم التصوير الفوتوغرافي</span>
           </div>
        </Link>

        
        <nav className="hidden md:flex items-center bg-[#161616] p-1 rounded-full border border-gray-800/80 ">
          <NavLink 
            to="/" 
            end
            className={({ isActive }) => 
              `px-4 py-2 rounded-full text-xs font-semibold no-underline transition-all duration-200 ${
                isActive ? 'bg-[#f95700] text-white' : 'text-gray-400 hover:text-white'
              }`
            }
          >
            الرئيسية
          </NavLink>
          <NavLink 
            to="/Blog" 
            className={({ isActive }) => 
              `px-4 py-2 rounded-full text-xs font-semibold no-underline transition-all duration-200 ${
                isActive ? 'bg-[#f95700] text-white' : 'text-gray-400 hover:text-white'
              }`
            }
          >
            المدونة
          </NavLink>
         
           <NavLink 
             to="/about"
            className={({ isActive }) => 
              `px-4 py-2 rounded-full text-xs font-semibold no-underline transition-all duration-200 ${
                isActive ? 'bg-[#f95700] text-white' : 'text-gray-400 hover:text-white'
              }`
            }
          >
             من نحن
          </NavLink>
        </nav>

        
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-white transition-colors">
            <svg xmlns="httpwww.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button className="bg-[#f95700] hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-5  transition-all duration-200 shadow-md shadow-orange-950/30">
            ابدأ القراءة
          </button>
        </div>

      </div>
    </header>
  );
}