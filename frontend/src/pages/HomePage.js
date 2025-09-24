import React, { useState, useEffect } from 'react';
import JobCard from '../components/JobCard';
import apiClient from '../api/axiosConfig';

const HomePage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await apiClient.get('/jobs');
        // The job object from backend needs to be mapped to what JobCard expects
        const formattedJobs = response.data.map(job => ({
            id: job.id,
            title: job.jobTitle,
            company: job.companyName,
            location: job.location,
            salary: job.salaryRange,
        }));
        setJobs(formattedJobs);
      } catch (err) {
        setError('Failed to load job listings.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) {
    return <div>Loading jobs...</div>;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Latest Job Openings</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.length > 0 ? (
            jobs.map(job => <JobCard key={job.id} job={job} />)
        ) : (
            <p>No job openings found.</p>
        )}
      </div>
    </div>
  );
};

export default HomePage;