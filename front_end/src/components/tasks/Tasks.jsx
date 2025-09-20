import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner, Form } from "react-bootstrap";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { callApi } from "../../utils/callApi";

const columnsMap = { todo: "To Do", inProgress: "In Progress", completed: "Completed" };
const statusMap = { todo: 0, inProgress: 1, completed: 2 };
const priorityColors = { High: "#f8d7da", Medium: "#fff3cd", Low: "#d1e7dd" };

// Map API status to column key
const statusToColumn = {
  todo: "todo",
  "in progress": "inProgress",
  done: "completed",
};

const TaskCard = ({ task, columnKey, changeStatus }) => {
  return (
    <Card
      className="mb-3 shadow-sm position-relative"
      style={{ backgroundColor: priorityColors[task.priority] || "white" }}
    >
      <Card.Body>
        <Card.Title>
          <Link to={`/task/${task._id}`} style={{ textDecoration: "none", color: "inherit" }}>
            {task.title}
          </Link>
        </Card.Title>
        <Card.Text>{task.description}</Card.Text>
        <small>Due: {new Date(task.due_date).toLocaleDateString()}</small>
        <Form.Select
          className="mt-2"
          value={columnKey}
          onChange={(e) => changeStatus(task, e.target.value)}
        >
          {Object.keys(columnsMap).map((key) => (
            <option key={key} value={key}>
              {columnsMap[key]}
            </option>
          ))}
        </Form.Select>
      </Card.Body>
    </Card>
  );
};

const Tasks = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState({ todo: [], inProgress: [], completed: [] });
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");

  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await callApi({ api: "/project-list", method: "GET" });
        if (res.data?.project_list) setProjects(res.data.project_list);
      } catch {
        toast.error("Failed to fetch projects");
      }
    };
    fetchProjects();
  }, []);

  // Fetch tasks
  useEffect(() => {

    const fetchTasks = async () => {
      setLoading(true);
      try {
        const res = await callApi({ api: `/get-all-task?project_id=${selectedProject}`, method: "GET" });
        if (res.data?.tasks) {
          const grouped = { todo: [], inProgress: [], completed: [] };
          res.data.tasks.forEach((t) => {
            const key = statusToColumn[t.status.toLowerCase()] || "todo";
            grouped[key].push(t);
          });
          setTasks(grouped);
        }
      } catch {
        toast.error("Failed to fetch tasks");
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [selectedProject]);

  const changeStatus = async (task, newColumn) => {
    const fromColumn = statusToColumn[task.status.toLowerCase()] || "todo";
    if (fromColumn === newColumn) return;

    // Remove from old column, add to new column
    const updatedTasks = { ...tasks };
    updatedTasks[fromColumn] = updatedTasks[fromColumn].filter((t) => t._id !== task._id);
    updatedTasks[newColumn] = [task, ...updatedTasks[newColumn]];
    setTasks(updatedTasks);

    try {
      await callApi({
        api: `/update-task-status/${task._id}`,
        method: "POST",
        data: { status: statusMap[newColumn] },
      });
      toast.success("Task status updated!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update task status");
      // revert on error
      setTasks(tasks);
    }
  };

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" />
      </div>
    );

  return (
    <Container fluid className="mt-4">
      <Form.Group className="mb-3" style={{ maxWidth: "300px" }}>
        <Form.Label>Select Project</Form.Label>
        <Form.Select value={selectedProject} onChange={(e) => setSelectedProject(e.target.value)}>
          <option value="">-- Select a project --</option>
          {projects.map((p) => (
            <option key={p._id} value={p._id}>
              {p.title}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Row className="gap-3">
        {Object.keys(columnsMap).map((colKey) => (
          <Col key={colKey} style={{ minWidth: "300px" }}>
            <h5 className="text-center mb-3">{columnsMap[colKey]}</h5>
            <div style={{ minHeight: "500px", background: "#f1f3f5", padding: "12px", borderRadius: "10px" }}>
              {tasks[colKey].length === 0 && <div className="text-center text-muted py-3">No tasks</div>}
              {tasks[colKey].map((task, index) => (
                <TaskCard key={task._id} task={task} columnKey={colKey} changeStatus={changeStatus} />
              ))}
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Tasks;
