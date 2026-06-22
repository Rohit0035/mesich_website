"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Container,
  Row,
  Col,
  Button,
  Badge,
} from "reactstrap";

import {
  FaArrowRight,
  FaFileContract,
  FaHandshake,
  FaBuilding,
  FaCheckCircle,
} from "react-icons/fa";
import HeroImg from "../../assets/images/hero-img.png"

const HeroSection = () => {
  return (
    <section
      className="position-relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg,#0B3D91 0%, #0F766E 100%)",
      }}
    >
      <div
        className="position-absolute rounded-circle"
        style={{
          width: "400px",
          height: "400px",
          background: "rgba(255,255,255,.05)",
          top: "-100px",
          right: "-100px",
        }}
      />

      <div
        className="position-absolute rounded-circle"
        style={{
          width: "300px",
          height: "300px",
          background: "rgba(255,255,255,.05)",
          bottom: "-100px",
          left: "-100px",
        }}
      />

      <Container className="">
        <Row className="align-items-center">
          <Col lg={7} className="mb-3">
            <div data-aos="zoom-in">
              <Badge
                color="warning"
                pill
                className="px-3 py-2 mb-3 text-dark fw-semibold"
              >
                Trusted Government & Business Solutions
              </Badge>

              <h1
                className=" fw-bold text-white mb-4"
                style={{ lineHeight: "1.15" }}
              >
                Simplifying
                <span className="text-warning">
                  {" "}
                  E-Tender,
                </span>
                 GeM & Business
                Solutions Across India
              </h1>

              <p
                className="text-white-50 mb-4"
              >
                MESICH Projects & Solutions Pvt. Ltd.
                provides professional E-Tender
                Solutions, GeM Registration &
                Support, Hospitality & Tourism
                Services, and Parivahan Assistance
                for businesses and individuals
                nationwide.
              </p>

              <div className="d-flex flex-wrap gap-3 mb-5">
                <Button
                  color="warning"
                  size="lg"
                  className="fw-semibold"
                >
                  Get Consultation
                  <FaArrowRight className="ms-2" />
                </Button>

                <Button
                  outline
                  color="light"
                  size="lg"
                >
                  Explore Services
                </Button>
              </div>

              <Row className="g-3">
                <Col xs={6}>
                  <div className="d-flex align-items-center text-white">
                    <FaCheckCircle className="text-warning me-2" />
                    E-Tender Support
                  </div>
                </Col>

                <Col xs={6}>
                  <div className="d-flex align-items-center text-white">
                    <FaCheckCircle className="text-warning me-2" />
                    GeM Registration
                  </div>
                </Col>

                <Col xs={6}>
                  <div className="d-flex align-items-center text-white">
                    <FaCheckCircle className="text-warning me-2" />
                    Tourism Services
                  </div>
                </Col>

                <Col xs={6}>
                  <div className="d-flex align-items-center text-white">
                    <FaCheckCircle className="text-warning me-2" />
                    Parivahan Help
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
          <Col lg={5}>
            <div
              data-aos="zoom-in"
              className="position-relative"
            >
            <Image src={HeroImg} alt="hero-img" className="w-100"/>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroSection;