import img from "../../assets/11.jpg";
 import Aos from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from "react";
function Support() {
  
  useEffect(() => {
    Aos.init({duration:2000})
   },[])
  return (
    <section className="support container section ">
      <div className="sectionContainer grid">
        <div className="titleDiv">
          <small>Travel <br /> Support</small>
          <h2>Plan your travel with confidence</h2>
          <p>
            Find help with booking and travel plans, see what to expect along
            the jorney!
          </p>
        </div>
        <div  className="infoDiv grid">
          <div data-aos='fade-right' data-aos-duration='2000' className="supportInfo grid">
            <div  className="singleInfo grid">
              <small className="number">01</small>
              <h2>Title</h2>
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. <br/> Possimus nemo vel quaerat, excepturi rerum id fugiat incidunt tenetur <br/> explicabo distinctio eligendi placeat, dolore ea dolorem.
              </p>
            </div>
            <div  className="singleInfo grid">
            <small className="number colorOne">01</small>
              <h2>Title</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Aspernatur, nesci
              </p>
            </div>
            <div  className="singleInfo grid">
            <small className="number colorTwo">01</small>
              <h2>Title</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.  <br/>Similique aliquam vitae itaque architecto, <br/> magnam earum ducimus incidunt provident labore velit.
              </p>
            </div>
          </div>
          <div data-aos='fade-left' data-aos-duration='2000' className="supportImg">
            <img src={img} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Support;
