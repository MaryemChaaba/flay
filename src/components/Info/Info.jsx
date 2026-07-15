import { BsBookmarkCheck, BsShieldFillCheck } from "react-icons/bs";
import { RxCalendar } from "react-icons/rx";
 import Aos from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from "react";
function Info() {
  useEffect(() => {
    Aos.init({duration:2000})
   },[])
  return (
    <section className="section info ">
      <div className="secContainer container">
      <div className="devTitle flex">
        <h2 data-aos='fade-right' data-aos-duration='2000' >Travel to make memories all around the world</h2>
        <button data-aos='fade-left' className="btn">View All</button>
      </div>
      <div className="infoDiv grid">
        <div data-aos='fade-up' data-aos-duration='2000' className="singleInfo grid">
          <div className="iconDiv flex">
            <RxCalendar className="icon" />
          </div>
          <span className="cardTitle">Book and Relax</span>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
        </div>

        <div data-aos='fade-up' data-aos-duration='2200' className="singleInfo grid">
          <div className="iconDiv flex colorOne">
            <BsShieldFillCheck className="icon " />
          </div>
          <span className="cardTitle">Book and Relax</span>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aliquid eius odit error nostrum debitis quidem!</p>
        </div>

        <div data-aos='fade-up' data-aos-duration='2500' className="singleInfo grid">
          <div className="iconDiv flex colorTwo">
            <BsBookmarkCheck className="icon" />
          </div>
          <span className="cardTitle">Book and Relax</span>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolores sequi, iusto libero corrupti velit omnis. Consequuntur nostrum dolorem aliquid id.</p>
        </div>
      </div>
      </div>
    </section>
  );
}

export default Info;
