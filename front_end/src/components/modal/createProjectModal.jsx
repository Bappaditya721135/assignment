import React from "react"
import { Modal, Button, Form } from "react-bootstrap"
import { Formik, Field, ErrorMessage, Form as FormikForm } from "formik"
import * as Yup from "yup"
import { callApi } from "../../utils/callApi"
import { toast } from "react-toastify"

const initialValues = {
  title: "",
  description: ""
}

const validationSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required")
})

function CreateProjectModal({ show, handleClose, onProjectAdded }) {
  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      await callApi({ api: "/create-project", method: "POST", data: values })
      toast.success("Project created successfully!")
      resetForm()
      onProjectAdded()
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Create Project</Modal.Title>
      </Modal.Header>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <FormikForm>
            <Modal.Body>
              <Form.Group className="mb-3">
                <Form.Label>Title</Form.Label>
                <Field name="title" className="form-control" />
                <ErrorMessage
                  name="title"
                  component="div"
                  className="text-danger mt-1"
                />
              </Form.Group>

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
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
              <Button type="submit" variant="primary" disabled={isSubmitting}>
                {isSubmitting ? "Creating..." : "Create Project"}
              </Button>
            </Modal.Footer>
          </FormikForm>
        )}
      </Formik>
    </Modal>
  )
}

export default CreateProjectModal
