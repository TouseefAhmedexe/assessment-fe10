import { useState } from 'react';
import './App.css';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';

function App() {
  const [employees, setEmployees] = useState([]);
  const [editRecord, setEditRecord] = useState(null);

  function addEmployee(record) {
    setEmployees([...employees, { ...record, id: Date.now() }]);
  }

  function updateEmployee(record) {
    setEmployees(
      employees.map((emp) => (emp.id === record.id ? record : emp))
    );
    setEditRecord(null);
  }

  function deleteEmployee(id) {
    setEmployees(employees.filter((emp) => emp.id !== id));
  }

  function editEmployee(emp) {
    setEditRecord(emp);
  }

  return (
    <div className="container">
      <h1>Employee Registration</h1>
      <EmployeeForm
        onSubmit={addEmployee}
        onUpdate={updateEmployee}
        editRecord={editRecord}
      />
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
