import React from "react";

const AddEmployeePage = ({ departments, onAdd, onBack }) => (
  <div className="container">
    <h1 className="main-title">Add New Employee</h1>
    <form onSubmit={onAdd} className="form-card card">
      <label className="form-label">
        <span className="label-text">Employee ID:</span>
        <input type="text" name="employeeId" required className="form-input" />
      </label>
      <label className="form-label">
        <span className="label-text">First Name:</span>
        <input type="text" name="firstName" required className="form-input" />
      </label>
      <label className="form-label">
        <span className="label-text">Last Name:</span>
        <input type="text" name="lastName" required className="form-input" />
      </label>
      <label className="form-label">
        <span className="label-text">Email:</span>
        <input type="email" name="email" required className="form-input" />
      </label>
      <label className="form-label">
        <span className="label-text">Mobile:</span>
        <input type="text" name="mobile" required className="form-input" />
      </label>
      <label className="form-label">
        <span className="label-text">Department:</span>
        <select name="departmentId" required className="form-input">
          {departments.map(dept => <option key={dept.id} value={dept.id}>{dept.name}</option>)}
        </select>
      </label>
      <button type="submit" className="btn btn-green">Add Employee</button>
      <button type="button" onClick={onBack} className="btn btn-back">Back to Home</button>
    </form>
  </div>
);

export default AddEmployeePage;
