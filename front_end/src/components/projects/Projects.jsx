import React, { useEffect, useState } from "react"
import { Button, Container, Card, Row, Col, Spinner } from "react-bootstrap"
import { callApi } from "../../utils/callApi"
import { toast } from "react-toastify"
import CreateProjectModal from "../modal/createProjectModal"

const Projects = () => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)

  const fetchProjects = async () => {
    setLoading(true)
    try {
      const res = await callApi({ api: "/project-list", method: "GET" })
      console.log("res", res)
      if (res.data?.project_list) {
        setProjects(res.data.project_list);
      } 
    } catch (error) {
      toast.error("Failed to fetch projects")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
      fetchProjects()
  }, [])

  const handleProjectAdded = () => {
    fetchProjects()
    setShowModal(false)
  }

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Projects</h2>
        <Button onClick={() => setShowModal(true)}>Create Project</Button>
      </div>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      ) : projects.length === 0 ? (
        <p>No project created yet.</p>
      ) : (
        <Row>
          {projects.map((project) => (
            <Col key={project._id} sm={12} md={6} lg={4} className="mb-3">
              <Card>
                <Card.Body>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      <CreateProjectModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        onProjectAdded={handleProjectAdded}
      />
    </Container>
  )
}

export default Projects
