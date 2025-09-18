import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { renderToString } from "react-dom/server";
const HomePage = ({ departments, employees, onDeleteDepartment, onDeleteEmployee, onNavigate }) => {
  const departmentsWithEmployees = departments.map((dept) => ({
    ...dept,
    employees: employees.filter((emp) => emp.departmentId === dept.id)
  }));
  return /* @__PURE__ */ jsxs("div", { className: "container", children: [
    /* @__PURE__ */ jsx("h1", { className: "main-title", children: "Department and Employee Management" }),
    /* @__PURE__ */ jsxs("div", { className: "button-group", children: [
      /* @__PURE__ */ jsx("button", { onClick: () => onNavigate("add-department"), className: "btn btn-blue", children: "Add New Department" }),
      /* @__PURE__ */ jsx("button", { onClick: () => onNavigate("add-employee"), className: "btn btn-green", children: "Add New Employee" })
    ] }),
    departmentsWithEmployees.length === 0 ? /* @__PURE__ */ jsx("p", { className: "empty-message", children: "No departments added yet." }) : /* @__PURE__ */ jsx("div", { className: "card-list", children: departmentsWithEmployees.map((dept) => /* @__PURE__ */ jsxs("div", { className: "department-card card", children: [
      /* @__PURE__ */ jsxs("div", { className: "card-header", children: [
        /* @__PURE__ */ jsx("h2", { className: "card-title", children: dept.name }),
        /* @__PURE__ */ jsx("button", { onClick: () => onDeleteDepartment(dept.id), className: "btn btn-delete", children: "Delete" })
      ] }),
      dept.employees.length === 0 ? /* @__PURE__ */ jsx("p", { className: "empty-message", children: "No employees in this department." }) : /* @__PURE__ */ jsx("ul", { className: "employee-list", children: dept.employees.map((emp) => /* @__PURE__ */ jsxs("li", { className: "employee-item", children: [
        /* @__PURE__ */ jsxs("div", { className: "employee-details", children: [
          /* @__PURE__ */ jsxs("span", { className: "employee-detail", children: [
            /* @__PURE__ */ jsx("b", { children: "Name:" }),
            " ",
            emp.firstName,
            " ",
            emp.lastName
          ] }),
          /* @__PURE__ */ jsxs("span", { className: "employee-detail", children: [
            /* @__PURE__ */ jsx("b", { children: "ID:" }),
            " ",
            emp.employeeId
          ] }),
          /* @__PURE__ */ jsxs("span", { className: "employee-detail", children: [
            /* @__PURE__ */ jsx("b", { children: "Email:" }),
            " ",
            emp.email
          ] }),
          /* @__PURE__ */ jsxs("span", { className: "employee-detail", children: [
            /* @__PURE__ */ jsx("b", { children: "Mobile:" }),
            " ",
            emp.mobile
          ] })
        ] }),
        /* @__PURE__ */ jsx("button", { onClick: () => onDeleteEmployee(emp.id), className: "btn btn-delete", children: "Delete" })
      ] }, emp.id)) })
    ] }, dept.id)) })
  ] });
};
const AddDepartmentPage = ({ onAdd, onBack }) => /* @__PURE__ */ jsxs("div", { className: "container", children: [
  /* @__PURE__ */ jsx("h1", { className: "main-title", children: "Add New Department" }),
  /* @__PURE__ */ jsxs("form", { onSubmit: onAdd, className: "form-card card", children: [
    /* @__PURE__ */ jsxs("label", { className: "form-label", children: [
      /* @__PURE__ */ jsx("span", { className: "label-text", children: "Department Name:" }),
      /* @__PURE__ */ jsx("input", { type: "text", name: "name", required: true, className: "form-input" })
    ] }),
    /* @__PURE__ */ jsx("button", { type: "submit", className: "btn btn-blue", children: "Add Department" }),
    /* @__PURE__ */ jsx("button", { type: "button", onClick: onBack, className: "btn btn-back", children: "Back to Home" })
  ] })
] });
const AddEmployeePage = ({ departments, onAdd, onBack }) => /* @__PURE__ */ jsxs("div", { className: "container", children: [
  /* @__PURE__ */ jsx("h1", { className: "main-title", children: "Add New Employee" }),
  /* @__PURE__ */ jsxs("form", { onSubmit: onAdd, className: "form-card card", children: [
    /* @__PURE__ */ jsxs("label", { className: "form-label", children: [
      /* @__PURE__ */ jsx("span", { className: "label-text", children: "Employee ID:" }),
      /* @__PURE__ */ jsx("input", { type: "text", name: "employeeId", required: true, className: "form-input" })
    ] }),
    /* @__PURE__ */ jsxs("label", { className: "form-label", children: [
      /* @__PURE__ */ jsx("span", { className: "label-text", children: "First Name:" }),
      /* @__PURE__ */ jsx("input", { type: "text", name: "firstName", required: true, className: "form-input" })
    ] }),
    /* @__PURE__ */ jsxs("label", { className: "form-label", children: [
      /* @__PURE__ */ jsx("span", { className: "label-text", children: "Last Name:" }),
      /* @__PURE__ */ jsx("input", { type: "text", name: "lastName", required: true, className: "form-input" })
    ] }),
    /* @__PURE__ */ jsxs("label", { className: "form-label", children: [
      /* @__PURE__ */ jsx("span", { className: "label-text", children: "Email:" }),
      /* @__PURE__ */ jsx("input", { type: "email", name: "email", required: true, className: "form-input" })
    ] }),
    /* @__PURE__ */ jsxs("label", { className: "form-label", children: [
      /* @__PURE__ */ jsx("span", { className: "label-text", children: "Mobile:" }),
      /* @__PURE__ */ jsx("input", { type: "text", name: "mobile", required: true, className: "form-input" })
    ] }),
    /* @__PURE__ */ jsxs("label", { className: "form-label", children: [
      /* @__PURE__ */ jsx("span", { className: "label-text", children: "Department:" }),
      /* @__PURE__ */ jsx("select", { name: "departmentId", required: true, className: "form-input", children: departments.map((dept) => /* @__PURE__ */ jsx("option", { value: dept.id, children: dept.name }, dept.id)) })
    ] }),
    /* @__PURE__ */ jsx("button", { type: "submit", className: "btn btn-green", children: "Add Employee" }),
    /* @__PURE__ */ jsx("button", { type: "button", onClick: onBack, className: "btn btn-back", children: "Back to Home" })
  ] })
] });
const App = () => {
  const [departments, setDepartments] = useState([
    { id: "hr", name: "HR Department" },
    { id: "marketing", name: "Marketing Department" }
  ]);
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState("home");
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === "/add-department") setPage("add-department");
      else if (path === "/add-employee") setPage("add-employee");
      else setPage("home");
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);
  const handleAddDepartment = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const newDepartmentId = name.toLowerCase().replace(/\s/g, "-");
    setDepartments([...departments, { id: newDepartmentId, name }]);
    setPage("home");
  };
  const handleAddEmployee = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newEmployee = {
      id: employees.length + 1,
      employeeId: formData.get("employeeId"),
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      mobile: formData.get("mobile"),
      departmentId: formData.get("departmentId")
    };
    setEmployees([...employees, newEmployee]);
    setPage("home");
  };
  const handleDeleteDepartment = (id) => {
    setDepartments(departments.filter((dept) => dept.id !== id));
    setEmployees(employees.filter((emp) => emp.departmentId !== id));
  };
  const handleDeleteEmployee = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };
  const renderPage = () => {
    switch (page) {
      case "add-department":
        return /* @__PURE__ */ jsx(AddDepartmentPage, { onAdd: handleAddDepartment, onBack: () => setPage("home") });
      case "add-employee":
        return /* @__PURE__ */ jsx(AddEmployeePage, { departments, onAdd: handleAddEmployee, onBack: () => setPage("home") });
      default:
        return /* @__PURE__ */ jsx(HomePage, { departments, employees, onDeleteDepartment: handleDeleteDepartment, onDeleteEmployee: handleDeleteEmployee, onNavigate: setPage });
    }
  };
  return /* @__PURE__ */ jsx("div", { className: "main-container", children: renderPage() });
};
function render() {
  return renderToString(/* @__PURE__ */ jsx(App, {}));
}
export {
  render
};
