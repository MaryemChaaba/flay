import img from "../../assets/10.jpg";
import Aos from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from "react";
function Lounge() {
 useEffect(() => {
    Aos.init({duration:2000})
   },[])
  return (
    <section className="section  container lounge">
      <div className="loungeContainer grid">
        <div className="titleDiv">
            <h2 data-aos='fade-down' data-aos-duration='2000' >Lorem ipsum dolor sit amet.</h2>
        </div>
        <div className="sectionContainer grid">
        <div  data-aos='fade-right' data-aos-duration='2000' className="loungeImg">
          <img src={img} alt="" />
        </div>
        <div  data-aos='fade-left' data-aos-duration='2000'  className="loungeInfo grid">
          <div  className="singleLounge">
            <span className="title">title</span>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Deleniti, pariatur a aspernatur modi repellendus voluptates?
            </p>
          </div>
          <div className="singleLounge">
            <span className="title">title</span>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Deleniti, pariatur a aspernatur modi repellendus voluptates?
            </p>
          </div>
          <div  className="singleLounge">
            <span className="title">title</span>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Deleniti, pariatur a aspernatur modi repellendus voluptates?
            </p>
          </div>
          <div   className="singleLounge">
            <span className="title">title</span>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Deleniti, pariatur a aspernatur modi repellendus voluptates?
            </p>
          </div>
          <div  className="singleLounge">
            <span className="title">title</span>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Deleniti, pariatur a aspernatur modi repellendus voluptates?
            </p>
          </div>
          <div   className="singleLounge">
            <span className="title">title</span>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Deleniti, pariatur a aspernatur modi repellendus voluptates?
            </p>
          </div>
        </div>
        </div>
        
      </div>
    </section>
  );
}

export default Lounge;
