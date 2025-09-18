import React from "react";

const HomePage = ({ departments, employees, onDeleteDepartment, onDeleteEmployee, onNavigate }) => {
  const departmentsWithEmployees = departments.map(dept => ({
    ...dept,
    employees: employees.filter(emp => emp.departmentId === dept.id)
  }));

  return (
    <div className="container">
      <h1 className="main-title">Department and Employee Management</h1>
      <div className="button-group">
        <button onClick={() => onNavigate("add-department")} className="btn btn-blue">Add New Department</button>
        <button onClick={() => onNavigate("add-employee")} className="btn btn-green">Add New Employee</button>
      </div>
      {departmentsWithEmployees.length === 0 ? (
        <p className="empty-message">No departments added yet.</p>
      ) : (
        <div className="card-list">
          {departmentsWithEmployees.map(dept => (
            <div key={dept.id} className="department-card card">
              <div className="card-header">
                <h2 className="card-title">{dept.name}</h2>
                <button onClick={() => onDeleteDepartment(dept.id)} className="btn btn-delete">Delete</button>
              </div>
              {dept.employees.length === 0 ? (
                <p className="empty-message">No employees in this department.</p>
              ) : (
                <ul className="employee-list">
                  {dept.employees.map(emp => (
                    <li key={emp.id} className="employee-item">
                      <div className="employee-details">
                        <span className="employee-detail"><b>Name:</b> {emp.firstName} {emp.lastName}</span>
                        <span className="employee-detail"><b>ID:</b> {emp.employeeId}</span>
                        <span className="employee-detail"><b>Email:</b> {emp.email}</span>
                        <span className="employee-detail"><b>Mobile:</b> {emp.mobile}</span>
                      </div>
                      <button onClick={() => onDeleteEmployee(emp.id)} className="btn btn-delete">Delete</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
