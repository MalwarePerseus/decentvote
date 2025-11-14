// In-memory authentication system with SQLite-like structure
export interface User {
  id: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
  walletAddress: string;
  createdAt: Date;
}

export interface Candidate {
  id: string;
  name: string;
  description: string;
  image: string;
  votingId: string;
  createdAt: Date;
}

export interface Voting {
  id: string;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  candidates: Candidate[];
  status: 'scheduled' | 'active' | 'ended';
  createdBy: string;
  createdAt: Date;
}

export interface Vote {
  id: string;
  votingId: string;
  userId: string;
  candidateId: string;
  timestamp: Date;
}

// In-memory storage
let users: User[] = [
  {
    id: '1',
    email: 'admin@voting.eth',
    password: hashPassword('admin123'), // Hash the password so it matches during login
    role: 'admin',
    walletAddress: '0x1234567890123456789012345678901234567890',
    createdAt: new Date(),
  },
];

let votings: Voting[] = [];
let votes: Vote[] = [];

export const db = {
  users,
  votings,
  votes,
};

export function hashPassword(password: string): string {
  return btoa(password);
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

export function createUser(email: string, password: string, role: 'admin' | 'user' = 'user'): User {
  const user: User = {
    id: Math.random().toString(36).substr(2, 9),
    email,
    password: hashPassword(password),
    role,
    walletAddress: `0x${Math.random().toString(16).substr(2, 40)}`,
    createdAt: new Date(),
  };
  users.push(user);
  return user;
}

export function findUserByEmail(email: string): User | undefined {
  return users.find(u => u.email === email);
}

export function findUserById(id: string): User | undefined {
  return users.find(u => u.id === id);
}

export function createVoting(title: string, description: string, startDate: Date, endDate: Date, createdBy: string): Voting {
  const voting: Voting = {
    id: Math.random().toString(36).substr(2, 9),
    title,
    description,
    startDate,
    endDate,
    candidates: [],
    status: 'scheduled',
    createdBy,
    createdAt: new Date(),
  };
  votings.push(voting);
  return voting;
}

export function addCandidate(votingId: string, name: string, description: string, image: string): Candidate {
  const voting = votings.find(v => v.id === votingId);
  if (!voting) throw new Error('Voting not found');

  const candidate: Candidate = {
    id: Math.random().toString(36).substr(2, 9),
    name,
    description,
    image,
    votingId,
    createdAt: new Date(),
  };

  voting.candidates.push(candidate);
  return candidate;
}

export function recordVote(votingId: string, userId: string, candidateId: string): Vote {
  // Check if user already voted in this voting
  if (votes.some(v => v.votingId === votingId && v.userId === userId)) {
    throw new Error('User already voted in this voting');
  }

  const vote: Vote = {
    id: Math.random().toString(36).substr(2, 9),
    votingId,
    userId,
    candidateId,
    timestamp: new Date(),
  };

  votes.push(vote);
  return vote;
}

export function getVoteResults(votingId: string) {
  const voting = votings.find(v => v.id === votingId);
  if (!voting) return {};

  const results: Record<string, number> = {};
  voting.candidates.forEach(c => {
    results[c.id] = votes.filter(v => v.votingId === votingId && v.candidateId === c.id).length;
  });

  return results;
}

export function updateVotingStatus() {
  const now = new Date();
  votings.forEach(v => {
    if (now < v.startDate) {
      v.status = 'scheduled';
    } else if (now >= v.startDate && now < v.endDate) {
      v.status = 'active';
    } else {
      v.status = 'ended';
    }
  });
}
