'use client';

export function BlockchainLoader() {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-card border border-border/50 rounded-2xl p-8 max-w-sm">
        <div className="space-y-6">
          {/* Animated blocks */}
          <div className="flex justify-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-primary animate-bounce" style={{ animationDelay: '0s' }} />
            <div className="w-3 h-3 rounded-sm bg-accent animate-bounce" style={{ animationDelay: '0.2s' }} />
            <div className="w-3 h-3 rounded-sm bg-secondary animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>

          {/* Status text */}
          <div className="text-center space-y-2">
            <h3 className="text-lg font-semibold text-foreground">Processing on blockchain...</h3>
            <p className="text-sm text-muted-foreground">Verifying transaction</p>
          </div>

          {/* Progress bar animation */}
          <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary via-accent to-secondary rounded-full"
              style={{
                animation: 'shimmer 2s infinite',
              }}
            />
          </div>

          {/* Loading steps */}
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-accent/30 border border-accent flex items-center justify-center text-accent">
                ✓
              </div>
              <span className="text-muted-foreground">Validating</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border border-primary/50 animate-spin flex items-center justify-center" />
              <span className="text-muted-foreground">Recording</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border border-muted" />
              <span className="text-muted-foreground">Finalizing</span>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes shimmer {
            0% {
              transform: translateX(-100%);
            }
            50% {
              transform: translateX(100%);
            }
            100% {
              transform: translateX(-100%);
            }
          }
        `}</style>
      </div>
    </div>
  );
}
