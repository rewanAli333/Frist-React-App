import React from 'react'
import './Home.css'
import logo from '../../assets/Images/avataaars.svg';
export default function Home() {
    return (
        <>
            <section className='home'>
                
                <div className="home-contant d-flex justify-content-center align-items-center h-100">
                    <div className="container d-flex justify-content-center align-items-center flex-column py-5">
                        <div className="logo">
                            <img src={logo} alt="" className='w-100' />
                        </div> 
                        <h2 className='fs-1 fw-medium text-white text-uppercase'>start Framework</h2>
                        <i class="fa-solid fa-star fs-3 text-white mt-2"></i>
                        <span className='text-white mt-3'>Graphic Artist - Web Designer - Illustrator</span>

                    </div>
                </div>
        </section>
         </>
  )
}
