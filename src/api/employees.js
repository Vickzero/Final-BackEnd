// src/api/employees.js
const API_URL = "http://localhost:3000"; // tu backend

export async function getEmployees() {
    const res = await fetch(`${API_URL}/employees`);
    return res.json();
}

export async function getEmployee(emp_no) {
    const res = await fetch(`${API_URL}/employees/${emp_no}`);
    if (!res.ok) throw new Error("Empleado no encontrado");
    return res.json();
}

export async function createEmployee(employee) {
    const res = await fetch(`${API_URL}/employees`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employee),
    });
    return res.json();
}

export async function deleteEmployee(emp_no) {
    const res = await fetch(`${API_URL}/employees/${emp_no}`, {
        method: "DELETE",
    });
    if (!res.ok) throw new Error("Error al eliminar");
}

export async function updateEmployee(id, employee) {
    const res = await fetch(`${API_URL}/employees/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employee),
    });
    return res.json();
}
