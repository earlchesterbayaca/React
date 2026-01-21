import './App.css';
import Employee from './components/Employee';
import { useState } from 'react';

function App() {
  const [role, setRole] = useState('GIS Analyst');
  const showEmployees = true;

  return (
    <div className="page">
      <div className="main-container">
        <input
          type="text"
          placeholder="Enter role"
          onChange={(e) => setRole(e.target.value)}
        />

        {showEmployees ? (
          <>
            <Employee name="Diana" role="Engineer" experience="5 years" />
            <Employee name="John" role={role} />
            <Employee name="Aemi" />
          </>
        ) : (
          <p>You cannot see the Employees</p>
        )}
      </div>
    </div>
  );
}

export default App;
