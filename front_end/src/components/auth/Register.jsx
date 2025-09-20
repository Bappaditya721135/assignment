import React, { useState } from "react"
import { Formik, Form } from "formik"
import { Button, Container, Card, Alert } from "react-bootstrap"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import FormInput from "../form/inputs/FormInput"
import { registerSchema } from "../../validations/registerSchema"
import { callApi } from "../../utils/callApi"
import { useAuth } from "../../context/AuthContext"

const initialValues = { name: "", email: "", password: "" }

function RegisterForm() {
  const navigate = useNavigate()
  const { handleLogin } = useAuth()
  const [apiError, setApiError] = useState("")

  const handleSubmit = async (values, { setSubmitting }) => {
    setApiError("")
    try {
      const res = await callApi({
        api: "/register",
        method: "POST",
        data: values
      })

      if (res.statusText === "OK") {
        toast.success("Registration successful!")
        handleLogin(res.data) /
        navigate("/dashboard")
      } else {
        setApiError(res.error?.message || "Something went wrong")
      }
    } catch (error) {
      if (error.response && error.response.data?.message) {
        setApiError(error.response.data.message)
      } else {
        setApiError("Something went wrong. Please try again.")
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card className="p-4 shadow-sm" style={{ maxWidth: "400px", width: "100%" }}>
        <h2 className="mb-4 text-center">Register</h2>
        {apiError && <Alert variant="danger">{apiError}</Alert>}
        <Formik
          initialValues={initialValues}
          validationSchema={registerSchema}
          onSubmit={handleSubmit}
        >
          {({ isValid, dirty, isSubmitting }) => (
            <Form>
              <FormInput label="Name" name="name" />
              <FormInput label="Email" name="email" type="email" />
              <FormInput label="Password" name="password" type="password" />
              <Button
                type="submit"
                variant="primary"
                className="w-100 mt-3"
                style={{ borderRadius: "0.5rem", padding: "0.6rem" }}
                disabled={!(isValid && dirty) || isSubmitting}
              >
                {isSubmitting ? "Registering..." : "Register"}
              </Button>
            </Form>
          )}
        </Formik>
      </Card>
    </Container>
  )
}

export default RegisterForm
