"use client";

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
  FaAward,
  FaCheckCircle,
  FaClock,
  FaFileSignature,
  FaUsers,
  FaShieldAlt,
  FaArrowRight,
} from "react-icons/fa";

const reasons = [
  {
    icon: <FaAward size={32} />,
    title: "Industry Expertise",
    desc: "Professional guidance backed by practical experience across multiple business sectors.",
    color: "warning",
  },
  {
    icon: <FaFileSignature size={32} />,
    title: "End-to-End Support",
    desc: "Complete assistance from consultation to successful project completion.",
    color: "warning",
  },
  {
    icon: <FaClock size={32} />,
    title: "Fast Processing",
    desc: "Efficient workflows ensuring timely execution of every requirement.",
    color: "warning",
  },
  {
    icon: <FaShieldAlt size={32} />,
    title: "Transparent Service",
    desc: "Clear communication and reliable solutions throughout every process.",
    color: "warning",
  },
  {
    icon: <FaUsers size={32} />,
    title: "Dedicated Team",
    desc: "Experienced professionals focused on delivering measurable results.",
    color: "warning",
  },
  {
    icon: <FaCheckCircle size={32} />,
    title: "Trusted Solutions",
    desc: "Helping businesses confidently navigate government procedures.",
    color: "warning",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-5 bg-white overflow-hidden">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={5}>
            <div data-aos="fade-right">
              <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-3">
                WHY CHOOSE MESICH
              </span>

              <h2 className="fw-bold mb-4">
                Delivering Reliable     
                <span className="text-st ms-2">
                      Business &
                </span> Government Solutions
              </h2>

              <p className="text-secondary mb-4">
                We combine industry expertise,
                technology-driven processes and
                personalized support to help clients
                achieve success in tenders, GeM,
                transport services and tourism
                operations.
              </p>

              <p className="text-muted mb-4">
                Our commitment to quality,
                transparency and client satisfaction
                has made MESICH a trusted partner for
                businesses, contractors,
                entrepreneurs and organizations
                across India.
              </p>

              <Button
                tag={Link}
                href="/contact-us"
                color="primary"
                size="md"
                className="rounded-pill px-4 st-bg"
              >
                Get Consultation
                <FaArrowRight className="ms-2" />
              </Button>
            </div>
          </Col>
          <Col lg={7}>
            <Row className="g-4">
              {reasons.map((item, index) => (
                <Col md={6} key={index}>
                  <Card
                    className="border-0 shadow-sm rounded-4 h-100"
                    data-aos="zoom-in"
                    data-aos-delay={index * 100}
                  >
                    <CardBody className="p-4">
                      <div
                        className={`text-${item.color} mb-3`}
                      >
                        {item.icon}
                      </div>

                      <h5 className="fw-bold mb-3">
                        {item.title}
                      </h5>

                      <p className="text-muted mb-0">
                        {item.desc}
                      </p>
                    </CardBody>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default WhyChooseUs;