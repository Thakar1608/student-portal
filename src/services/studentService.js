const API = "http://localhost:3000/students";

const defaultStudents = [
  { id: 1, name: "Rahul Sharma", rollNo: "101", class: "BCA Semester 2", email: "rahul@gmail.com" },
  { id: 2, name: "Ananya Verma", rollNo: "102", class: "BCA Semester 2", email: "ananya@gmail.com" }
];

const getLocal = () => JSON.parse(localStorage.getItem("students")) || defaultStudents;
const setLocal = (data) => localStorage.setItem("students", JSON.stringify(data));

export const getStudents = async () => {
  try {
    const res = await fetch(API);
    if (!res.ok) throw new Error("Server down");
    const data = await res.json();
    setLocal(data); 
    return data;
  } catch {
    return getLocal(); 
  }
};

export const addStudent = async (data) => {
  const newStudent = { ...data, id: Date.now().toString() };
  
  const localData = getLocal();
  setLocal([...localData, newStudent]);

  try {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  } catch (err) {
    console.warn("Backend offline, added to localStorage seamlessly.");
  }
};

export const deleteStudent = async (id) => {
  const localData = getLocal();
  setLocal(localData.filter(s => s.id !== id));

  try {
    await fetch(`${API}/${id}`, { method: "DELETE" });
  } catch {
    console.warn("Backend offline, deleted from localStorage seamlessly.");
  }
};