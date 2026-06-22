"use client";

import { Container, Row, Col, Card, CardBody } from "reactstrap";
import {
  FaBuilding,
  FaShieldAlt,
  FaHandshake,
  FaAward,
  FaCheckCircle,
  FaGlobe,
} from "react-icons/fa";

const trustPoints = [
  {
    icon: <FaBuilding size={32} />,
    title: "Government Platforms",
  },
  {
    icon: <FaShieldAlt size={32} />,
    title: "Compliance Expertise",
  },
  {
    icon: <FaHandshake size={32} />,
    title: "Trusted Partnerships",
  },
  {
    icon: <FaAward size={32} />,
    title: "Industry Experience",
  },
  {
    icon: <FaCheckCircle size={32} />,
    title: "Proven Success",
  },
  {
    icon: <FaGlobe size={32} />,
    title: "PAN India Reach",
  },
];

const TrustedPartners = () => {
  return (
    <section className="bg-light">
      <Container>

        <Row className="justify-content-center text-center mb-5">
          <Col lg={8}>
            <span className="badge bg-primary-subtle text-primary px-4 py-2 rounded-pill mb-3">
              TRUST • COMPLIANCE • GROWTH
            </span>

            <h2 className="fw-bold mb-3">
              Empowering Businesses Across India
            </h2>

            <p className="">
              MESICH Projects & Solutions Pvt. Ltd. supports
              businesses, entrepreneurs, contractors and organizations
              with reliable guidance, compliance expertise and seamless
              access to government-enabled digital ecosystems.
            </p>
          </Col>
        </Row>

        <Row className="g-4 mb-5">

          <Col md={3} sm={6} xs={6}>
            <Card className="border-0 shadow-sm rounded-4 h-100">
              <CardBody className="text-center py-4">
                <h2 className="fw-bold text-primary mb-2">500+</h2>
                <p className="text-muted mb-0">Satisfied Clients</p>
              </CardBody>
            </Card>
          </Col>

          <Col md={3} sm={6}  xs={6}>
            <Card className="border-0 shadow-sm rounded-4 h-100">
              <CardBody className="text-center py-4">
                <h2 className="fw-bold text-success mb-2">1000+</h2>
                <p className="text-muted mb-0">Projects Processed</p>
              </CardBody>
            </Card>
          </Col>

          <Col md={3} sm={6}  xs={6}>
            <Card className="border-0 shadow-sm rounded-4 h-100">
              <CardBody className="text-center py-4">
                <h2 className="fw-bold text-warning mb-2">98%</h2>
                <p className="text-muted mb-0">Success Rate</p>
              </CardBody>
            </Card>
          </Col>

          <Col md={3} sm={6}  xs={6}>
            <Card className="border-0 shadow-sm rounded-4 h-100">
              <CardBody className="text-center py-4">
                <h2 className="fw-bold text-info mb-2">PAN India</h2>
                <p className="text-muted mb-0">Operational Reach</p>
              </CardBody>
            </Card>
          </Col>

        </Row>
        <Row className="g-4 mb-0">
          {trustPoints.map((item, index) => (
            <Col lg={2} md={4} sm={6} xs="6" key={index}>
              <Card className="border-0 shadow-sm rounded-4 h-100">
                <CardBody className="text-center py-4">
                  <div className="text-st mb-3">
                    {item.icon}
                  </div>

                  <h6 className="fw-semibold mb-0">
                    {item.title}
                  </h6>
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default TrustedPartners;