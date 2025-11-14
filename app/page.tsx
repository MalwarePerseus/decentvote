'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { sessionStore } from '@/lib/store';
import { findUserByEmail, createUser, hashPassword, verifyPassword, db } from '@/lib/auth';
import { BlockchainLoader } from '@/components/blockchain-loader';

export default function Home() {
  const router = useRouter();
  const [showAuth, setShowAuth] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (sessionStore.isLoggedIn()) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      if (isLogin) {
        const user = findUserByEmail(email);
        if (!user || !verifyPassword(password, user.password)) {
          setError('Invalid email or password');
          setLoading(false);
          return;
        }

        const { password: _, ...userWithoutPassword } = user;
        sessionStore.setCurrentUser(userWithoutPassword);
        router.push(user.role === 'admin' ? '/admin' : '/vote');
      } else {
        const existingUser = findUserByEmail(email);
        if (existingUser) {
          setError('Email already registered');
          setLoading(false);
          return;
        }

        const newUser = createUser(email, password, 'user');
        const { password: _, ...userWithoutPassword } = newUser;
        sessionStore.setCurrentUser(userWithoutPassword);
        router.push('/vote');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      setLoading(false);
    }
  };

  if (!showAuth) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-bold mb-6">Welcome to DecentralVote</h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl">
            The secure, transparent voting platform powered by blockchain
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push('/landing')}
              className="px-8 py-4 rounded-lg bg-muted hover:bg-muted/80 transition-all font-semibold"
            >
              Learn More
            </button>
            <button
              onClick={() => setShowAuth(true)}
              className="px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all"
            >
              Continue to App
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      {loading && <BlockchainLoader />}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary via-secondary to-accent shadow-lg shadow-primary/50 flex items-center justify-center">
              <span className="text-2xl">⚡</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">DecentralVote</h1>
          <p className="text-muted-foreground">Web3-Enabled Decentralized Voting System</p>
        </div>

        <div className="bg-card border border-border/50 rounded-2xl p-8 backdrop-blur-sm shadow-2xl">
          <div className="flex gap-4 mb-8 bg-muted p-1 rounded-lg">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-md font-medium transition-all ${
                isLogin
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-md font-medium transition-all ${
                !isLogin
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@voting.eth"
                className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                required
              />
              {isLogin && email === '' && (
                <p className="text-xs text-muted-foreground mt-1">Demo: admin@voting.eth</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                required
              />
              {isLogin && password === '' && (
                <p className="text-xs text-muted-foreground mt-1">Demo: admin123</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-50"
            >
              {loading ? 'Verifying on blockchain...' : isLogin ? 'Login' : 'Create Account'}
            </button>
          </form>
        </div>

        <p className="text-center text-muted-foreground text-sm mt-8">
          Secured with Web3 Authentication • Non-custodial • Decentralized
        </p>
      </div>
    </div>
  );
}
