const API = "http://localhost:3000/students";

export const getStudents = () => fetch(API).then(res => res.json());

export const addStudent = (data) =>
  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

export const deleteStudent = (id) =>
  fetch(`${API}/${id}`, { method: "DELETE" });
