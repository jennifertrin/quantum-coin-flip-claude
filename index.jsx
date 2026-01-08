import React, { useState, useCallback, useEffect } from 'react';

// ============================================================================
// QUANTUM COIN FLIP SIMULATOR
// A fun, visual coin-flipper that demonstrates quantum superposition
// ============================================================================

export default function QuantumCoinFlipper() {
  // Quantum state
  const [alpha, setAlpha] = useState(1); // |0⟩ = Heads
  const [beta, setBeta] = useState(0);   // |1⟩ = Tails
  const [result, setResult] = useState(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipRotation, setFlipRotation] = useState(0);
  
  // Statistics
  const [quantumStats, setQuantumStats] = useState({ heads: 0, tails: 0 });
  const [classicalStats, setClassicalStats] = useState({ heads: 0, tails: 0 });
  const [mode, setMode] = useState('quantum'); // 'quantum' or 'classical'

  const probHeads = alpha * alpha;
  const probTails = beta * beta;
  const inSuperposition = probHeads > 0.01 && probTails > 0.01;

  // Flip animation
  useEffect(() => {
    if (isFlipping) {
      const interval = setInterval(() => {
        setFlipRotation(r => r + 30);
      }, 20);
      return () => clearInterval(interval);
    }
  }, [isFlipping]);

  // Apply Hadamard gate - creates superposition
  const applyHadamard = useCallback(() => {
    const sqrt2 = Math.SQRT2;
    const newAlpha = (alpha + beta) / sqrt2;
    const newBeta = (alpha - beta) / sqrt2;
    setAlpha(newAlpha);
    setBeta(newBeta);
    setResult(null);
  }, [alpha, beta]);

  // Initialize to |0⟩
  const reset = useCallback(() => {
    setAlpha(1);
    setBeta(0);
    setResult(null);
    setFlipRotation(0);
  }, []);

  // Quantum flip: Hadamard then measure
  const quantumFlip = useCallback(() => {
    if (isFlipping) return;
    
    setIsFlipping(true);
    setResult(null);
    
    // Apply Hadamard first
    setAlpha(Math.SQRT1_2);
    setBeta(Math.SQRT1_2);

    // Animate flip
    setTimeout(() => {
      // Collapse based on quantum probability (50/50 after Hadamard)
      const isHeads = Math.random() < 0.5;
      setResult(isHeads ? 'heads' : 'tails');
      setAlpha(isHeads ? 1 : 0);
      setBeta(isHeads ? 0 : 1);
      setQuantumStats(prev => ({
        heads: prev.heads + (isHeads ? 1 : 0),
        tails: prev.tails + (isHeads ? 0 : 1),
      }));
      setIsFlipping(false);
      setFlipRotation(isHeads ? 0 : 180);
    }, 1200);
  }, [isFlipping]);

  // Classical flip: just random
  const classicalFlip = useCallback(() => {
    if (isFlipping) return;
    
    setIsFlipping(true);
    setResult(null);
    setAlpha(1);
    setBeta(0);

    setTimeout(() => {
      const isHeads = Math.random() < 0.5;
      setResult(isHeads ? 'heads' : 'tails');
      setClassicalStats(prev => ({
        heads: prev.heads + (isHeads ? 1 : 0),
        tails: prev.tails + (isHeads ? 0 : 1),
      }));
      setIsFlipping(false);
      setFlipRotation(isHeads ? 0 : 180);
    }, 1200);
  }, [isFlipping]);

  // Run multiple trials
  const runTrials = useCallback((count) => {
    let qh = 0, qt = 0, ch = 0, ct = 0;
    for (let i = 0; i < count; i++) {
      if (Math.random() < 0.5) qh++; else qt++;
      if (Math.random() < 0.5) ch++; else ct++;
    }
    setQuantumStats(prev => ({ heads: prev.heads + qh, tails: prev.tails + qt }));
    setClassicalStats(prev => ({ heads: prev.heads + ch, tails: prev.tails + ct }));
  }, []);

  const clearStats = () => {
    setQuantumStats({ heads: 0, tails: 0 });
    setClassicalStats({ heads: 0, tails: 0 });
    reset();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #0f0f1a 100%)',
      color: '#fff',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>
      {/* Header */}
      <h1 style={{ 
        fontSize: 28, 
        fontWeight: 700, 
        marginBottom: 8,
        background: 'linear-gradient(90deg, #6366f1, #a855f7)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}>
        Quantum Coin Flip
      </h1>
      <p style={{ color: '#666', fontSize: 14, marginBottom: 32 }}>
        Experience the difference between quantum and classical randomness
      </p>

      {/* Mode Toggle */}
      <div style={{
        display: 'flex',
        gap: 4,
        padding: 4,
        backgroundColor: '#1a1a2e',
        borderRadius: 12,
        marginBottom: 32,
      }}>
        <button
          onClick={() => { setMode('quantum'); reset(); }}
          style={{
            padding: '10px 24px',
            fontSize: 14,
            fontWeight: 600,
            border: 'none',
            borderRadius: 10,
            cursor: 'pointer',
            backgroundColor: mode === 'quantum' ? '#6366f1' : 'transparent',
            color: mode === 'quantum' ? '#fff' : '#666',
            transition: 'all 0.2s',
          }}
        >
          ⚛️ Quantum
        </button>
        <button
          onClick={() => { setMode('classical'); reset(); }}
          style={{
            padding: '10px 24px',
            fontSize: 14,
            fontWeight: 600,
            border: 'none',
            borderRadius: 10,
            cursor: 'pointer',
            backgroundColor: mode === 'classical' ? '#666' : 'transparent',
            color: mode === 'classical' ? '#fff' : '#666',
            transition: 'all 0.2s',
          }}
        >
          🎲 Classical
        </button>
      </div>

      {/* Coin */}
      <div style={{
        perspective: '1000px',
        marginBottom: 24,
      }}>
        <div style={{
          width: 180,
          height: 180,
          position: 'relative',
          transformStyle: 'preserve-3d',
          transform: `rotateX(${isFlipping ? flipRotation : (result === 'tails' ? 180 : 0)}deg)`,
          transition: isFlipping ? 'none' : 'transform 0.3s ease-out',
          animation: isFlipping ? 'none' : undefined,
        }}>
          {/* Heads side */}
          <div style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            backfaceVisibility: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            background: inSuperposition && mode === 'quantum' && !isFlipping
              ? 'linear-gradient(135deg, #22c55e 0%, #6366f1 50%, #ef4444 100%)'
              : 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
            boxShadow: inSuperposition && mode === 'quantum' && !isFlipping
              ? '0 0 40px rgba(99, 102, 241, 0.6), inset 0 0 30px rgba(255,255,255,0.2)'
              : '0 8px 32px rgba(0,0,0,0.4), inset 0 0 30px rgba(255,255,255,0.2)',
            border: '4px solid rgba(255,255,255,0.3)',
          }}>
            {inSuperposition && mode === 'quantum' && !isFlipping ? (
              <>
                <div style={{ fontSize: 36, marginBottom: 4 }}>⚛️</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                  SUPERPOSITION
                </div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>
                  Both states at once
                </div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 48, marginBottom: 4 }}>👑</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                  HEADS
                </div>
              </>
            )}
          </div>
          
          {/* Tails side */}
          <div style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            backfaceVisibility: 'hidden',
            transform: 'rotateX(180deg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.4), inset 0 0 30px rgba(255,255,255,0.2)',
            border: '4px solid rgba(255,255,255,0.3)',
          }}>
            <div style={{ fontSize: 48, marginBottom: 4 }}>🦅</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
              TAILS
            </div>
          </div>
        </div>
      </div>

      {/* Probability Display (Quantum mode only) */}
      {mode === 'quantum' && !isFlipping && (
        <div style={{
          display: 'flex',
          gap: 32,
          marginBottom: 24,
          padding: '12px 24px',
          backgroundColor: 'rgba(255,255,255,0.05)',
          borderRadius: 12,
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#22c55e' }}>
              {Math.round(probHeads * 100)}%
            </div>
            <div style={{ fontSize: 11, color: '#666' }}>Heads</div>
          </div>
          <div style={{ width: 1, backgroundColor: '#333' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#ef4444' }}>
              {Math.round(probTails * 100)}%
            </div>
            <div style={{ fontSize: 11, color: '#666' }}>Tails</div>
          </div>
        </div>
      )}

      {/* Result */}
      {result && !isFlipping && (
        <div style={{
          fontSize: 14,
          color: result === 'heads' ? '#22c55e' : '#ef4444',
          marginBottom: 16,
          fontWeight: 600,
        }}>
          {mode === 'quantum' ? '🔬 Collapsed to: ' : '🎲 Result: '}
          {result.toUpperCase()}
        </div>
      )}

      {/* Flip Button */}
      <button
        onClick={mode === 'quantum' ? quantumFlip : classicalFlip}
        disabled={isFlipping}
        style={{
          padding: '16px 48px',
          fontSize: 18,
          fontWeight: 700,
          border: 'none',
          borderRadius: 16,
          cursor: isFlipping ? 'not-allowed' : 'pointer',
          background: mode === 'quantum' 
            ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
            : 'linear-gradient(135deg, #666, #888)',
          color: '#fff',
          boxShadow: '0 4px 20px rgba(99, 102, 241, 0.4)',
          transform: isFlipping ? 'scale(0.95)' : 'scale(1)',
          transition: 'transform 0.2s',
          marginBottom: 16,
        }}
      >
        {isFlipping ? '✨ Flipping...' : '🪙 FLIP'}
      </button>

      {/* Quantum Controls */}
      {mode === 'quantum' && !isFlipping && (
        <div style={{
          display: 'flex',
          gap: 8,
          marginBottom: 32,
        }}>
          <button onClick={reset} style={smallBtnStyle}>
            Reset |0⟩
          </button>
          <button onClick={applyHadamard} style={{...smallBtnStyle, backgroundColor: '#6366f1', color: '#fff'}}>
            Hadamard (H)
          </button>
        </div>
      )}

      {/* Info Box */}
      <div style={{
        maxWidth: 400,
        padding: 16,
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        border: '1px solid rgba(99, 102, 241, 0.3)',
        borderRadius: 12,
        marginBottom: 32,
        fontSize: 13,
        lineHeight: 1.6,
        color: '#888',
      }}>
        {mode === 'quantum' ? (
          <>
            <strong style={{ color: '#a855f7' }}>⚛️ Quantum Mode:</strong> The coin enters{' '}
            <strong style={{ color: '#6366f1' }}>superposition</strong> — existing as both Heads AND Tails 
            simultaneously. Measurement <strong style={{ color: '#f59e0b' }}>collapses</strong> the state 
            to a definite outcome.
          </>
        ) : (
          <>
            <strong style={{ color: '#888' }}>🎲 Classical Mode:</strong> A regular coin flip. The result is 
            predetermined by physics — we just don't know it until we look. No superposition, no collapse.
          </>
        )}
      </div>

      {/* Statistics */}
      <div style={{
        display: 'flex',
        gap: 24,
        marginBottom: 24,
      }}>
        <StatsCard 
          title="Quantum" 
          stats={quantumStats} 
          color="#6366f1"
          icon="⚛️"
        />
        <StatsCard 
          title="Classical" 
          stats={classicalStats} 
          color="#666"
          icon="🎲"
        />
      </div>

      {/* Batch Trials */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button onClick={() => runTrials(10)} style={smallBtnStyle}>+10 trials</button>
        <button onClick={() => runTrials(100)} style={smallBtnStyle}>+100</button>
        <button onClick={() => runTrials(1000)} style={smallBtnStyle}>+1000</button>
        <button onClick={clearStats} style={{...smallBtnStyle, color: '#888'}}>Clear</button>
      </div>

      {(quantumStats.heads + quantumStats.tails > 0) && (
        <p style={{ fontSize: 12, color: '#555', textAlign: 'center', maxWidth: 400 }}>
          Both converge to ~50/50, but quantum coins are <em>genuinely undetermined</em> until 
          measured, while classical coins have predetermined outcomes.
        </p>
      )}
    </div>
  );
}

// Stats Card Component
function StatsCard({ title, stats, color, icon }) {
  const total = stats.heads + stats.tails;
  const headsPercent = total > 0 ? (stats.heads / total * 100).toFixed(1) : 0;
  const tailsPercent = total > 0 ? (stats.tails / total * 100).toFixed(1) : 0;

  return (
    <div style={{
      padding: 16,
      backgroundColor: 'rgba(255,255,255,0.03)',
      border: `1px solid ${color}33`,
      borderRadius: 12,
      minWidth: 140,
    }}>
      <div style={{ fontSize: 12, color, fontWeight: 600, marginBottom: 12 }}>
        {icon} {title}
      </div>
      {total === 0 ? (
        <div style={{ fontSize: 12, color: '#444' }}>No flips yet</div>
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ color: '#22c55e', fontSize: 13 }}>H: {stats.heads}</span>
            <span style={{ color: '#666', fontSize: 12 }}>{headsPercent}%</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#ef4444', fontSize: 13 }}>T: {stats.tails}</span>
            <span style={{ color: '#666', fontSize: 12 }}>{tailsPercent}%</span>
          </div>
          <div style={{ 
            marginTop: 8, 
            height: 4, 
            backgroundColor: '#ef4444', 
            borderRadius: 2,
            overflow: 'hidden',
          }}>
            <div style={{
              width: `${headsPercent}%`,
              height: '100%',
              backgroundColor: '#22c55e',
            }} />
          </div>
        </>
      )}
    </div>
  );
}

const smallBtnStyle = {
  padding: '8px 14px',
  fontSize: 12,
  fontWeight: 500,
  backgroundColor: '#1a1a2e',
  color: '#aaa',
  border: '1px solid #333',
  borderRadius: 8,
  cursor: 'pointer',
};
