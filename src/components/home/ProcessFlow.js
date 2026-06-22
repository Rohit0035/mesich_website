"use client";

import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Badge,
} from "reactstrap";

import {
    FaComments,
    FaClipboardCheck,
    FaFileAlt,
    FaCogs,
    FaCheckCircle,
} from "react-icons/fa";

const processSteps = [
    {
        step: "01",
        icon: <FaComments size={18} />,
        title: "Consultation",
        desc: "Requirement discussion",
        color: "primary",
    },
    {
        step: "02",
        icon: <FaClipboardCheck size={18} />,
        title: "Verification",
        desc: "Document review",
        color: "success",
    },
    {
        step: "03",
        icon: <FaFileAlt size={18} />,
        title: "Submission",
        desc: "Application filing",
        color: "warning",
    },
    {
        step: "04",
        icon: <FaCogs size={18} />,
        title: "Processing",
        desc: "Follow-up support",
        color: "info",
    },
    {
        step: "05",
        icon: <FaCheckCircle size={18} />,
        title: "Completion",
        desc: "Successful delivery",
        color: "primary",
    },
];


const ProcessFlow = () => {
    return (
        <section
            className=""
            style={{
                background:
                    "linear-gradient(180deg,#f8fbff 0%,#ffffff 100%)",
            }}
        >
            <Container>
                <Row className="align-items-center">
                    <Col lg={5}>
                        <div
                            className="sticky-top"
                            style={{ top: "120px" }}
                            data-aos="fade-right"
                        >
                            <Badge
                                color=""
                                className="bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-3"
                            >
                                OUR WORK PROCESS
                            </Badge>

                            <h2 className="fw-bold mb-4">
                                Simple, Transparent &
                                <span className="text-st me-2">
                                    {" "}Result-Oriented
                                </span>
                                Process
                            </h2>

                            <p className="text-secondary">
                                At MESICH Projects & Solutions
                                Pvt. Ltd., we follow a structured
                                process to ensure every client
                                receives professional assistance,
                                timely execution and successful
                                outcomes.
                            </p>

                            <p className="text-muted">
                                Whether it's E-Tender Solutions,
                                GeM Registration, Hospitality &
                                Tourism Services or Parivahan
                                Assistance, our workflow is
                                designed to maximize efficiency
                                while minimizing complexity.
                            </p>
                        </div>
                    </Col>
                    <Col lg={7}>
                        <Row className="g-3">


                            {processSteps.map((item, index) => (
                                <Col md={6} key={index}>
                                    <Card
                                        className="border-0 shadow-sm rounded-4 h-100"
                                        data-aos="fade-up"
                                    >
                                        <CardBody className="p-3">

                                            <div className="d-flex align-items-center">

                                                <div
                                                    className={`bg-${item.color} bg-opacity-10 rounded-3 d-flex align-items-center justify-content-center me-3`}
                                                    style={{
                                                        width: "48px",
                                                        height: "48px",
                                                        minWidth: "48px",
                                                    }}
                                                >
                                                    <span
                                                        className={`text-${item.color}`}
                                                    >
                                                        {item.icon}
                                                    </span>
                                                </div>

                                                <div className="flex-grow-1">
                                                    <small
                                                        className={`text-${item.color} fw-bold d-block`}
                                                    >
                                                        STEP {item.step}
                                                    </small>

                                                    <h6 className="fw-bold mb-1">
                                                        {item.title}
                                                    </h6>

                                                    <small className="text-muted">
                                                        {item.desc}
                                                    </small>
                                                </div>

                                            </div>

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

export default ProcessFlow;