import React from "react"
import { Container, Row, Col, Card } from "react-bootstrap"

const Dashboard = () => {
  // Sample data, you can replace with API data
  const stats = [
    { title: "Total Projects", value: 12, bg: "primary" },
    { title: "Total Tasks", value: 48, bg: "info" },
    { title: "Todo Tasks", value: 15, bg: "warning" },
    { title: "In Progress Tasks", value: 20, bg: "secondary" },
    { title: "Completed Tasks", value: 13, bg: "success" },
  ]

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Dashboard</h2>
      <Row className="g-3">
        {stats.map((stat, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={3}>
            <Card
              className={`text-white bg-${stat.bg} shadow-sm`}
              style={{ minHeight: "120px", borderRadius: "0.8rem" }}
            >
              <Card.Body className="d-flex flex-column justify-content-center align-items-center">
                <Card.Title className="fs-5">{stat.title}</Card.Title>
                <Card.Text className="fs-3 fw-bold">{stat.value}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default Dashboard
