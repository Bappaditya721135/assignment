import React from "react"
import { Field, ErrorMessage, useFormikContext } from "formik"
import { Form, FloatingLabel } from "react-bootstrap"

function FormInput({ label, name, type = "text" }) {
  const { errors, touched } = useFormikContext()

  const hasError = errors[name] && touched[name]

  return (
    <Form.Group className="mb-3">
      <FloatingLabel label={label}>
        <Field
          name={name}
          type={type}
          className={`form-control ${hasError ? "is-invalid" : ""}`}
          style={{ borderRadius: "0.5rem" }}
        />
      </FloatingLabel>
      <ErrorMessage
        name={name}
        component="div"
        className="text-danger mt-1"
      />
    </Form.Group>
  )
}

export default FormInput
