
import { Container, Button } from "react-bootstrap";

function Hero() {
  return (
    <Container className="text-center py-5">
      <h1>Creative Developer <br /> Building Scalable Apps</h1>
      <p>
        Specializing in modern JavaScript frameworks like React and Vite
        to create seamless user experiences.
      </p>

      <Button variant="primary" className="me-3">View Projects</Button>
      <Button variant="outline-dark">Contact Me</Button>
    </Container>
  );
}

export default Hero;