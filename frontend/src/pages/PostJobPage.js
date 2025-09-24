import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/axiosConfig';
import { useAuthContext } from '../context/AuthContext';

const PostJobPage = () => {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const [jobData, setJobData] = useState({
    jobTitle: '',
    companyName: '',
    location: '',
    salaryRange: '',
    jobDescription: '',
    requiredSkills: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setJobData({ ...jobData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await apiClient.post('/jobs', { ...jobData, recruiter: { id: user.id } });
      navigate(`/jobs/${response.data.id}`); // Redirect to the new job's detail page
    } catch (error) {
      alert('Failed to post job.');
      console.error(error);
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Post a New Job</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="jobTitle" className="block text-gray-700 font-semibold mb-2">Job Title</label>
          <input type="text" id="jobTitle" name="jobTitle" value={jobData.jobTitle} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
        </div>
        <div className="mb-4">
          <label htmlFor="companyName" className="block text-gray-700 font-semibold mb-2">Company Name</label>
          <input type="text" id="companyName" name="companyName" value={jobData.companyName} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
        </div>
        <div className="mb-4">
          <label htmlFor="location" className="block text-gray-700 font-semibold mb-2">Location</label>
          <input type="text" id="location" name="location" value={jobData.location} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
        </div>
        <div className="mb-4">
          <label htmlFor="salaryRange" className="block text-gray-700 font-semibold mb-2">Salary Range</label>
          <input type="text" id="salaryRange" name="salaryRange" value={jobData.salaryRange} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div className="mb-4">
          <label htmlFor="requiredSkills" className="block text-gray-700 font-semibold mb-2">Required Skills</label>
          <input type="text" id="requiredSkills" name="requiredSkills" value={jobData.requiredSkills} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div className="mb-4">
          <label htmlFor="jobDescription" className="block text-gray-700 font-semibold mb-2">Job Description</label>
          <textarea id="jobDescription" name="jobDescription" value={jobData.jobDescription} onChange={handleChange} rows="6" className="w-full px-3 py-2 border rounded-lg" required></textarea>
        </div>
        <button type="submit" className="bg-blue-600 text-white font-bold py-2 px-6 rounded hover:bg-blue-700">
          Post Job
        </button>
      </form>
    </div>
  );
};

export default PostJobPage;