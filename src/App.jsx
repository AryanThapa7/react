import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    course: "",
    skills: []
  });

  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setErrors({
      ...errors,
      [name]: ""
    });
  };

  const handleSkillChange = (e) => {
    const { value, checked } = e.target;

    let updatedSkills = [...formData.skills];

    if (checked) {
      updatedSkills.push(value);
    } else {
      updatedSkills = updatedSkills.filter((skill) => skill !== value);
    }

    setFormData({
      ...formData,
      skills: updatedSkills
    });

    setErrors({
      ...errors,
      skills: ""
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[0-9]{7,15}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid phone number.";
    }

    if (!formData.dob) {
      newErrors.dob = "Date of birth is required.";
    } else if (new Date(formData.dob) > new Date()) {
      newErrors.dob = "Date of birth cannot be in the future.";
    }

    if (!formData.gender) {
      newErrors.gender = "Please select a gender.";
    }

    if (!formData.course) {
      newErrors.course = "Please select a course.";
    }

    if (formData.skills.length === 0) {
      newErrors.skills = "Select at least one skill.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);
      return;
    }

    setErrors({});
    setSubmittedData(formData);
  };

  return (
    <>
      <header className="navbar">
        <h2>Student Form</h2>
        <p>Registration Page</p>
      </header>

      <main className="container">
        <div className="form-card">
          <h1>Student Registration Form</h1>
          <p className="intro">
            Please fill in the following information.
          </p>

          <form onSubmit={handleSubmit}>
            {/* Personal Information */}

            <h2>1. Personal Information</h2>

            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
            {errors.name && <p className="error">{errors.name}</p>}

            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
            {errors.email && <p className="error">{errors.email}</p>}

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
            />
            {errors.phone && <p className="error">{errors.phone}</p>}

            <label>Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
            />
            {errors.dob && <p className="error">{errors.dob}</p>}

            {/* Gender */}

            <h2>2. Gender</h2>

            <div className="options">
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formData.gender === "Male"}
                  onChange={handleChange}
                />
                Male
              </label>

              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formData.gender === "Female"}
                  onChange={handleChange}
                />
                Female
              </label>

              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Other"
                  checked={formData.gender === "Other"}
                  onChange={handleChange}
                />
                Other
              </label>
            </div>

            {errors.gender && <p className="error">{errors.gender}</p>}

            {/* Course */}

            <h2>3. Course</h2>

            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
            >
              <option value="">Select Course</option>
              <option value="React">React</option>
              <option value="Node.js">Node.js</option>
              <option value="Python">Python</option>
              <option value="Data Science">Data Science</option>
            </select>

            {errors.course && <p className="error">{errors.course}</p>}

            {/* Skills */}

            <h2>4. Skills</h2>

            <div className="options">
              <label>
                <input
                  type="checkbox"
                  value="HTML"
                  checked={formData.skills.includes("HTML")}
                  onChange={handleSkillChange}
                />
                HTML
              </label>

              <label>
                <input
                  type="checkbox"
                  value="CSS"
                  checked={formData.skills.includes("CSS")}
                  onChange={handleSkillChange}
                />
                CSS
              </label>

              <label>
                <input
                  type="checkbox"
                  value="JavaScript"
                  checked={formData.skills.includes("JavaScript")}
                  onChange={handleSkillChange}
                />
                JavaScript
              </label>

              <label>
                <input
                  type="checkbox"
                  value="React"
                  checked={formData.skills.includes("React")}
                  onChange={handleSkillChange}
                />
                React
              </label>

              <label>
                <input
                  type="checkbox"
                  value="Node.js"
                  checked={formData.skills.includes("Node.js")}
                  onChange={handleSkillChange}
                />
                Node.js
              </label>
            </div>

            {errors.skills && <p className="error">{errors.skills}</p>}

            <button type="submit">Submit</button>
          </form>
        </div>

        {/* Submitted Information */}

        {submittedData && (
          <div className="submitted">
            <h2>Submitted Information</h2>

            <p>
              <strong>Full Name:</strong> {submittedData.name}
            </p>

            <p>
              <strong>Email:</strong> {submittedData.email}
            </p>

            <p>
              <strong>Phone Number:</strong> {submittedData.phone}
            </p>

            <p>
              <strong>Date of Birth:</strong> {submittedData.dob}
            </p>

            <p>
              <strong>Gender:</strong> {submittedData.gender}
            </p>

            <p>
              <strong>Course:</strong> {submittedData.course}
            </p>

            <p>
              <strong>Skills:</strong>{" "}
              {submittedData.skills.join(", ")}
            </p>
          </div>
        )}
      </main>
    </>
  );
}

export default App;