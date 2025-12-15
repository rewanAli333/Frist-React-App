import React from 'react'
import './About.css'

export default function About() {
    return <>
        <section className='about'>
                <div className="about-contant d-flex justify-content-center align-items-center h-100">
                    <div className="container d-flex justify-content-center align-items-center flex-column">
                    <h2 className='text-white text-uppercase fw-bold fs-1 my-4'>about component</h2>
                    <i class="fa-solid fa-star fs-3 text-white mb-4"></i>
                    <div className="row mt-3">
                        <div className="col-sm-12 col-md-6">
                            <p className='text-white'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                        </div>
                        <div className="col-sm-12 col-md-6">
                            <p className='text-white'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                        </div>
                    </div>
                    </div>
                </div>
        </section>
    </>
}
