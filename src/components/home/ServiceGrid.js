"use client";

import Image from "next/image";
import Link from "next/link";

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
} from "reactstrap";

import {
  FaArrowRight,
  FaFileContract,
  FaHandshake,
  FaPlaneDeparture,
  FaTruck,
} from "react-icons/fa";
import serimg1 from "../../assets/images/ser-1.jpg"
import serimg2 from "../../assets/images/ser-2.jpg"
import serimg3 from "../../assets/images/ser-3.jpg"
import serimg4 from "../../assets/images/ser-4.jpg"




const services = [
  {
    title: "E-Tender Solutions",
    icon: <FaFileContract />,
    image: serimg1,
    url: "/services/e-tender-solutions",
    description:
      "Complete assistance for government and private tender participation, documentation and submission.",
  },
  {
    title: "GeM Help & Registration",
    icon: <FaHandshake />,
    image: serimg2,
    url: "/services/gem-help",
    description:
      "Seller onboarding, catalog management and bid support on the Government e Marketplace platform.",
  },
  {
    title: "Hospitality & Tourism",
    icon: <FaPlaneDeparture />,
    image: serimg3,
    url: "/services/hospitality-tourism",
    description:
      "Professional travel, hospitality and tourism services designed for businesses and individuals.",
  },
  {
    title: "Parivahan Services",
    icon: <FaTruck />,
    image: serimg4,
    url: "/services/parivahan-services",
    description:
      "Vehicle registration, transport documentation and compliance support across India.",
  },
];

const ServiceGrid = () => {
  return (
    <section className="py-5 bg-light">
      <Container>
        <Row className="justify-content-center mb-5">
          <Col lg={8} className="text-center">
            <span
              className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-3"
              data-aos="zoom-in"
            >
              OUR SERVICES
            </span>

            <h2
              className="fw-bold mb-3"
              data-aos="zoom-in"
            >
              Comprehensive Business &, <br/>
              Government Support Services
            </h2>

            <p
              className="text-secondary"
              data-aos="zoom-in"
            >
              We provide professional solutions
              that help businesses, contractors,
              transport operators and
              entrepreneurs achieve their goals
              efficiently and confidently.
            </p>
          </Col>
        </Row>

        <Row className="g-4">
          {services.map((service, index) => (
            <Col
              lg={3}
              md={6}
              key={index}
              data-aos="zoom-in"
            >
              <Card className="border-0 shadow-sm rounded-4 h-100">
                <div className="p-3 pb-0">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={600}
                    height={400}
                    className="img-fluid rounded-4"
                  />
                </div>

                <CardBody className="d-flex flex-column p-4">
                  <div
                    className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: "55px",
                      height: "55px",
                    }}
                  >
                    <span
                      className="text-st fs-4"
                    >
                      {service.icon}
                    </span>
                  </div>

                  <h5 className="fw-bold mb-3">
                    {service.title}
                  </h5>

                  <p className="text-muted mb-4">
                    {service.description}
                  </p>

                  <div className="mt-auto">
                    <Button
                      tag={Link}
                      href={service.url}
                      color="primary"
                      className="rounded-pill px-4 st-bg"
                    >
                      Know More
                      <FaArrowRight className="ms-2" />
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="mt-5">
          <Col lg={12}>
            <div
              className="st-bg rounded-4 shadow-sm p-4 p-lg-5"
              data-aos="zoom-in"
            >
              <Row className="align-items-center">
                <Col lg={8}>
                  <h3 className="fw-bold mb-2 text-white">
                    Need Professional Assistance?
                  </h3>

                  <p className="text-white mb-lg-0">
                    Our experts are ready to help
                    you with tender participation,
                    GeM registration, tourism
                    services and transport
                    documentation support.
                  </p>
                </Col>

                <Col lg={4} className="text-lg-end">
                  <Button
                    color="primary"
                    size="md"
                    className="rounded-pill px-4 bg-warning"
                  >
                    Get Free Consultation
                  </Button>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ServiceGrid;