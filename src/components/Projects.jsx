import { Container, Row, Col, Card, Button } from "react-bootstrap";

function Projects() {
  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">My Recent Work</h2>

      <Row>
        <Col md={4}>
          <Card>
            <Card.Img variant="top" src="https://picsum.photos/300/200" />
            <Card.Body>
              <Card.Title>E-Commerce Platform</Card.Title>
              <Card.Text>
                A full-featured store with payment integration.
              </Card.Text>
              <Button variant="link">View Project Details →</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Img variant="top" src="https://picsum.photos/301/200" />
            <Card.Body>
              <Card.Title>Task Management Tool</Card.Title>
              <Card.Text>
                Productivity app with drag-drop tasks.
              </Card.Text>
              <Button variant="link">View Project Details →</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Img variant="top" src="https://picsum.photos/302/200" />
            <Card.Body>
              <Card.Title>Weather Dashboard</Card.Title>
              <Card.Text>
                Visualizing weather data with charts.
              </Card.Text>
              <Button variant="link">View Project Details →</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Projects;