import img from "../../assets/Calque1.png";
import { TiSocialFacebook } from "react-icons/ti";
import { AiOutlineTwitter } from "react-icons/ai";
import { AiFillYoutube } from "react-icons/ai";
import { FaPinterestP } from "react-icons/fa";
import Aos from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from "react";
function Footer() {
useEffect(() => {
    Aos.init({duration:2000})
   },[])
  return (
    <div className=" footer">
      <div className="footerContainer container grid">
        <div data-up='fade-up' data-aos-duration='2000' className="socialsDiv">
          <img src={img} alt="" width="20" />
          <p>Lorem ipsum dolor sit amet,<br/> consectetur adipisicing elit.</p>
          <div className="socials flex">
            <div className="divIcon flex">
              <TiSocialFacebook className="icon" />
            </div>
            <div className="divIcon flex">
              <AiOutlineTwitter className="icon" />
            </div>
            <div className="divIcon flex">
              <AiFillYoutube className="icon" />
            </div>
            <div className="divIcon flex">
              <FaPinterestP className="icon" />
            </div>
          </div>
        </div>
        <div data-aos='fade-up' data-aos-duration='2500' className="linkDiv">
          <div className="title">Information</div>
          <p className="linkItem">Home</p>
          <p className="linkItem">Explore</p>
          <p className="linkItem">Travel</p>
          <p className="linkItem">Flight status</p>
          <p className="linkItem">Check-in</p>
          <p className="linkItem">Manage your booking</p>
        </div>
        <div className="linkDiv" data-aos='fade-up' data-aos-duration='3000'>
          <div className="title">Information</div>
          <p className="linkItem">Home</p>
          <p className="linkItem">Explore</p>
          <p className="linkItem">Travel</p>
          <p className="linkItem">Flight status</p>
          <p className="linkItem">Check-in</p>
          <p className="linkItem">Manage your booking</p>
        </div>
        <div className="linkDiv" data-aos='fade-up' data-aos-duration='3000'>
          <div className="title">Information</div>
          <p className="linkItem">Home</p>
          <p className="linkItem">Explore</p>
          <p className="linkItem">Travel</p>
          <p className="linkItem">Flight status</p>
          <p className="linkItem">Check-in</p>
          <p className="linkItem">Manage your booking</p>
        </div>
      </div>
      <div className="rights">Copy right @2024</div>
    </div>
  );
}

export default Footer;
