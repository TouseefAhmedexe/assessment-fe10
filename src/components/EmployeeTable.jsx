function EmployeeTable({ employees, onDelete, onEdit }) {
  if (employees.length === 0) {
    return <p className="no-records">No employee records found.</p>;
  }

  return (
    <table className="emp-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Email</th>
          <th>Mobile</th>
          <th>Department</th>
          <th>Designation</th>
          <th>Joining Date</th>
          <th>Gender</th>
          <th>Skills</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp, index) => (
          <tr key={emp.id}>
            <td>{index + 1}</td>
            <td>{emp.name}</td>
            <td>{emp.email}</td>
            <td>{emp.mobile}</td>
            <td>{emp.department}</td>
            <td>{emp.designation}</td>
            <td>{emp.joiningDate}</td>
            <td>{emp.gender}</td>
            <td>{emp.skills.join(', ')}</td>
            <td>
              <button type="button" onClick={() => onEdit(emp)}>Edit</button>
              <button type="button" className="btn-delete" onClick={() => onDelete(emp.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EmployeeTable;
