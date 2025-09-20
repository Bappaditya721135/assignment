import axios from "axios"

const apiUrl = import.meta.env.API_URL;

export const callApi = async ({ api, method = "GET", data = null }) => {

  try {
    const storedToken = localStorage.getItem("authToken")
    const token = storedToken ? JSON.parse(storedToken) : "";

    const config = {
      url: `${import.meta.env.VITE_API_URL}${api}`,
      method,
      headers: {},
    }

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`
    }

    if (data && (method.toUpperCase() === "POST")) {
      config.data = data
    }

    const response = await axios(config)
    return response;
  } catch (error) {
    console.error("API Error:", error.response || error.message)
    throw error
  }
}
