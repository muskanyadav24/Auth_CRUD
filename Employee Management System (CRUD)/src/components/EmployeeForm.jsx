import React, { useState, useEffect } from 'react';

const EmployeeForm = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    phone: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        phone: ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (!initialData) {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        phone: ''
      });
    }
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>{initialData ? 'Update Employee' : 'New Employee'}</h2>
      </div>
      <form onSubmit={handleSubmit} className="employee-form">
        <div className="form-group">
          <label>First Name <span className="required">*</span></label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
            placeholder="Enter first name"
          />
        </div>
        <div className="form-group">
          <label>Last Name <span className="required">*</span></label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
            placeholder="Enter last name"
          />
        </div>
        <div className="form-group">
          <label>Email <span className="required">*</span></label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Enter email address"
          />
        </div>
        <div className="form-group">
          <label>Address <span className="required">*</span></label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
            placeholder="Enter residential address"
          />
        </div>
        <div className="form-group">
          <label>Phone <span className="required">*</span></label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            placeholder="Enter phone number"
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-submit">
            {initialData ? 'UPDATE' : 'SUBMIT'}
          </button>
          {initialData && (
            <button type="button" className="btn-cancel" onClick={onCancel}>
              CANCEL
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
