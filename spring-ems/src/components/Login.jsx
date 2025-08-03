import { useState } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleLogin(event) {
    event.preventDefault();
    try {
      const response = await axios.post(
        "https://ems-springboot-backend.onrender.com/api/auth/login",
        { name, password }
      );

      const token = response.data.token;
      const userName = response.data.userName;
      const roles = response.data.roles[0];

      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("role", roles);
        localStorage.setItem("userName", userName);
        alert("Login Successful");
        navigate("/"); 
      } else {
        alert("Invalid token received");
      }

    } catch (e) {
      console.error("Login error:", e.response?.data || e.message);
      alert(e.response?.data?.message || "Login Failed");
    }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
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
                <i className="fas fa-user" style={{fontSize: '30px', color: 'white'}}></i>
              </div>
              <h2 className="mb-0" style={{
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: '700'
              }}>Welcome Back</h2>
              <p style={{color: '#666', marginTop: '10px'}}>Please sign in to your account</p>
            </div>
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  <i className="fas fa-user me-2"></i>User Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={name}
                  type="text"
                  onChange={(e) => setName(e.target.value)}
                  className="form-control"
                  placeholder="Enter your username"
                  required
                  style={{
                    paddingLeft: '45px',
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\' fill=\'%23999\' viewBox=\'0 0 16 16\'%3E%3Cpath d=\'M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z\'/%3E%3C/svg%3E")',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: '15px center'
                  }}
                />
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label">
                  <i className="fas fa-lock me-2"></i>Password
                </label>
                <input
                  id="password"
                  name="password"
                  value={password}
                  type="password"
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-control"
                  placeholder="Enter your password"
                  required
                  style={{
                    paddingLeft: '45px',
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\' fill=\'%23999\' viewBox=\'0 0 16 16\'%3E%3Cpath d=\'M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z\'/%3E%3C/svg%3E")',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: '15px center'
                  }}
                />
              </div>

              <button type="submit" className="btn btn-primary w-100 mb-3" style={{
                padding: '12px',
                fontSize: '16px',
                fontWeight: '600'
              }}>
                <i className="fas fa-sign-in-alt me-2"></i>
                Sign In
              </button>
            </form>
            <div className="text-center">
              <p style={{margin: '0', color: '#666'}}>
                Don't have an account? 
                <a href="/register" style={{
                  color: '#667eea',
                  textDecoration: 'none',
                  fontWeight: '600',
                  marginLeft: '5px'
                }}> Create Account</a>
              </p>
            </div>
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
      `}</style>
    </div>
  );
};

export default Login;
