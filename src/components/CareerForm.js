import React, { useState } from 'react';
import './CareerForm.css';

const CareerForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    contactNumber: '',
    email: '',
    linkedin: '',
    resume: null,
    idProof: null,
    technology: '',
    primarySkill: '',
    secondarySkill: '',
    location: '',
    yearsOfExp: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files[0]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formDataToSend = new FormData();
    Object.keys(formData).forEach(key => {
      formDataToSend.append(key, formData[key]);
    });

    try {
      const response = await fetch('YOUR_BACKEND_API_ENDPOINT', {
        method: 'POST',
        body: formDataToSend
      });
      
      if (response.ok) {
        alert('Application submitted successfully!');
        setFormData({
          name: '',
          contactNumber: '',
          email: '',
          linkedin: '',
          resume: null,
          idProof: null,
          technology: '',
          primarySkill: '',
          secondarySkill: '',
          location: '',
          yearsOfExp: ''
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error submitting application. Please try again.');
    }
  };

  return (
    <div className="career-form-section">
      <div className="form-container">
        <h2>Join Our Team</h2>
        <p className="form-subtitle">Start your journey with Deltacubes</p>
        
        <form onSubmit={handleSubmit} className="career-form">
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contactNumber">Contact Number *</label>
            <input
              type="tel"
              id="contactNumber"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email ID *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="linkedin">LinkedIn Profile</label>
            <input
              type="url"
              id="linkedin"
              name="linkedin"
              value={formData.linkedin}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/yourprofile"
            />
          </div>

          <div className="form-group">
            <label htmlFor="resume">Attach Resume *</label>
            <input
              type="file"
              id="resume"
              name="resume"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="idProof">ID Proof *</label>
            <input
              type="file"
              id="idProof"
              name="idProof"
              onChange={handleFileChange}
              accept=".pdf,.jpg,.jpeg,.png"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="technology">Technology *</label>
            <select
              id="technology"
              name="technology"
              value={formData.technology}
              onChange={handleChange}
              required
            >
              <option value="">Select Technology</option>
              <option value="frontend">Frontend Development</option>
              <option value="backend">Backend Development</option>
              <option value="fullstack">Full Stack Development</option>
              <option value="mobile">Mobile Development</option>
              <option value="devops">DevOps</option>
              <option value="data">Data Science/AI</option>
              <option value="cloud">Cloud Computing</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="primarySkill">Primary Skill *</label>
            <input
              type="text"
              id="primarySkill"
              name="primarySkill"
              value={formData.primarySkill}
              onChange={handleChange}
              placeholder="e.g., React, Node.js, Python"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="secondarySkill">Secondary Skill</label>
            <input
              type="text"
              id="secondarySkill"
              name="secondarySkill"
              value={formData.secondarySkill}
              onChange={handleChange}
              placeholder="e.g., AWS, Docker, MongoDB"
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="yearsOfExp">Years of Experience *</label>
            <input
              type="number"
              id="yearsOfExp"
              name="yearsOfExp"
              value={formData.yearsOfExp}
              onChange={handleChange}
              min="0"
              step="0.5"
              required
            />
          </div>

          <button type="submit" className="submit-btn">Submit Application</button>
        </form>
      </div>
    </div>
  );
};

export default CareerForm;
