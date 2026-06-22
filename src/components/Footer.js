"use client";

import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <footer
        className="pt-5 pb-3 border-top"
        style={{ backgroundColor: "#f8fbff" }}
      >
        <div className="container">
          <div className="row gy-4">
            {/* About Company */}
            <div className="col-lg-4 col-md-6">
              <h5 className="fw-bold mb-3 text-primary">
                MESICH Projects & Solutions Pvt. Ltd.
              </h5>

              <p className="small text-muted">
                MESICH Projects & Solutions Pvt. Ltd. is a trusted service
                provider specializing in E-Tender Solutions, GeM Assistance,
                Hospitality & Tourism, and Parivahan Services. We help
                businesses and individuals navigate government processes with
                professionalism, transparency, and efficiency.
              </p>

              <h6 className="fw-bold mt-4 mb-2">
                Registered Office
              </h6>

              <p className="small text-muted mb-2">
                Ranchi, Jharkhand, India
              </p>

              <p className="small text-muted mb-1">
                <strong>GSTIN:</strong> 20AAOCM7545D1ZK
              </p>

              <p className="small text-muted">
                Delivering reliable business solutions across India.
              </p>

              {/* Social Icons */}
              <div className="d-flex gap-3 mt-3">
                <a
                  href="#"
                  className="text-secondary fs-5"
                  aria-label="Facebook"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="#"
                  className="text-secondary fs-5"
                  aria-label="Twitter"
                >
                  <FaTwitter />
                </a>

                <a
                  href="#"
                  className="text-secondary fs-5"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="#"
                  className="text-secondary fs-5"
                  aria-label="YouTube"
                >
                  <FaYoutube />
                </a>

                <a
                  href="#"
                  className="text-secondary fs-5"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>

            {/* Services */}
            <div className="col-lg-4 col-md-6">
              <h5 className="fw-bold mb-3">Our Services</h5>

              <div className="d-flex flex-column gap-2">
                <Link
                  href="/services/e-tender-solutions"
                  className="text-muted text-decoration-none"
                >
                  E-Tender Solutions
                </Link>

                <Link
                  href="/services/gem-help"
                  className="text-muted text-decoration-none"
                >
                  GeM Help & Registration
                </Link>

                <Link
                  href="/services/hospitality-tourism"
                  className="text-muted text-decoration-none"
                >
                  Hospitality & Tourism
                </Link>

                <Link
                  href="/services/parivahan-services"
                  className="text-muted text-decoration-none"
                >
                  Parivahan Services
                </Link>
              </div>

              <h5 className="fw-bold mt-4 mb-3">
                Quick Links
              </h5>

              <div className="d-flex flex-column gap-2">
                <Link
                  href="/about-us"
                  className="text-muted text-decoration-none"
                >
                  About Us
                </Link>

                <Link
                  href="/our-team"
                  className="text-muted text-decoration-none"
                >
                  Our Team
                </Link>

                <Link
                  href="/services"
                  className="text-muted text-decoration-none"
                >
                  Services
                </Link>

                <Link
                  href="/contact-us"
                  className="text-muted text-decoration-none"
                >
                  Contact Us
                </Link>

                <Link
                  href="/registered-office"
                  className="text-muted text-decoration-none"
                >
                  Registered Office
                </Link>
              </div>
            </div>

            {/* Contact Details */}
            <div className="col-lg-4 col-md-12">
              <h5 className="fw-bold mb-3">Contact Information</h5>

              <div className="small text-muted">
                <div className="mb-3">
                  <h6 className="fw-semibold text-dark mb-1">
                    Email
                  </h6>
                  <p className="mb-0">
                    info@mesich.in
                  </p>
                </div>

                <div className="mb-3">
                  <h6 className="fw-semibold text-dark mb-1">
                    Website
                  </h6>
                  <p className="mb-0">
                    www.mesich.in
                  </p>
                </div>

                <div className="mb-3">
                  <h6 className="fw-semibold text-dark mb-1">
                    Office Hours
                  </h6>
                  <p className="mb-0">
                    Monday - Saturday
                    <br />
                    09:00 AM - 06:00 PM
                  </p>
                </div>

                <div className="mb-3">
                  <h6 className="fw-semibold text-dark mb-1">
                    Service Coverage
                  </h6>
                  <p className="mb-0">
                    Providing professional business solutions,
                    tender support, GeM services, tourism,
                    and transport assistance across India.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <hr className="my-4" />

          {/* Footer Menu */}
          <div className="text-center">
            <p className="small text-muted mt-2">
              © {new Date().getFullYear()} MESICH Projects & Solutions
              Pvt. Ltd. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;