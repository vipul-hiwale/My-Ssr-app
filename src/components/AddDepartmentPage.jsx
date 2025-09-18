import React from "react";

const AddDepartmentPage = ({ onAdd, onBack }) => (
  <div className="container">
    <h1 className="main-title">Add New Department</h1>
    <form onSubmit={onAdd} className="form-card card">
      <label className="form-label">
        <span className="label-text">Department Name:</span>
        <input type="text" name="name" required className="form-input" />
      </label>
      <button type="submit" className="btn btn-blue">Add Department</button>
      <button type="button" onClick={onBack} className="btn btn-back">Back to Home</button>
    </form>
  </div>
);

export default AddDepartmentPage;
