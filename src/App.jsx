import { useState } from 'react';
import './App.css';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';

function App() {
  const [employees, setEmployees] = useState([]);

  function addEmployee(record) {
    setEmployees([...employees, { ...record, id: Date.now() }]);
  }

  function deleteEmployee(id) {
    setEmployees(employees.filter((emp) => emp.id !== id));
  }

  function editEmployee(emp) {
    // placeholder — will be implemented in commit 6
    console.log('edit', emp);
  }

  return (
    <div className="container">
      <h1>Employee Registration</h1>
      <EmployeeForm onSubmit={addEmployee} />
      <h2>Employee Records</h2>
      <EmployeeTable
        employees={employees}
        onDelete={deleteEmployee}
        onEdit={editEmployee}
      />
    </div>
  );
}

export default App;
