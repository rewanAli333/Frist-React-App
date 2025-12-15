import React from 'react'
import './Portfolio.css'
import imgCard1 from '../../assets/Images/poert1.png'
import imgCard2 from '../../assets/Images/port2.png'
import imgCard3 from '../../assets/Images/port3.png'




export default function Portfolio() {
    return <>
        <section className='portfolio d-flex justify-content-center align-items-center my-5'>
            <div className="container">
                <div className="portfolio-text position-relative d-flex justify-content-center align-items-center flex-column">
                    <h2 className='position-relative text-uppercase fw-bold fs-1'>portfolio component</h2>
                    <i class="fa-solid fa-star fs-3 mt-2"></i>
                </div>
                <div className="row pt-5 g-5">
                    <div className="col-sm-12 col-md-6 col-lg-4">
                        <div className="total-card  position-relative rounded-2 overflow-hidden">
                            <div className="img-card">
                            <img src={imgCard1} alt="img1" className='w-100' />
                                <div className="card-layer position-absolute top-0 h-100 w-100 d-flex justify-content-center align-items-center text-white">
                                    <span className='circl d-flex justify-content-center align-items-center'>
                                        <i class="fa-solid fa-plus"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-12 col-md-6 col-lg-4">
                        <div className="total-card  position-relative rounded-2 overflow-hidden">
                            <div className="img-card">
                            <img src={imgCard2} alt="img1" className='w-100' />
                                <div className="card-layer position-absolute top-0 h-100 w-100 d-flex justify-content-center align-items-center text-white">
                                    <span className='circl d-flex justify-content-center align-items-center'>
                                        <i class="fa-solid fa-plus"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-12 col-md-6 col-lg-4">
                        <div className="total-card  position-relative rounded-2 overflow-hidden">
                            <div className="img-card">
                            <img src={imgCard3} alt="img1" className='w-100' />
                                <div className="card-layer position-absolute top-0 h-100 w-100 d-flex justify-content-center align-items-center text-white">
                                    <span className='circl d-flex justify-content-center align-items-center'>
                                        <i class="fa-solid fa-plus"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-12 col-md-6 col-lg-4">
                        <div className="total-card  position-relative rounded-2 overflow-hidden">
                            <div className="img-card">
                            <img src={imgCard1} alt="img1" className='w-100' />
                                <div className="card-layer position-absolute top-0 h-100 w-100 d-flex justify-content-center align-items-center text-white">
                                    <span className='circl d-flex justify-content-center align-items-center'>
                                        <i class="fa-solid fa-plus"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-12 col-md-6 col-lg-4">
                        <div className="total-card  position-relative rounded-2 overflow-hidden">
                            <div className="img-card">
                            <img src={imgCard2} alt="img1" className='w-100' />
                                <div className="card-layer position-absolute top-0 h-100 w-100 d-flex justify-content-center align-items-center text-white">
                                    <span className='circl d-flex justify-content-center align-items-center'>
                                        <i class="fa-solid fa-plus"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-12 col-md-6 col-lg-4">
                        <div className="total-card  position-relative rounded-2 overflow-hidden">
                            <div className="img-card">
                            <img src={imgCard3} alt="img1" className='w-100' />
                                <div className="card-layer position-absolute top-0 h-100 w-100 d-flex justify-content-center align-items-center text-white">
                                    <span className='circl d-flex justify-content-center align-items-center'>
                                        <i class="fa-solid fa-plus"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
}
