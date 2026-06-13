import React, { useState, useEffect } from 'react';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import TextAreaField from '../components/Forms/TextAreaField';
import PrimaryButton from '../components/Buttons/PrimaryButton';
import { useApi } from '../hooks/useApi';
import { createJournal, getJournals } from '../services/journalService';

const JournalPage = () => {
  const [content, setContent] = useState('');
  const [journals, setJournals] = useState([]);

  const { execute: createEntry, loading: creating } = useApi(createJournal);
  const { execute: fetchJournals, data: journalData, loading: fetching } = useApi(getJournals);

  useEffect(() => {
    fetchJournals();
  }, []);

  useEffect(() => {
    if (journalData) {
      setJournals(journalData);
    }
  }, [journalData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createEntry(content);
      setContent('');
      await fetchJournals();
      alert('Journal saved!');
    } catch (err) {
      // Handle error
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Daily Journal</h1>

        <section className="mb-10 bg-white p-6 rounded-2xl shadow-md border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Write Today's Entry</h2>
          <form onSubmit={handleSubmit}>
            <TextAreaField
              label="How was your day?"
              name="journal"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write about your exam prep, stress levels, or anything on your mind..."
              maxLength={5000}
              rows={6}
            />
            <PrimaryButton text="Save Journal" loading={creating} />
          </form>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4">Past Entries</h2>
          {fetching ? (
            <p className="text-gray-500 text-center py-8">Loading journals...</p>
          ) : journals.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <p className="text-gray-500 text-lg">No journals yet. Start writing today!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {journals.map((entry) => (
                <div key={entry.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                  <p className="text-gray-800">{entry.content}</p>
                  <p className="text-gray-500 text-sm mt-3">
                    {new Date(entry.created_at).toLocaleDateString('en-IN', {
                      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default JournalPage;
