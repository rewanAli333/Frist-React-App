import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import './Layout.css'

export default function Layout() {
  return <div className="app-root">
        
    <nav class="navbar navbar-expand-lg">
  <div class="container-fluid">
    <a class="navbar-brand text-uppercase text-white fs-2 fw-bold" href="#">Start Framework</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div class="navbar-nav ms-auto">
        <NavLink class="nav-link text-uppercase text-white fs-5 px-3" to="/about">about</NavLink>
        <NavLink class="nav-link text-uppercase text-white fs-5 px-3" to="/portfolio">portfolio</NavLink>
        <NavLink class="nav-link text-uppercase text-white fs-5 px-3" to="/contact">contact</NavLink>
      </div>
    </div>
  </div>
</nav>

        <main className="main-content">
            <Outlet />
        </main>
      <div className="total-footer">
        <footer className='footer-1'>
        <div className="container">
          <div className="row">
            <div className="col-sm-12 col-md-4 text-center">
              <h3 className='text-white text-uppercase'>location</h3>
              <p className='text-white'>2215 John Daniel Drive</p>
              <span className='text-white'>Clark, MO 65243</span>
            </div>

            <div className="col-sm-12 col-md-4">
              <h3 className='text-white text-uppercase text-center'>AROUND THE WEB</h3>
              <div className="icons d-flex justify-content-center align-items-center">
                <span className='circle me-2 d-flex justify-content-center align-items-center'>
                <i class="fa-brands fa-facebook text-white fs-5"></i>
                </span>
                <span className='circle me-2 d-flex justify-content-center align-items-center'>
                <i class="fa-brands fa-twitter text-white fs-5"></i>
                </span>
                <span className='circle me-2 d-flex justify-content-center align-items-center'>
                <i class="fa-brands fa-linkedin-in text-white fs-5"></i>
                </span>
                <span className='circle me-2 d-flex justify-content-center align-items-center'>
                <i class="fa-solid fa-globe text-white fs-5"></i>
              </span>
              </div>
            </div>

            <div className="col-sm-12 col-md-4 text-center">
              <h3 className='text-uppercase text-white'>about freelancer</h3>
              <p className='text-white'>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
            </div>
          </div>
        </div>


      </footer>
      <div className="footer-2 d-flex justify-content-center align-items-center">
          <span className='text-white'>Copyright © Your Website 2021</span>
        </div>
        </div>
      </div>
    
    
  
}
