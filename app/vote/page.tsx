'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { sessionStore } from '@/lib/store';
import { db, updateVotingStatus, recordVote, getVoteResults } from '@/lib/auth';
import NavHeader from '@/components/nav-header';
import { BlockchainLoader } from '@/components/blockchain-loader';

export default function VotePage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [votings, setVotings] = useState<any[]>([]);
  const [selectedVoting, setSelectedVoting] = useState<string | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null);
  const [userVotes, setUserVotes] = useState<Set<string>>(new Set());
  const [voteResults, setVoteResults] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const user = sessionStore.getCurrentUser();
    if (!user) {
      router.push('/');
      return;
    }
    setCurrentUser(user);

    updateVotingStatus();
    setVotings([...db.votings]);

    const userVotedIn = new Set(
      db.votes
        .filter(v => v.userId === user.id)
        .map(v => v.votingId)
    );
    setUserVotes(userVotedIn);

    // Get initial results
    const results: Record<string, any> = {};
    db.votings.forEach(voting => {
      const votingResults = getVoteResults(voting.id);
      results[voting.id] = votingResults;
    });
    setVoteResults(results);
  }, [router]);

  const handleVote = async (votingId: string, candidateId: string) => {
    setLoading(true);
    setSuccessMessage('');

    await new Promise(resolve => setTimeout(resolve, 2500));

    try {
      if (userVotes.has(votingId)) {
        alert('You have already voted in this voting!');
        setLoading(false);
        return;
      }

      recordVote(votingId, currentUser.id, candidateId);
      
      setUserVotes(new Set([...userVotes, votingId]));
      setSuccessMessage('Vote recorded on blockchain! ✨');
      
      // Update results
      const results = getVoteResults(votingId);
      setVoteResults(prev => ({
        ...prev,
        [votingId]: results,
      }));

      setTimeout(() => setSuccessMessage(''), 3000);
      setSelectedCandidate(null);
      setLoading(false);
    } catch (error: any) {
      alert(error.message);
      setLoading(false);
    }
  };

  const getVotingStats = (votingId: string) => {
    const results = voteResults[votingId] || {};
    const totalVotes = Object.values(results).reduce((a: number, b: any) => a + b, 0) as number;
    return totalVotes;
  };

  return (
    <>
      <NavHeader />
      {loading && <BlockchainLoader />}
      
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">Active Votings</h1>
            <p className="text-muted-foreground max-w-2xl">
              Participate in decentralized governance. Each wallet can vote once per voting event.
            </p>
          </div>

          {successMessage && (
            <div className="mb-6 p-4 rounded-lg bg-accent/20 border border-accent/50 text-accent">
              {successMessage}
            </div>
          )}

          {/* Votings Grid */}
          {votings.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg mb-4">No votings available yet</p>
              <p className="text-sm text-muted-foreground">Check back soon for upcoming voting events!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {votings.map(voting => (
                <div
                  key={voting.id}
                  className="bg-card border border-border/50 rounded-xl p-6 hover:border-primary/30 transition-all group"
                >
                  {/* Status Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                      voting.status === 'active'
                        ? 'bg-accent/20 text-accent'
                        : voting.status === 'ended'
                        ? 'bg-destructive/20 text-destructive'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {voting.status === 'active' ? '🔴 LIVE' : voting.status === 'ended' ? '✓ ENDED' : '⏱️ SCHEDULED'}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {getVotingStats(voting.id)} votes
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-2">{voting.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{voting.description}</p>

                  {/* Candidates */}
                  <div className="space-y-3 mb-6">
                    {voting.candidates.map(candidate => {
                      const votes = voteResults[voting.id]?.[candidate.id] || 0;
                      const totalVotes = getVotingStats(voting.id) || 1;
                      const percentage = Math.round((votes / totalVotes) * 100);

                      return (
                        <div
                          key={candidate.id}
                          className={`p-4 rounded-lg border transition-all cursor-pointer ${
                            selectedCandidate === candidate.id && selectedVoting === voting.id
                              ? 'border-primary bg-primary/10'
                              : 'border-border/50 hover:border-primary/30 bg-card/50'
                          } ${userVotes.has(voting.id) ? 'opacity-50 cursor-not-allowed' : ''}`}
                          onClick={() => {
                            if (!userVotes.has(voting.id) && voting.status === 'active') {
                              setSelectedVoting(voting.id);
                              setSelectedCandidate(candidate.id);
                            }
                          }}
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-lg flex-shrink-0">
                              {candidate.image}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-sm">{candidate.name}</h4>
                              <p className="text-xs text-muted-foreground">{candidate.description}</p>
                              <div className="mt-2 flex items-center gap-2">
                                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-gradient-to-r from-primary to-accent transition-all"
                                    style={{ width: `${percentage || 0}%` }}
                                  />
                                </div>
                                <span className="text-xs text-muted-foreground font-medium">{votes}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Vote Button */}
                  {voting.status === 'active' ? (
                    <button
                      onClick={() => {
                        if (selectedCandidate && selectedVoting === voting.id) {
                          handleVote(voting.id, selectedCandidate);
                        }
                      }}
                      disabled={!selectedCandidate || selectedVoting !== voting.id || loading || userVotes.has(voting.id)}
                      className={`w-full py-2 rounded-lg font-semibold transition-all ${
                        userVotes.has(voting.id)
                          ? 'bg-muted text-muted-foreground cursor-not-allowed'
                          : selectedCandidate && selectedVoting === voting.id
                          ? 'bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-lg hover:shadow-primary/30'
                          : 'bg-muted text-muted-foreground cursor-not-allowed'
                      }`}
                    >
                      {loading ? 'Recording vote...' : userVotes.has(voting.id) ? 'Already Voted ✓' : 'Cast Vote'}
                    </button>
                  ) : (
                    <div className="w-full py-2 text-center text-sm text-muted-foreground">
                      {voting.status === 'scheduled' ? 'Voting Not Started' : 'Voting Ended'}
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
