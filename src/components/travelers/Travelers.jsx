import imgp1 from "../../assets/p1.jpg";
import imgp2 from "../../assets/p2.jpg";
import imgp3 from "../../assets/p3.jpg";
import imgp4 from "../../assets/p4.jpg";
import img1 from "../../assets/1.jpg";
import img2 from "../../assets/2.jpg";
import img3 from "../../assets/13.jpg";
import img4 from "../../assets/11.jpg";
import Aos from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from "react";
function Travelers() {
useEffect(() => {
    Aos.init({duration:2000})
   },[])
  return (
    <section data-aos='fade-down' data-aos-duration='2000' className="travelers section container">
      <div className="divTitle">
        <h2 >Top Travelers of the month!</h2>
      </div>
      <div className="cardTravelers grid">
        <div data-aos='fade-up' data-aos-duration='2000' className="singleTravelers">
          <img src={img1} alt="" className="imgBg" />
          <img src={imgp1} alt="" className="imgTop" />
          <div className="name">
            <span className="title">Nicol Web</span>
            <p>@nicolweb</p>
          </div>
        </div>

        <div data-aos='fade-p' data-aos-duration='2000' className="singleTravelers">
          <img src={img2} alt="" className="imgBg" />
          <img src={imgp2} alt="" className="imgTop" />
          <div className="name">
            <span className="title">Nicol Web</span>
            <p>@nicolweb</p>
          </div>
        </div>

        <div data-aos='fade-p' data-aos-duration='2000' className="singleTravelers">
          <img src={img3} alt="" className="imgBg" />
          <img src={imgp3} alt="" className="imgTop" />
          <div className="name">
            <span className="title">Nicol Web</span>
            <p>@nicolweb</p>
          </div>
        </div>

        <div data-aos='fade-p' data-aos-duration='2000' className="singleTravelers">
          <img src={img4} alt="" className="imgBg" />
          <img src={imgp4} alt="" className="imgTop" />
          <div className="name">
            <span className="title">Nicol Web</span>
            <p>@nicolweb</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Travelers;
