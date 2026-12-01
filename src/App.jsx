import { useState } from 'react';
import './App.css';
import EmployeeForm from './components/EmployeeForm';

function App() {
  const [employees, setEmployees] = useState([]);

  function addEmployee(record) {
    setEmployees([...employees, { ...record, id: Date.now() }]);
  }

  return (
    <div className="container">
      <h1>Employee Registration</h1>
      <EmployeeForm onSubmit={addEmployee} />
    </div>
  );
}

export default App;
