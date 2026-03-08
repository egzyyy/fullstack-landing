import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AssessHubHero } from '../components/landing/AssessHubHero';
import { AssessHubFeatures } from '../components/landing/AssessHubFeatures';
import { AssessHubStatus } from '../components/landing/AssessHubStatus';

const AssessHub = () => {
  const [apiStatus, setApiStatus] = useState('Checking...');

  useEffect(() => {
    // Calling Laravel API
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
    axios.get(`${baseUrl}/assesshub/status`)
      .then(res => setApiStatus(res.data.status))
      .catch(err => setApiStatus('API Connection Failed'));
  }, []);

  return (
    <div className="bg-[#030014] min-h-screen text-white font-sans selection:bg-purple-500/30 overflow-x-hidden">
      <AssessHubHero />
      <AssessHubFeatures />
      <AssessHubStatus status={apiStatus} />
    </div>
  );
};

export default AssessHub;
