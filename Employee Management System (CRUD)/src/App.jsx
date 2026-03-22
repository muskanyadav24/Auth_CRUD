import React, { useState, useEffect } from 'react';
import './App.css';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';
import EmployeeView from './components/EmployeeView';

function App() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);

  // Load employees from localStorage on initial render
  useEffect(() => {
    const savedEmployees = JSON.parse(localStorage.getItem('employees')) || [];
    setEmployees(savedEmployees);
  }, []);

  // Save employees to localStorage whenever the employees state changes
  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  const handleAddEmployee = (newEmployee) => {
    const employeeWithId = {
      ...newEmployee,
      id: Date.now() // Simple unique ID
    };
    setEmployees([...employees, employeeWithId]);
  };

  const handleUpdateEmployee = (updatedEmployee) => {
    const updatedList = employees.map((emp) =>
      emp.id === updatedEmployee.id ? updatedEmployee : emp
    );
    setEmployees(updatedList);
    setEditingEmployee(null); // Switch back to Add mode
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      const filteredList = employees.filter((emp) => emp.id !== id);
      setEmployees(filteredList);
    }
  };

  const handleEditClick = (employee) => {
    setEditingEmployee(employee);
    // Scroll to form for better UX
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewClick = (employee) => {
    setViewingEmployee(employee);
  };

  const handleCancelEdit = () => {
    setEditingEmployee(null);
  };

  const handleCloseView = () => {
    setViewingEmployee(null);
  };

  return (
    <div className="app-main">
      <nav className="navbar">
        <div className="navbar-icons">
          <i className="fas fa-home" style={{ cursor: 'pointer' }}></i>
        </div>
        <h1>Employee Management</h1>
      </nav>

      <div className="app-container">
        <EmployeeForm
          onSubmit={editingEmployee ? handleUpdateEmployee : handleAddEmployee}
          initialData={editingEmployee}
          onCancel={handleCancelEdit}
        />

        <EmployeeTable
          employees={employees}
          onEdit={handleEditClick}
          onDelete={handleDeleteEmployee}
          onView={handleViewClick}
        />
      </div>

      <EmployeeView
        employee={viewingEmployee}
        onClose={handleCloseView}
      />
    </div>
  );
}

export default App;
