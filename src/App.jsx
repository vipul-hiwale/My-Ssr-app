import React, { useState, useEffect } from "react";
import HomePage from "./components/Homepage.jsx";
import AddDepartmentPage from "./components/AddDepartmentPage.jsx";
import AddEmployeePage from "./components/AddEmployeePage.jsx";
import "./index.css";

const App = () => {
  const [departments, setDepartments] = useState([
    { id: "hr", name: "HR Department" },
    { id: "marketing", name: "Marketing Department" }
  ]);

  const [employees, setEmployees] = useState([
    
  ]);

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
        return <AddDepartmentPage onAdd={handleAddDepartment} onBack={() => setPage("home")} />;
      case "add-employee":
        return <AddEmployeePage departments={departments} onAdd={handleAddEmployee} onBack={() => setPage("home")} />;
      default:
        return <HomePage departments={departments} employees={employees} onDeleteDepartment={handleDeleteDepartment} onDeleteEmployee={handleDeleteEmployee} onNavigate={setPage} />;
    }
  };

  return <div className="main-container">{renderPage()}</div>;
};

export default App;
