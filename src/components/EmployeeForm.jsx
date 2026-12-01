import { useState, useEffect } from 'react';

const departments = ['HR', 'Engineering', 'Finance', 'Marketing', 'Operations'];

const skillOptions = ['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'Java'];

const initialFormData = {
  name: '',
  email: '',
  mobile: '',
  department: '',
  designation: '',
  joiningDate: '',
  gender: '',
  skills: [],
};

function validate(data) {
  const errors = {};

  if (!data.name.trim()) {
    errors.name = 'Employee name is required.';
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!data.mobile.trim()) {
    errors.mobile = 'Mobile number is required.';
  } else if (!/^[0-9]{10,15}$/.test(data.mobile)) {
    errors.mobile = 'Mobile must be 10 to 15 digits.';
  }

  if (!data.department) {
    errors.department = 'Please select a department.';
  }

  if (!data.designation.trim()) {
    errors.designation = 'Designation is required.';
  }

  if (!data.joiningDate) {
    errors.joiningDate = 'Joining date is required.';
  }

  if (!data.gender) {
    errors.gender = 'Please select a gender.';
  }

  if (data.skills.length === 0) {
    errors.skills = 'Please select at least one skill.';
  }

  return errors;
}

function EmployeeForm({ onSubmit, onUpdate, editRecord }) {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (editRecord) {
      setFormData(editRecord);
      setErrors({});
      setSuccess(false);
    }
  }, [editRecord]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      if (checked) {
        setFormData({ ...formData, skills: [...formData.skills, value] });
      } else {
        setFormData({
          ...formData,
          skills: formData.skills.filter((skill) => skill !== value),
        });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccess(false);
      return;
    }
    setErrors({});

    if (editRecord) {
      onUpdate(formData);
    } else {
      onSubmit(formData);
    }

    setFormData(initialFormData);
    setSuccess(true);
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      {success && (
        <div className="success-message">
          {editRecord ? 'Employee updated successfully.' : 'Employee registered successfully.'}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="name">Employee Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="text"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="mobile">Mobile</label>
        <input
          type="text"
          id="mobile"
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
        />
        {errors.mobile && <span className="error">{errors.mobile}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="department">Department</label>
        <select
          id="department"
          name="department"
          value={formData.department}
          onChange={handleChange}
        >
          <option value="">Select Department</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
        {errors.department && <span className="error">{errors.department}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="designation">Designation</label>
        <input
          type="text"
          id="designation"
          name="designation"
          value={formData.designation}
          onChange={handleChange}
        />
        {errors.designation && <span className="error">{errors.designation}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="joiningDate">Joining Date</label>
        <input
          type="date"
          id="joiningDate"
          name="joiningDate"
          value={formData.joiningDate}
          onChange={handleChange}
        />
        {errors.joiningDate && <span className="error">{errors.joiningDate}</span>}
      </div>

      <div className="form-group">
        <label>Gender</label>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === 'Male'}
              onChange={handleChange}
            />
            Male
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === 'Female'}
              onChange={handleChange}
            />
            Female
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="Other"
              checked={formData.gender === 'Other'}
              onChange={handleChange}
            />
            Other
          </label>
        </div>
        {errors.gender && <span className="error">{errors.gender}</span>}
      </div>

      <div className="form-group">
        <label>Skills</label>
        <div className="checkbox-group">
          {skillOptions.map((skill) => (
            <label key={skill}>
              <input
                type="checkbox"
                name="skills"
                value={skill}
                checked={formData.skills.includes(skill)}
                onChange={handleChange}
              />
              {skill}
            </label>
          ))}
        </div>
        {errors.skills && <span className="error">{errors.skills}</span>}
      </div>

      <button type="submit">{editRecord ? 'Update' : 'Submit'}</button>
    </form>
  );
}

export default EmployeeForm;
