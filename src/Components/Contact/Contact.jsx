import React from "react";
import "./Contact.css";
export default function Contact() {
  return (
    <>
      <section className="contact  d-flex justify-content-center align-items-center mb-5">
        <div className="container">
          <div className="text d-flex flex-column justify-content-center align-items-center position-relative">
            <h2 className="text-uppercase fw-bold text-center mt-3 position-relative">
              conatct section
            </h2>
            <i class="fa-solid fa-star fs-4 mt-2"></i>
          </div>
          <div className="form mt-5">
            <div className="row justify-content-center">
              <div className="col-md-8 col-lg-6">
                <div class="mb-3">
                  <label
                    for="exampleFormControlInput1"
                    class="form-label text-start"
                  >
                    UserName:
                  </label>
                  <input
                    type="text"
                    class="w-100 input py-2 px-3 border-bottom border-0"
                    id="exampleFormControlInput1"
                    placeholder="UserName"
                  />
                </div>
                <div class="mb-3">
                  <label
                    for="exampleFormControlInput1"
                    class="form-label text-start"
                  >
                    UserAge:
                  </label>
                  <input
                    type="number"
                    class="w-100 input py-2 px-3 border-bottom border-0"
                    id="exampleFormControlInput1"
                    placeholder="UserAge"
                  />
                </div>
                <div class="mb-3">
                  <label
                    for="exampleFormControlInput1"
                    class="form-label text-start"
                  >
                    UserEmail:
                  </label>
                  <input
                    type="email"
                    class="w-100 input py-2 px-3 border-bottom border-0"
                    id="exampleFormControlInput1"
                    placeholder="UserEmail"
                  />
                </div>
                <div class="mb-3">
                  <label
                    for="exampleFormControlInput1"
                    class="form-label text-start"
                  >
                    UserPassward:
                  </label>
                  <input
                    type="passward"
                    class="w-100 input py-2 px-3 border-bottom border-0"
                    id="exampleFormControlInput1"
                    placeholder="UserPassward"
                  />
                </div>
              </div>
            </div>
          </div>

        
        </div>
        </section>
    </>
  );
}