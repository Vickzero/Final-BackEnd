

// Base de la API
const apiBase = `${window.location.origin}/api/employees`;

const state = {
  page: 1,
  pageSize: 10,
  q: ""
};

// Helpers DOM
const $  = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));


async function list() {
    const url = new URL(apiBase);
    url.searchParams.set("page", state.page);
    url.searchParams.set("pageSize", state.pageSize);
    if (state.q) url.searchParams.set("q", state.q);

    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("No se pudo listar");
        const json = await res.json();
        renderTable(json.data || []);
        renderPager(json.pagination || { page: 1, pageSize: 10, total: 0, totalPages: 1 });
    } catch (err) {
        alert(err.message || "Error de red");
    }
}

function renderTable(rows) {
    const tbody = $("#tbl tbody");
    tbody.innerHTML = "";

    for (const r of rows) {
        const tr = document.createElement("tr");
        tr.innerHTML = `
        <td>${r.emp_no}</td>
        <td>${escapeHtml(r.first_name)}</td>
        <td>${escapeHtml(r.last_name)}</td>
        <td>${r.gender}</td>
        <td>${r.birth_date}</td>
        <td>${r.hire_date}</td>
        <td class="actions">
        <button class="edit" data-id="${r.emp_no}">Editar</button>
        <button class="danger delete" data-id="${r.emp_no}">Borrar</button>
        </td>
    `;
        tbody.appendChild(tr);
    }

    // Wire events
    $$("#tbl .edit").forEach((b) => b.addEventListener("click", onEdit));
    $$("#tbl .delete").forEach((b) => b.addEventListener("click", onDelete));
}