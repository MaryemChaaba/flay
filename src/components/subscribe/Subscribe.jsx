import Aos from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from "react";
export default function Subscribe() {
  useEffect(() => {
    Aos.init({duration:2000})
   },[])
  return (
    <section  className=" subscribe">
      <div className="secContainer container" data-aos='fade-down' data-aos-duration='2000'>
        <h2>Subscribe Newsletter and get Latest News</h2>
        <div className="subscrbeInput flex">
            <input type="text" placeholder="Enter your email adress" />
            <button className="btn">Subscribe</button>
        </div>
        </div>
    </section>
  )
}
