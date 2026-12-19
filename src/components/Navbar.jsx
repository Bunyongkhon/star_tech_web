import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleUser,
  faSearch,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";





function Navbar() {
  const [searchText, setSearchText] = useState("");

  const [menuOpen, setMenuOpen] = useState(false);


  function InputHandler(event){
  console.log(event.target.value)
  setSearchText (event.target.value);
  
  }

  return (
    <header className="w-full fixed inset-x-0 top-0 z-50 bg-white border-b border-slate-200">
      <nav className="h-[52px] px-4 md:px-8 lg:px-14 flex items-center justify-between">
        <div className="h-full flex items-center gap-10">
          <a
            href="#"
            className="uppercase font-bold text-[16px] md:text-[18px] tracking-tight text-slate-900"
          >
            Star Tech Phone
          </a>

          <ul className="hidden md:flex items-center text-gray-600 font-medium capitalize text-[14px] gap-6">
            <li>
              <a href="#" className="hover:text-black transition-colors">
                home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition-colors">
                smartphone
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition-colors">
                tablet
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition-colors">
                accessory
              </a>
            </li>
          </ul>
        </div>

        <div className="h-full flex items-center gap-4 text-[17px] text-slate-800">
          <p>hello guy :{searchText}</p>
          <input onChange={InputHandler} className="border rounded"/>
          
         
          <button
            aria-label="Search"
            className="hover:text-black transition-colors cursor-pointer"
          >
            <FontAwesomeIcon icon={faSearch} />
          </button>

          <button
            aria-label="User Account"
            className="hidden md:block hover:text-black transition-colors cursor-pointer"
          >
            <FontAwesomeIcon icon={faCircleUser} />
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden text-[19px] hover:text-black transition-colors cursor-pointer"
          >
            <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 shadow-md">
          <ul className="flex flex-col gap-3 text-gray-700 font-medium capitalize text-[15px]">
            <li>
              <a
                href="#"
                onClick={() => setMenuOpen(false)}
                className="block py-1.5 hover:text-black"
              >
                home
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setMenuOpen(false)}
                className="block py-1.5 hover:text-black"
              >
                smartphone
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setMenuOpen(false)}
                className="block py-1.5 hover:text-black"
              >
                tablet
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setMenuOpen(false)}
                className="block py-1.5 hover:text-black"
              >
                accessory
              </a>
            </li>
            <li className="pt-2 border-t border-slate-100">
              <a
                href="#"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 py-1.5 text-slate-800"
              >
                <FontAwesomeIcon icon={faCircleUser} />
                <span>Account</span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;
