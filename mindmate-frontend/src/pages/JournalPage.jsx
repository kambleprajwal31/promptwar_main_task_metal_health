import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import JournalForm from '../components/JournalForm';
import RecommendationCard from '../components/RecommendationCard';
import { analyzeJournal } from '../services/api';

const JournalPage = () => {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async (data) => {
    setLoading(true);
    setError('');
    try {
      const response = await analyzeJournal(data);
      setAnalysis(response);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Today's Journal & Analysis 📝
        </h1>

        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 px-6 py-4 rounded-xl mb-6 max-w-3xl mx-auto">
            {error}
          </div>
        )}

        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 shadow-xl mb-8">
          <JournalForm onAnalyze={handleAnalyze} loading={loading} />
        </div>

        {analysis && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-orange-50 p-6 rounded-2xl border border-orange-200">
              <h2 className="text-2xl font-bold text-orange-700 mb-4 flex items-center gap-2">
                <span aria-hidden="true">⚠️</span> Detected Stress Triggers
              </h2>
              <div className="space-y-3">
                {analysis.triggers.map((trigger, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl border border-orange-100">
                    <p className="font-bold text-gray-800">{trigger.type.replace('_', ' ')}</p>
                    <p className="text-gray-700">{trigger.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-200">
              <h2 className="text-2xl font-bold text-blue-700 mb-4 flex items-center gap-2">
                <span aria-hidden="true">💡</span> Your Personalized Recommendations
              </h2>
              <div className="space-y-3">
                {analysis.recommendations.map((rec, i) => (
                  <RecommendationCard key={i} recommendation={rec} index={i} />
                ))}
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
              <h2 className="text-2xl font-bold text-green-700 mb-4">
                Quick Insights
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                {analysis.insights.map((insight, i) => (
                  <li key={i} className="text-gray-700">{insight}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JournalPage;
