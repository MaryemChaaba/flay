import { useEffect } from 'react'
// import img from '../../assets/img.jpg'
import home from '../../assets/Calque1.png'
import video from '../../assets/video.mp4'
import Aos from 'aos'
import 'aos/dist/aos.css'
function Home() {
  useEffect(() => {
   Aos.init({duration:2000})
  },[])
  
  return (
    <section className="home  flex">
        <div className="homeTitle">
            <h1 data-aos='fade-up' data-aos-duration='2500' >Lorem ipsum dolor sit amet consectetur adipisicing elit.</h1>
        </div>
        <div className="homeVideo flex">
            <video src={video} autoPlay muted loop type='video.mp4'/>
            <img src={home} alt="img" className='bgImage' />
        </div>
    </section>
  )
}

export default Home