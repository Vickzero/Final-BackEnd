document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("employee-form");
  const employeesContainer = document.getElementById("employees-container");
  const templateSource = document.getElementById("employees-template").innerHTML;
  const template = Handlebars.compile(templateSource);

  // 👉 Cargar empleados al inicio
  async function loadEmployees() {
    try {
      const res = await fetch("http://localhost:3000/api/employees");
      const data = await res.json();
      employeesContainer.innerHTML = template({ employees: data });
    } catch (err) {
      console.error("Error cargando empleados:", err);
    }
  }

  // 👉 Crear o Editar empleado
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const employee = Object.fromEntries(formData.entries());

    try {
      let res;
      if (form.dataset.editing) {
        // UPDATE
        res = await fetch(`http://localhost:3000/api/employees/${form.dataset.editing}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(employee),
        });
      } else {
        // CREATE
        res = await fetch("http://localhost:3000/api/employees", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(employee),
        });
      }

      if (res.ok) {
        form.reset();
        delete form.dataset.editing;
        form.querySelector("button[type=submit]").textContent = "➕ Agregar";
        loadEmployees();
      } else {
        console.error("Error guardando empleado");
      }
    } catch (err) {
      console.error("Error:", err);
    }
  });

  // 👉 Eliminar empleado
  window.deleteEmployee = async (emp_no) => {
    try {
      const res = await fetch(`http://localhost:3000/api/employees/${emp_no}`, {
        method: "DELETE",
      });

      if (res.status === 204) {
        loadEmployees();
      } else if (res.status === 404) {
        alert("Empleado no encontrado");
      } else {
        console.error("Error eliminando empleado");
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  window.editEmployee = async (emp_no) => {
  try {
    const res = await fetch(`http://localhost:3000/api/employees/${emp_no}`);
    const employee = await res.json();
    console.log("Empleado cargado:", employee);

    if (employee.message) {
      alert(employee.message);
      return;
    }

    form.first_name.value = employee.first_name || "";
    form.last_name.value = employee.last_name || "";
    form.birth_date.value = employee.birth_date 
      ? employee.birth_date.split("T")[0] 
      : "";
    form.hire_date.value = employee.hire_date 
      ? employee.hire_date.split("T")[0] 
      : "";
    form.gender.value = employee.gender || "";

    form.dataset.editing = emp_no;
    form.querySelector("button[type=submit]").textContent = "💾 Actualizar";
  } catch (err) {
    console.error("Error cargando empleado:", err);
  }
};

  // Cargar empleados al inicio
  loadEmployees();
});
