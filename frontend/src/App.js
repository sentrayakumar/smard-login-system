import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [email, setEmail] = useState('');
  const [hint, setHint] = useState('');

  const handleEmailChange = async (e) => {
    const value = e.target.value;
    setEmail(value);

    // Typing start detection
    if (value.includes('@')) {
      try {
        const response = await axios.post('http://127.0.0.1:8000/api/hint/', { email: value });
        setHint(response.data.hint);
      } catch (error) {
        console.error("Error fetching hint", error);
      }
    } else {
      setHint('');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', fontFamily: 'Arial', backgroundColor: '#f0f2f5' }}>
      <div style={{ padding: '40px', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 8px 16px rgba(0,0,0,0.1)', width: '350px' }}>
        <h2 style={{ textAlign: 'center', color: '#1a73e8' }}>VETRI TECHNOLOGY</h2>
        <h4 style={{ textAlign: 'center', color: '#555', marginBottom: '30px' }}>Smart Login System</h4>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Email Address</label>
          <input
            type="email"
            placeholder="example@gmal.com"
            value={email}
            onChange={handleEmailChange}
            style={{ padding: '12px', width: '100%', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
          {hint && (
            <div style={{ color: '#d97706', backgroundColor: '#fffbeb', padding: '10px', marginTop: '10px', borderRadius: '4px', borderLeft: '4px solid #f59e0b', fontSize: '14px' }}>
              💡 AI Suggestion: {hint}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '25px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            style={{ padding: '12px', width: '100%', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
        </div>

        <button style={{ padding: '12px', width: '100%', backgroundColor: '#1a73e8', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>
          Login
        </button>
      </div>
    </div>
  );
}

export default App;