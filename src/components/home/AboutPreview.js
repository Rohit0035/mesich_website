"use client";

import Image from "next/image";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
} from "reactstrap";

import {
    FaCheckCircle,
    FaUsers,
    FaFileContract,
    FaAward,
    FaArrowRight,
} from "react-icons/fa";

import Aboutimg from "../../assets/images/about6.png"

const AboutPreview = () => {
    return (
        <section className="py-5 bg-white overflow-hidden">
            <Container>
                <Row className="align-items-center g-5">
                    <Col lg={6}>
                        <div
                            className="position-relative"
                            data-aos="zoom-in"
                        >
                            <Image
                                src={Aboutimg}
                                alt="MESICH Projects & Solutions"
                                width={700}
                                height={650}
                                className="img-fluid rounded-4 shadow"
                            />
                            <Card
                                className="border-0 shadow position-absolute"
                                style={{
                                    top: "30px",
                                    right: "-10px",
                                    maxWidth: "220px",
                                }}
                            >
                                <CardBody>
                                    <div className="d-flex align-items-center">
                                        <FaUsers
                                            size={35}
                                            className="text-st me-3"
                                        />
                                        <div>
                                            <h4 className="fw-bold mb-0">
                                                500+
                                            </h4>
                                            <small className="text-muted">
                                                Happy Clients
                                            </small>
                                        </div>
                                    </div>
                                </CardBody>
                            </Card>

                            <Card
                                className="border-0 shadow position-absolute"
                                style={{
                                    bottom: "20px",
                                    left: "-10px",
                                    maxWidth: "240px",
                                }}
                            >
                                <CardBody>
                                    <div className="d-flex align-items-center">
                                        <FaAward
                                            size={35}
                                            className="text-warning me-3"
                                        />
                                        <div>
                                            <h5 className="fw-bold mb-0">
                                                98% Success
                                            </h5>
                                            <small className="text-muted">
                                                Project Completion Rate
                                            </small>
                                        </div>
                                    </div>
                                </CardBody>
                            </Card>
                        </div>
                    </Col>

                    <Col lg={6}>
                        <div data-aos="zoom-in">
                            <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-3">
                                ABOUT MESICH
                            </span>

                            <h2 className="fw-bold mb-4">
                                Trusted Partner for
                                <span className="text-st mx-1">
                                       Business Solutions
                                </span>
                            </h2>

                            <p className="">
                                MESICH Projects & Solutions Pvt.
                                Ltd. is committed to helping
                                businesses, entrepreneurs,
                                contractors, transport operators,
                                and organizations successfully
                                navigate government procedures,
                                procurement systems, and business
                                compliance requirements.
                            </p>

                            <p className="">
                                With expertise in E-Tender
                                Solutions, GeM Registration &
                                Support, Hospitality & Tourism,
                                and Parivahan Services, we provide
                                reliable end-to-end assistance
                                that simplifies complex processes
                                and enables clients to focus on
                                growth and opportunities.
                            </p>

                            <Card className="border-0 bg-light shadow-sm mb-4">
                                <CardBody>
                                    <div className="d-flex">
                                        <FaFileContract
                                            size={45}
                                            className="text-warning me-3"
                                        />

                                        <div>
                                            <h5 className="fw-bold">
                                                Our Mission
                                            </h5>

                                            <p className="mb-0 text-muted">
                                                To simplify government
                                                procedures and business
                                                services through reliable,
                                                transparent, and
                                                client-focused solutions
                                                that create long-term
                                                value.
                                            </p>
                                        </div>
                                    </div>
                                </CardBody>
                            </Card>

                            <Button
                                color="primary"
                                size="md"
                                className="rounded-pill px-4 st-bg"
                            >
                                Learn More About Us
                                <FaArrowRight className="ms-2" />
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default AboutPreview;