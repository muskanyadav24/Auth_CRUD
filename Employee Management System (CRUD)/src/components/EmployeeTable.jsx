import React from 'react';

const EmployeeTable = ({ employees, onEdit, onDelete, onView }) => {
  return (
    <div className="table-container">
      <div className="table-header">
        <h2>Manage Employees</h2>
      </div>
      <table className="employee-table">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length > 0 ? (
            employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.firstName}</td>
                <td>{employee.lastName}</td>
                <td>{employee.email}</td>
                <td>{employee.address}</td>
                <td>{employee.phone}</td>
                <td className="actions">
                  <button className="btn-view" onClick={() => onView(employee)} title="View">
                    <i className="fas fa-eye"></i>
                  </button>
                  <button className="btn-edit" onClick={() => onEdit(employee)} title="Edit">
                    <i className="fas fa-edit"></i>
                  </button>
                  <button className="btn-delete" onClick={() => onDelete(employee.id)} title="Delete">
                    <i className="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>
                No employees found. Add one above!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
