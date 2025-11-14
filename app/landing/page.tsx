'use client';

import { useRouter } from 'next/navigation';
import { useTheme } from '@/components/theme-provider';
import { useState, useEffect } from 'react';

export default function LandingPage() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleGetStarted = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center">
                <span className="text-lg font-bold text-primary-foreground">V</span>
              </div>
              <span className="text-xl font-bold">DecentralVote</span>
            </div>
            <div className="flex items-center gap-4">
              {mounted && (
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? '☀️' : '🌙'}
                </button>
              )}
              <button
                onClick={handleGetStarted}
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all"
              >
                Launch App
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20">
              <span className="text-sm font-semibold text-secondary">Powered by Blockchain Technology</span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-balance">
              Decentralized Voting for the Future
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto text-balance">
              Secure, transparent, and censorship-resistant voting platform built on blockchain principles. Empower communities with true democratic participation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleGetStarted}
                className="px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all"
              >
                Get Started Free
              </button>
              <button className="px-8 py-4 rounded-lg border border-border hover:bg-muted/50 transition-all font-semibold">
                View Documentation
              </button>
            </div>
          </div>

          {/* Feature Preview Card */}
          <div className="mt-16 rounded-2xl bg-card border border-border/50 p-8 backdrop-blur-sm shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-2xl">🔒</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">End-to-End Encrypted</h3>
                <p className="text-muted-foreground">Your votes are protected with military-grade encryption</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Instant Verification</h3>
                <p className="text-muted-foreground">Real-time vote counting and blockchain verification</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <span className="text-2xl">🌐</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Fully Decentralized</h3>
                <p className="text-muted-foreground">No central authority, transparent governance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful Features for Every Need</h2>
            <p className="text-lg text-muted-foreground">Comprehensive tools to manage and participate in voting</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Admin Features */}
            <div className="rounded-xl bg-card border border-border/50 p-8 hover:border-primary/50 transition-all">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl">👨‍💼</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Admin Control</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Schedule and manage votings</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Add and remove candidates</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Monitor real-time voting statistics</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>View participation rates</span>
                </li>
              </ul>
            </div>

            {/* Voter Features */}
            <div className="rounded-xl bg-card border border-border/50 p-8 hover:border-accent/50 transition-all">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <span className="text-2xl">🗳️</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Voter Experience</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>Cast secure and anonymous votes</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>Track voting progress in real-time</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>View instant results and statistics</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>One vote per voting system</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Security You Can Trust</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Built on blockchain principles, DecentralVote ensures transparency and security at every step.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="text-2xl">🔐</span>
                  <div>
                    <h4 className="font-semibold mb-2">Immutable Records</h4>
                    <p className="text-muted-foreground">Votes are recorded permanently and cannot be altered</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="font-semibold mb-2">Verified Authenticity</h4>
                    <p className="text-muted-foreground">Only verified users can participate in voting</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-2xl">🛡️</span>
                  <div>
                    <h4 className="font-semibold mb-2">Privacy Protected</h4>
                    <p className="text-muted-foreground">Votes remain anonymous while maintaining integrity</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-card border border-border/50 p-8 backdrop-blur-sm">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-3xl">⛓️</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Blockchain Backed</h4>
                    <p className="text-sm text-muted-foreground">Ethereum-compatible infrastructure</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-3xl">🔑</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Key Management</h4>
                    <p className="text-sm text-muted-foreground">Secure authentication system</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Voting?</h2>
          <p className="text-xl text-muted-foreground mb-12">
            Join organizations around the world using DecentralVote for transparent, secure, and decentralized decision-making.
          </p>
          <button
            onClick={handleGetStarted}
            className="px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all text-lg"
          >
            Launch App Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-muted-foreground">
          <div className="flex items-center gap-2 mb-4 sm:mb-0">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center">
              <span className="text-xs font-bold text-primary-foreground">V</span>
            </div>
            <span className="font-semibold">DecentralVote</span>
          </div>
          <p className="text-sm">Web3-Enabled Decentralized Voting • Transparent • Secure • Trustless</p>
        </div>
      </footer>
    </div>
  );
}
