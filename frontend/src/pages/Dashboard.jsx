import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { Upload, FileText, Play, Clock, Award, ChevronRight } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [interviews, setInterviews] = useState([]);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
    fetchInterviews();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/user/profile');
      setProfile(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchInterviews = async () => {
    try {
      const res = await api.get('/interviews/history');
      setInterviews(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('resume', file);

    try {
      await api.post('/user/upload-resume', formData);
      fetchProfile();
      setFile(null);
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const startInterview = async () => {
    setGenerating(true);
    try {
      const res = await api.post('/interviews/generate');
      navigate(`/interview?id=${res.data._id}`);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error generating interview');
    } finally {
      setGenerating(false);
    }
  };

  const chartData = {
    labels: interviews.slice().reverse().map((_, i) => `Interview ${i + 1}`),
    datasets: [
      {
        label: 'Overall Score',
        data: interviews.slice().reverse().map(i => i.overallScore),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="md:flex md:items-center md:justify-between mb-8">
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
            Welcome back, {user?.name}
          </h2>
        </div>
        <div className="mt-4 flex md:ml-4 md:mt-0">
          <button
            onClick={startInterview}
            disabled={generating || !profile?.skills?.length}
            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {generating ? 'Generating...' : <><Play className="h-4 w-4" /> Start New Interview</>}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-1">
          {/* Resume Upload Card */}
          <div className="bg-white overflow-hidden rounded-xl shadow-sm ring-1 ring-gray-900/5">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-base font-semibold leading-6 text-gray-900 flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                Resume & Skills
              </h3>
              <div className="mt-4">
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-8 h-8 mb-2 text-gray-500" />
                      <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span></p>
                      <p className="text-xs text-gray-500">PDF (MAX. 5MB)</p>
                    </div>
                    <input type="file" className="hidden" accept=".pdf" onChange={handleFileChange} />
                  </label>
                </div>
                {file && (
                  <div className="mt-4 flex items-center justify-between bg-blue-50 p-2 rounded">
                    <span className="text-sm text-blue-700 truncate">{file.name}</span>
                    <button
                      onClick={handleUpload}
                      disabled={uploading}
                      className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                      {uploading ? 'Uploading...' : 'Process'}
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-gray-100 pt-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Extracted Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {profile?.skills?.length > 0 ? (
                    profile.skills.map((skill, index) => (
                      <span key={index} className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">No skills extracted yet. Upload a resume.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Progress Chart */}
          <div className="bg-white overflow-hidden rounded-xl shadow-sm ring-1 ring-gray-900/5 p-6">
             <h3 className="text-base font-semibold leading-6 text-gray-900 flex items-center gap-2 mb-4">
                <Award className="h-5 w-5 text-blue-600" />
                Performance Overview
              </h3>
              {interviews.length > 0 ? (
                <div className="h-64">
                  <Line data={chartData} options={{ maintainAspectRatio: false, scales: { y: { min: 0, max: 10 } } }} />
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg">
                  <p className="text-gray-500 text-sm">Complete your first interview to see analytics.</p>
                </div>
              )}
          </div>

          {/* History */}
          <div className="bg-white overflow-hidden rounded-xl shadow-sm ring-1 ring-gray-900/5">
            <div className="px-4 py-5 sm:px-6 flex justify-between items-center border-b border-gray-100">
              <h3 className="text-base font-semibold leading-6 text-gray-900 flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600" />
                Interview History
              </h3>
            </div>
            <ul role="list" className="divide-y divide-gray-100">
              {interviews.map((interview) => (
                <li key={interview._id} className="relative flex justify-between gap-x-6 px-4 py-5 hover:bg-gray-50 sm:px-6">
                  <div className="flex min-w-0 gap-x-4">
                    <div className="min-w-0 flex-auto">
                      <p className="text-sm font-semibold leading-6 text-gray-900">
                        Mock Interview
                      </p>
                      <p className="mt-1 flex text-xs leading-5 text-gray-500">
                        {new Date(interview.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-x-4">
                    <div className="hidden sm:flex sm:flex-col sm:items-end">
                      <p className="text-sm leading-6 text-gray-900">Score: {interview.overallScore}/10</p>
                      <p className="mt-1 text-xs leading-5 text-gray-500">
                        {interview.status}
                      </p>
                    </div>
                    <ChevronRight className="h-5 w-5 flex-none text-gray-400" aria-hidden="true" />
                  </div>
                </li>
              ))}
              {interviews.length === 0 && (
                <li className="px-4 py-8 text-center text-sm text-gray-500">
                  No interviews taken yet.
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
