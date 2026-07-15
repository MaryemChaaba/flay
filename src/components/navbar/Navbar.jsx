import "./navbar.css";

import { SiConsul } from "react-icons/si";
import { BsPhoneVibrate } from "react-icons/bs";
import { AiOutlineGlobal } from "react-icons/ai";
import { CgMenuGridO } from "react-icons/cg";

import logo from "../../assets/Calque1.png";
import { useState } from "react";
function Navbar() {
    const [active, setActive]= useState('navbarMenu ')
    const [navBg, setNavBg] = useState('navbarTwo')
    const addBg=()=>{
      if (window.scrollY>=10) {
        setNavBg('navbarTwo bg')
      }
      else{
        setNavBg('navbarTwo')
      }
      
    }
    window.addEventListener('scroll',addBg)
  return (
    <div className="navbar flex">
      <div className="navbarOne flex">
        <div>
          <SiConsul className="icon" />
        </div>

        <ul className="flex none">
          <li className="flex">
            <BsPhoneVibrate className="icon" />
            Support
          </li>
          <li className="flex">
            <AiOutlineGlobal className="icon" />
            Languages
          </li>
        </ul>
        <div className="atb flex">
          <span>Sign In</span>
          <span>Sign Out</span>
        </div>
      </div>
      <div className={`${navBg} flex`}>
        <div className="logoDiv">
          <img src={logo} alt="logo" className="logo" />
        </div>
        <div className={`${active} flex`}>
          <ul className="menu flex">
            <li onClick={()=>setActive('navbarMenu')} className="listItem">Home</li>
            <li onClick={()=>setActive('navbarMenu')} className="listItem">About</li>
            <li  onClick={()=>setActive('navbarMenu')}className="listItem">Offers</li>
            <li onClick={()=>setActive('navbarMenu')} className="listItem">Seats</li>
            <li onClick={()=>setActive('navbarMenu')} className="listItem">Destinations</li>
          </ul>
          <button onClick={()=>setActive('navbarMenu')} className="btn flex btnOne">Contact</button>
        </div>
        <button className="btn flex btnTwo none">Contact</button>
        <div onClick={()=>setActive('navbarMenu active' )} className="toggleIcon">
          <CgMenuGridO className="icon" />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
