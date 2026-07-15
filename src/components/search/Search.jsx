import {HiLocationMarker} from 'react-icons/hi'
import {RiAccountPinCircleLine} from 'react-icons/ri'
import {RxCalendar} from 'react-icons/rx'
import { useEffect } from 'react'
import Aos from 'aos'
import 'aos/dist/aos.css'
function Search() {

  useEffect(() => {
   Aos.init({duration:2000})
  },[])

  return (
    <section className="section container search">
        <div className="searchType grid">
            <div className="type flex"><span>Economy</span></div>
            <div className="type flex"><span>Business Class</span> </div>
            <div className="type flex"><span>First Class</span></div>
        </div>
        <div data-aos='fade-up' data-aos-duration='2500'  className="searchInputs    grid">
            <div className="singleInput flex">
                <div className="iconDev">
                    <HiLocationMarker className='icon'/>
                </div>
                <div className="text"><h4>Location</h4>
                <input type="text" placeholder="Where do you want to go" />
                </div>
            </div>
            <div className="singleInput flex">
                <div className="iconDev">
                    <RiAccountPinCircleLine className='icon'/>
                </div>
                <div className="text"><h4>Location</h4>
                <input type="text" placeholder="Where do you want to go" />
                </div>
            </div>
            <div className="singleInput flex">
                <div className="iconDev">
                    <RxCalendar className='icon'/>
                </div>
                <div className="text"><h4>Location</h4>
                <input type="text" placeholder="Where do you want to go" />
                </div>
            </div>
            <div style={{display:'block',margin:"auto"}}>
            <button className="btn">Search Flight</button>
            </div>
        </div>
        
    </section>
  )
}

export default Search