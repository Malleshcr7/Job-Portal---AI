import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import apiClient from '../api/axiosConfig';
import { useAuthContext } from '../context/AuthContext';

const JobDetailsPage = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuthContext();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const response = await apiClient.get(`/jobs/${id}`);
        setJob(response.data);
      } catch (err) {
        setError('Failed to load job details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobDetails();
  }, [id]);

  const handleApply = async () => {
    try {
      await apiClient.post('/applications', {
        jobPosting: { id: job.id },
        applicant: { id: user.id },
      });
      setApplied(true);
    } catch (err) {
      alert('Failed to submit application.');
      console.error(err);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!job) return <div>Job not found.</div>;

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold">{job.jobTitle}</h1>
      <p className="text-xl text-gray-700">{job.companyName}</p>
      <p className="text-md text-gray-500 mb-4">{job.location}</p>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Job Description</h2>
        <div dangerouslySetInnerHTML={{ __html: job.jobDescription }} />
      </div>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Required Skills</h2>
        <p>{job.requiredSkills}</p>
      </div>
      {isAuthenticated && user.role === 'JOB_SEEKER' && (
        applied ? (
          <p className="text-green-600 font-bold">Application Submitted!</p>
        ) : (
          <button onClick={handleApply} className="bg-blue-600 text-white font-bold py-2 px-6 rounded hover:bg-blue-700">
            Apply Now
          </button>
        )
      )}
    </div>
  );
};

export default JobDetailsPage;