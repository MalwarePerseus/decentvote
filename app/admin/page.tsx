'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { sessionStore } from '@/lib/store';
import { db, createVoting, addCandidate, updateVotingStatus } from '@/lib/auth';
import NavHeader from '@/components/nav-header';
import { BlockchainLoader } from '@/components/blockchain-loader';

export default function AdminPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [votings, setVotings] = useState<any[]>([]);
  const [showNewVoting, setShowNewVoting] = useState(false);
  const [expandedVoting, setExpandedVoting] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
  });
  const [candidateForm, setCandidateForm] = useState({
    votingId: '',
    name: '',
    description: '',
    image: '',
  });
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const user = sessionStore.getCurrentUser();
    if (!user || user.role !== 'admin') {
      router.push('/');
      return;
    }
    setCurrentUser(user);
    updateVotingStatus();
    setVotings([...db.votings]);
  }, [router]);

  const handleCreateVoting = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      if (!formData.title || !formData.startDate || !formData.endDate) {
        alert('Please fill in all required fields');
        setLoading(false);
        return;
      }

      const startDate = new Date(formData.startDate);
      const endDate = new Date(formData.endDate);

      if (endDate <= startDate) {
        alert('End date must be after start date');
        setLoading(false);
        return;
      }

      createVoting(
        formData.title,
        formData.description,
        startDate,
        endDate,
        currentUser.id
      );

      setFormData({ title: '', description: '', startDate: '', endDate: '' });
      setShowNewVoting(false);
      setSuccessMessage('Voting scheduled on blockchain! ✨');
      updateVotingStatus();
      setVotings([...db.votings]);

      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCandidate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      if (!candidateForm.name || !candidateForm.votingId) {
        alert('Please fill in required fields');
        setLoading(false);
        return;
      }

      addCandidate(
        candidateForm.votingId,
        candidateForm.name,
        candidateForm.description,
        candidateForm.image || '👤'
      );

      setCandidateForm({ votingId: '', name: '', description: '', image: '' });
      setSuccessMessage('Candidate added to blockchain! ✨');
      updateVotingStatus();
      setVotings([...db.votings]);

      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const getVotingStats = (voting: any) => {
    const totalVotes = db.votes.filter(v => v.votingId === voting.id).length;
    return totalVotes;
  };

  return (
    <>
      <NavHeader />
      {loading && <BlockchainLoader />}
      
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
              <p className="text-muted-foreground">Create and manage votings</p>
            </div>
            <button
              onClick={() => setShowNewVoting(true)}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all"
            >
              + New Voting
            </button>
          </div>

          {successMessage && (
            <div className="mb-6 p-4 rounded-lg bg-accent/20 border border-accent/50 text-accent">
              {successMessage}
            </div>
          )}

          {/* Create Voting Modal */}
          {showNewVoting && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-card border border-border/50 rounded-2xl p-8 max-w-md w-full">
                <h2 className="text-2xl font-bold mb-6">Create New Voting</h2>

                <form onSubmit={handleCreateVoting} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Title *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Voting title"
                      className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Voting description"
                      className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none h-24"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Start Date *</label>
                    <input
                      type="datetime-local"
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">End Date *</label>
                    <input
                      type="datetime-local"
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowNewVoting(false)}
                      className="flex-1 py-2 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg disabled:opacity-50"
                    >
                      {loading ? 'Scheduling...' : 'Create'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Votings List */}
          {votings.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg mb-4">No votings created yet</p>
              <p className="text-sm text-muted-foreground">Click "New Voting" to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {votings.map(voting => (
                <div
                  key={voting.id}
                  className="bg-card border border-border/50 rounded-xl p-6 hover:border-primary/30 transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold">{voting.title}</h3>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                          voting.status === 'active'
                            ? 'bg-accent/20 text-accent'
                            : voting.status === 'ended'
                            ? 'bg-destructive/20 text-destructive'
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {voting.status === 'active' ? '🔴 LIVE' : voting.status === 'ended' ? '✓ ENDED' : '⏱️ SCHEDULED'}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm mb-3">{voting.description}</p>
                      <div className="grid grid-cols-4 gap-4 text-sm mb-4">
                        <div>
                          <span className="text-muted-foreground">Candidates:</span>
                          <p className="font-semibold text-lg">{voting.candidates.length}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Total Votes:</span>
                          <p className="font-semibold text-lg">{getVotingStats(voting)}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Start:</span>
                          <p className="font-semibold">{new Date(voting.startDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">End:</span>
                          <p className="font-semibold">{new Date(voting.endDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setExpandedVoting(expandedVoting === voting.id ? null : voting.id)}
                      className="px-4 py-2 rounded-lg bg-muted text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors"
                    >
                      {expandedVoting === voting.id ? 'Hide' : 'Manage'}
                    </button>
                  </div>

                  {/* Expanded Content */}
                  {expandedVoting === voting.id && (
                    <div className="mt-6 pt-6 border-t border-border/50 space-y-4">
                      {/* Candidates List */}
                      <div>
                        <h4 className="font-semibold mb-3">Candidates</h4>
                        {voting.candidates.length === 0 ? (
                          <p className="text-sm text-muted-foreground mb-3">No candidates yet</p>
                        ) : (
                          <div className="space-y-2 mb-4">
                            {voting.candidates.map(candidate => {
                              const candidateVotes = db.votes.filter(
                                v => v.votingId === voting.id && v.candidateId === candidate.id
                              ).length;
                              return (
                                <div key={candidate.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                                  <div className="flex items-center gap-2">
                                    <span className="text-2xl">{candidate.image}</span>
                                    <div>
                                      <p className="font-semibold text-sm">{candidate.name}</p>
                                      <p className="text-xs text-muted-foreground">{candidate.description}</p>
                                    </div>
                                  </div>
                                  <span className="text-sm font-semibold">{candidateVotes} votes</span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Add Candidate Form */}
                      {voting.status !== 'ended' && (
                        <form onSubmit={(e) => {
                          e.preventDefault();
                          setCandidateForm(prev => ({ ...prev, votingId: voting.id }));
                          handleAddCandidate(e);
                        }} className="space-y-3 pt-4 border-t border-border/50">
                          <h4 className="font-semibold">Add Candidate</h4>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Candidate name"
                              value={candidateForm.name}
                              onChange={(e) => {
                                setCandidateForm({
                                  ...candidateForm,
                                  votingId: voting.id,
                                  name: e.target.value,
                                });
                              }}
                              className="flex-1 px-3 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                            />
                            <input
                              type="text"
                              placeholder="Emoji"
                              value={candidateForm.image}
                              onChange={(e) => {
                                setCandidateForm({
                                  ...candidateForm,
                                  votingId: voting.id,
                                  image: e.target.value,
                                });
                              }}
                              maxLength={2}
                              className="w-12 px-3 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm text-center"
                            />
                            <button
                              type="submit"
                              disabled={loading}
                              className="px-4 py-2 rounded-lg bg-accent/20 text-accent hover:bg-accent/30 disabled:opacity-50 transition-colors font-semibold text-sm"
                            >
                              + Add
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
