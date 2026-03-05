"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import './style.css';
import { Container, Nav, Navbar, Button, Row, Col } from "react-bootstrap";
import Image from "next/image";

const TopMenu = () => (
  <Navbar bg="light" expand="lg">
    <Container fluid>
      <Navbar.Brand href="#">
        <Image src="/genkisushilogo.png" alt="Genki Sushi Logo" width={175} height={50} />
      </Navbar.Brand>
      <Nav className="justify-content-end align-items-center ms-auto">
        <Nav.Link href="#">Menu</Nav.Link>
        <Nav.Link href="#">Locations</Nav.Link>
        <Nav.Link href="#">Careers</Nav.Link>
        <Nav.Link href="#">Contact Us</Nav.Link>
        <Button variant="danger" href="#" className="ms-2 fw-bold btn-order-now">Order Now</Button>
      </Nav>
    </Container>
  </Navbar>
);

const CenterText = () => (
  <Container fluid id="centerText" className="d-flex align-items-center justify-content-center flex-grow-1">
    <Row className="justify-content-center">
      <Col className="text-center">
        <h1 className="hero-title">Better sushi today</h1>
          <Button href="#" className="btn-order-online">Order Online</Button>
      </Col>
    </Row>
  </Container>
);

const FooterMenu = () => (
  <footer>
    <Container fluid>
      <Row>
        <Col>
          <p>Japan&apos;s favorite sushi spot serves up the freshest sushi and more with locations across the islands.</p>
        </Col>
      </Row>
      <Button href="#" className="btn-order-online-dark">Order Online</Button>
    </Container>
  </footer>
);

export default function Home() {
  return (
    <main className="d-flex flex-column min-vh-100">
      <TopMenu />
      <CenterText />
      <FooterMenu />
    </main>
  );
}