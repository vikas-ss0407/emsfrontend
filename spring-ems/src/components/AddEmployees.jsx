import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddEmployees = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    userName: '',
    roleNames: [],
  });

  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {
    if (role !== "ROLE_ADMIN") {
      alert("Access Denied! Only admin can add employees.");
      navigate("/");
    }
  }, [role, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRoleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      roleNames: checked
        ? [...prev.roleNames, value]
        : prev.roleNames.filter((role) => role !== value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://ems-springboot-backend.onrender.com/api/auth/register', formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      alert('Employee Registered Successfully!');
      setFormData({
        name: '',
        email: '',
        password: '',
        userName: '',
        roleNames: [],
      });
    } catch (err) {
      console.error('Register Error', err);
      alert('Registration failed.');
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4 shadow" style={{animationDelay: '0.2s', animation: 'slideInUp 0.8s ease forwards'}}>
            <div className="text-center mb-4">
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                borderRadius: '50%',
                margin: '0 auto 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
              }}>
                <i className="fas fa-user-plus" style={{fontSize: '30px', color: 'white'}}></i>
              </div>
              <h2 className="mb-0" style={{
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: '700'
              }}>Add New Employee</h2>
              <p style={{color: '#666', marginTop: '10px'}}>Create a new employee account</p>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">
                      <i className="fas fa-user me-2"></i>Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Enter full name"
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">
                      <i className="fas fa-at me-2"></i>Username
                    </label>
                    <input
                      type="text"
                      name="userName"
                      value={formData.userName}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Choose username"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">
                  <i className="fas fa-envelope me-2"></i>Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter email address"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label">
                  <i className="fas fa-lock me-2"></i>Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Create password"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label mb-3">
                  <i className="fas fa-user-tag me-2"></i>Assign Role(s)
                </label>
                <div className="d-flex gap-4">
                  <div className="form-check" style={{
                    background: 'rgba(102, 126, 234, 0.1)',
                    padding: '12px 20px',
                    borderRadius: '10px',
                    border: '2px solid transparent',
                    transition: 'all 0.3s ease'
                  }}>
                    <input
                      type="checkbox"
                      className="form-check-input"
                      value="ROLE_USER"
                      id="roleUser"
                      checked={formData.roleNames.includes("ROLE_USER")}
                      onChange={handleRoleCheckboxChange}
                      style={{marginRight: '8px'}}
                    />
                    <label className="form-check-label" htmlFor="roleUser" style={{fontWeight: '500'}}>
                      <i className="fas fa-user me-2"></i>User
                    </label>
                  </div>

                  <div className="form-check" style={{
                    background: 'rgba(118, 75, 162, 0.1)',
                    padding: '12px 20px',
                    borderRadius: '10px',
                    border: '2px solid transparent',
                    transition: 'all 0.3s ease'
                  }}>
                    <input
                      type="checkbox"
                      className="form-check-input"
                      value="ROLE_ADMIN"
                      id="roleAdmin"
                      checked={formData.roleNames.includes("ROLE_ADMIN")}
                      onChange={handleRoleCheckboxChange}
                      style={{marginRight: '8px'}}
                    />
                    <label className="form-check-label" htmlFor="roleAdmin" style={{fontWeight: '500'}}>
                      <i className="fas fa-user-shield me-2"></i>Admin
                    </label>
                  </div>
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-100" style={{
                padding: '12px',
                fontSize: '16px',
                fontWeight: '600'
              }}>
                <i className="fas fa-plus me-2"></i>
                Add Employee
              </button>
            </form>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .form-check:hover {
          border-color: rgba(102, 126, 234, 0.3) !important;
          transform: translateY(-1px);
        }
      `}</style>
    </div>
  );
};

export default AddEmployees;
