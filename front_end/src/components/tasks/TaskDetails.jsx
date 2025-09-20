import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, Spinner, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { callApi } from "../../utils/callApi";

const priorityColors = { High: "#f8d7da", Medium: "#fff3cd", Low: "#d1e7dd" };

const TaskDetails = () => {
  const { task_id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTask = async () => {
      setLoading(true);
      try {
        const res = await callApi({ api: `/get-task/${task_id}`, method: "GET" });
        console.log("res", res);
        if (res.statusText == "OK") {
          setTask(res.data.data);
        } 
      } catch (err) {
        toast.error("Failed to fetch task details");
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [task_id, navigate]);

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" />
      </div>
    );

  return (
    <Container className="mt-4" style={{ maxWidth: "600px" }}>
      <Button variant="secondary" className="mb-3" onClick={() => navigate(-1)}>
        Back
      </Button>
      <Card style={{ backgroundColor: priorityColors[task.priority] || "white" }}>
        <Card.Body>
          <Card.Title>{task.title}</Card.Title>
          <Card.Text>{task.description}</Card.Text>
          <p>
            <strong>Status:</strong> {task.status}
          </p>
          <p>
            <strong>Priority:</strong> {task.priority}
          </p>
          <p>
            <strong>Due Date:</strong> {new Date(task.due_date).toLocaleDateString()}
          </p>
          <p>
            <strong>Assignees:</strong> {task.assignees?.join(", ") || "None"}
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default TaskDetails;
