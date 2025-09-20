import React, { useEffect, useState } from "react"
import { Modal, Button, Form, Spinner } from "react-bootstrap"
import { Formik, Field, ErrorMessage, Form as FormikForm } from "formik"
import * as Yup from "yup"
import { useModal } from "../../context/ModalContext"
import { callApi } from "../../utils/callApi"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

const initialValues = {
  project_id: "",
  title: "",
  description: "",
  priority: "Medium",
  due_date: ""
}

const validationSchema = Yup.object({
  project_id: Yup.string().required("Please select a project"),
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  priority: Yup.string().required("Priority is required"),
  due_date: Yup.date().required("Due date is required")
})

function CreateTaskModal() {
  const navigate = useNavigate();
  const { isCreateTaskOpen, closeCreateTask } = useModal()
  const [projects, setProjects] = useState([])
  const [loadingProjects, setLoadingProjects] = useState(true)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await callApi({ api: "/project-list", method: "GET" })
        if (res.data?.project_list) {
          setProjects(res.data.project_list)
        }
      } catch (error) {
        toast.error("Failed to fetch projects")
      } finally {
        setLoadingProjects(false)
      }
    }

      fetchProjects()

  }, [])

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const res = await callApi({
        api: "/create-task",
        method: "POST",
        data: values
      })

      if(res.statusText == "OK") {
      toast.success("Task created successfully!")
      resetForm()
      closeCreateTask()
      navigate(`/task/${res?.data?.data?._id}`)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal show={isCreateTaskOpen} onHide={closeCreateTask} centered>
      <Modal.Header closeButton>
        <Modal.Title>Create Task</Modal.Title>
      </Modal.Header>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <FormikForm>
            <Modal.Body>
              {/* Project Dropdown */}
              <Form.Group className="mb-3">
                <Form.Label>Project</Form.Label>
                {loadingProjects ? (
                  <div>
                    <Spinner animation="border" size="sm" /> Loading projects...
                  </div>
                ) : (
                  <Field as="select" name="project_id" className="form-select">
                    <option value="">Select a project</option>
                    {projects.map((project) => (
                      <option key={project._id} value={project._id}>
                        {project.title}
                      </option>
                    ))}
                  </Field>
                )}
                <ErrorMessage
                  name="project_id"
                  component="div"
                  className="text-danger mt-1"
                />
              </Form.Group>

              {/* Task Title */}
              <Form.Group className="mb-3">
                <Form.Label>Title</Form.Label>
                <Field name="title" className="form-control" />
                <ErrorMessage
                  name="title"
                  component="div"
                  className="text-danger mt-1"
                />
              </Form.Group>

              {/* Description */}
              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Field
                  as="textarea"
                  name="description"
                  className="form-control"
                  rows={3}
                />
                <ErrorMessage
                  name="description"
                  component="div"
                  className="text-danger mt-1"
                />
              </Form.Group>

              {/* Priority */}
              <Form.Group className="mb-3">
                <Form.Label>Priority</Form.Label>
                <Field as="select" name="priority" className="form-select">
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </Field>
                <ErrorMessage
                  name="priority"
                  component="div"
                  className="text-danger mt-1"
                />
              </Form.Group>

              {/* Due Date */}
              <Form.Group className="mb-3">
                <Form.Label>Due Date</Form.Label>
                <Field name="due_date" type="date" className="form-control" />
                <ErrorMessage
                  name="due_date"
                  component="div"
                  className="text-danger mt-1"
                />
              </Form.Group>
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={closeCreateTask}>
                Close
              </Button>
              <Button type="submit" variant="primary" disabled={isSubmitting}>
                {isSubmitting ? "Creating..." : "Create Task"}
              </Button>
            </Modal.Footer>
          </FormikForm>
        )}
      </Formik>
    </Modal>
  )
}

export default CreateTaskModal
