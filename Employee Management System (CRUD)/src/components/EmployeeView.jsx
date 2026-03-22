import React from 'react';

const EmployeeView = ({ employee, onClose }) => {
  if (!employee) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Employee Details</h2>
          <button className="btn-close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <div className="detail-item">
            <strong>First Name:</strong> {employee.firstName}
          </div>
          <div className="detail-item">
            <strong>Last Name:</strong> {employee.lastName}
          </div>
          <div className="detail-item">
            <strong>Email:</strong> {employee.email}
          </div>
          <div className="detail-item">
            <strong>Address:</strong> {employee.address}
          </div>
          <div className="detail-item">
            <strong>Phone:</strong> {employee.phone}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-modal-close" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeView;
