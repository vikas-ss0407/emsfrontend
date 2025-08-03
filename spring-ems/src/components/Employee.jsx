import { useEffect, useState } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

const Employee = () => {
  const [employees, setEmployees] = useState([]);
  const [editEmployee, setEditEmployee] = useState(null);
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await axios.get("https://ems-springboot-backend.onrender.com/employee", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setEmployees(response.data);
      } catch (err) {
        console.error("Error fetching employees", err);
        alert("Unauthorized or Error");
      }
    };

    fetchEmployees();
  }, [token]);

  const handleDelete = async (empId) => {
    try {
      await axios.delete(`https://ems-springboot-backend.onrender.com/employee/${empId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setEmployees(employees.filter((emp) => emp.empId !== empId));
      alert("Employee deleted successfully");
    } catch (err) {
      console.error("Error deleting employee", err);
      alert("Delete failed");
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditEmployee({ ...editEmployee, [name]: value });
  };

  const handleEditSubmit = async () => {
    try {
      await axios.put(`https://ems-springboot-backend.onrender.com/employee/${editEmployee.empId}`, editEmployee, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setEmployees(employees.map(emp => emp.empId === editEmployee.empId ? editEmployee : emp));
      alert("Employee updated successfully");
      setEditEmployee(null);
    } catch (err) {
      console.error("Error updating employee", err);
      alert("Update failed");
    }
  };

  return (
    <div className="container mt-4">
      <div className="row mb-4">
        <div className="col-12">
          <div className="card p-4 shadow" style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)',
            backdropFilter: 'blur(10px)',
            border: 'none',
            borderRadius: '20px'
          }}>
            <div className="d-flex align-items-center justify-content-between">
              <div>
                <h2 className="mb-2" style={{
                  background: 'linear-gradient(45deg, #667eea, #764ba2)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: '700'
                }}>
                  <i className="fas fa-users me-3"></i>Employee Management
                </h2>
                <p className="mb-0" style={{color: '#666', fontSize: '16px'}}>
                  <i className="fas fa-user-circle me-2" style={{color: '#667eea'}}></i>
                  Logged in as: <span style={{fontWeight: '600', color: '#764ba2'}}>{role}</span>
                </p>
              </div>
              <div style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
              }}>
                <i className="fas fa-briefcase" style={{fontSize: '24px', color: 'white'}}></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card shadow" style={{
            border: 'none',
            borderRadius: '20px',
            overflow: 'hidden'
          }}>
            {employees.length > 0 ? (
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead>
                    <tr style={{background: 'linear-gradient(45deg, #667eea, #764ba2)'}}>
                      <th style={{
                        color: 'white',
                        fontWeight: '600',
                        padding: '20px',
                        border: 'none',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        <i className="fas fa-hashtag me-2"></i>ID
                      </th>
                      <th style={{
                        color: 'white',
                        fontWeight: '600',
                        padding: '20px',
                        border: 'none',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        <i className="fas fa-user me-2"></i>Name
                      </th>
                      <th style={{
                        color: 'white',
                        fontWeight: '600',
                        padding: '20px',
                        border: 'none',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        <i className="fas fa-envelope me-2"></i>Email
                      </th>
                      {(role === "ROLE_ADMIN" || role === "ROLE_USER") && (
                        <th style={{
                          color: 'white',
                          fontWeight: '600',
                          padding: '20px',
                          border: 'none',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px'
                        }}>
                          <i className="fas fa-cogs me-2"></i>Actions
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map((emp, index) => (
                      <tr key={emp.empId} style={{
                        transition: 'all 0.3s ease',
                        animation: `slideInUp 0.6s ease forwards ${index * 0.1}s`,
                        opacity: 0
                      }}>
                        <td style={{
                          padding: '18px 20px',
                          borderColor: '#f1f3f4',
                          fontWeight: '600',
                          color: '#667eea'
                        }}>
                          #{emp.empId}
                        </td>
                        <td style={{
                          padding: '18px 20px',
                          borderColor: '#f1f3f4',
                          fontWeight: '500'
                        }}>
                          <div className="d-flex align-items-center">
                            <div style={{
                              width: '35px',
                              height: '35px',
                              background: 'linear-gradient(45deg, #667eea, #764ba2)',
                              borderRadius: '50%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              marginRight: '12px'
                            }}>
                              <span style={{color: 'white', fontWeight: '600', fontSize: '14px'}}>
                                {emp.name.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            {emp.name}
                          </div>
                        </td>
                        <td style={{
                          padding: '18px 20px',
                          borderColor: '#f1f3f4',
                          color: '#666'
                        }}>
                          {emp.email}
                        </td>
                        {role === "ROLE_ADMIN" && (
                          <td style={{padding: '18px 20px', borderColor: '#f1f3f4'}}>
                            <button
                              onClick={() => setEditEmployee(emp)}
                              className="btn btn-sm me-2"
                              style={{
                                background: 'linear-gradient(45deg, #28a745, #20c997)',
                                border: 'none',
                                borderRadius: '20px',
                                padding: '8px 16px',
                                color: 'white',
                                fontWeight: '500',
                                transition: 'all 0.3s ease'
                              }}
                              onMouseOver={(e) => {
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = '0 8px 25px rgba(40, 167, 69, 0.3)';
                              }}
                              onMouseOut={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = 'none';
                              }}
                              data-bs-toggle="modal"
                              data-bs-target="#editModal"
                            >
                              <i className="fas fa-edit me-1"></i>Edit
                            </button>
                            <button
                              onClick={() => handleDelete(emp.empId)}
                              className="btn btn-sm"
                              style={{
                                background: 'linear-gradient(45deg, #dc3545, #fd7e14)',
                                border: 'none',
                                borderRadius: '20px',
                                padding: '8px 16px',
                                color: 'white',
                                fontWeight: '500',
                                transition: 'all 0.3s ease'
                              }}
                              onMouseOver={(e) => {
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = '0 8px 25px rgba(220, 53, 69, 0.3)';
                              }}
                              onMouseOut={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = 'none';
                              }}
                            >
                              <i className="fas fa-trash me-1"></i>Delete
                            </button>
                          </td>
                        )}
                        {role === "ROLE_USER" && (
                          <td style={{padding: '18px 20px', borderColor: '#f1f3f4'}}>
                            <button
                              onClick={() => setEditEmployee(emp)}
                              className="btn btn-sm"
                              style={{
                                background: 'linear-gradient(45deg, #28a745, #20c997)',
                                border: 'none',
                                borderRadius: '20px',
                                padding: '8px 16px',
                                color: 'white',
                                fontWeight: '500',
                                transition: 'all 0.3s ease'
                              }}
                              onMouseOver={(e) => {
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = '0 8px 25px rgba(40, 167, 69, 0.3)';
                              }}
                              onMouseOut={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = 'none';
                              }}
                              data-bs-toggle="modal"
                              data-bs-target="#editModal"
                            >
                              <i className="fas fa-edit me-1"></i>Edit
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center p-5">
                <div style={{
                  width: '100px',
                  height: '100px',
                  background: 'rgba(102, 126, 234, 0.1)',
                  borderRadius: '50%',
                  margin: '0 auto 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <i className="fas fa-users" style={{fontSize: '40px', color: '#667eea'}}></i>
                </div>
                <h4 style={{color: '#666', fontWeight: '600'}}>No Employees Found</h4>
                <p style={{color: '#999'}}>Start by adding some employees to see them here.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {editEmployee && (
        <div className="modal fade show d-block" id="editModal" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content" style={{
              border: 'none',
              borderRadius: '20px',
              boxShadow: '0 25px 50px rgba(0,0,0,0.2)'
            }}>
              <div className="modal-header" style={{
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                color: 'white',
                borderRadius: '20px 20px 0 0',
                border: 'none'
              }}>
                <h5 className="modal-title" style={{fontWeight: '600'}}>
                  <i className="fas fa-user-edit me-2"></i>Edit Employee
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  onClick={() => setEditEmployee(null)}
                ></button>
              </div>
              <div className="modal-body p-4">
                <div className="mb-3">
                  <label className="form-label" style={{fontWeight: '600', color: '#555'}}>
                    <i className="fas fa-user me-2"></i>Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={editEmployee.name}
                    onChange={handleEditChange}
                    className="form-control"
                    placeholder="Enter full name"
                    style={{
                      border: '2px solid #e1e5e9',
                      borderRadius: '10px',
                      padding: '12px 15px'
                    }}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" style={{fontWeight: '600', color: '#555'}}>
                    <i className="fas fa-envelope me-2"></i>Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={editEmployee.email}
                    onChange={handleEditChange}
                    className="form-control"
                    placeholder="Enter email address"
                    style={{
                      border: '2px solid #e1e5e9',
                      borderRadius: '10px',
                      padding: '12px 15px'
                    }}
                  />
                </div>
              </div>
              <div className="modal-footer" style={{border: 'none', padding: '20px'}}>
                <button 
                  className="btn me-2" 
                  onClick={() => setEditEmployee(null)}
                  style={{
                    background: '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '25px',
                    padding: '10px 25px',
                    fontWeight: '500'
                  }}
                >
                  Cancel
                </button>
                <button 
                  className="btn"
                  onClick={handleEditSubmit}
                  style={{
                    background: 'linear-gradient(45deg, #28a745, #20c997)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '25px',
                    padding: '10px 25px',
                    fontWeight: '500'
                  }}
                >
                  <i className="fas fa-save me-2"></i>Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .table tbody tr:hover {
          background: rgba(102, 126, 234, 0.05);
          transform: scale(1.01);
        }
      `}</style>
    </div>
  );
};

export default Employee;
