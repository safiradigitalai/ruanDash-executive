import { Zap } from 'lucide-react';

interface LightningParallaxProps {
  className?: string;
}

export function LightningParallax({ className }: LightningParallaxProps) {
  // Static lightning elements - no mouse interaction
  const lightningElements = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    delay: i * 0.8,
    scale: 0.4 + Math.random() * 0.6,
    opacity: 0.08 + Math.random() * 0.15,
    x: Math.random() * 100,
    y: Math.random() * 100,
    rotation: Math.random() * 360,
  }));

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden ${className}`} style={{ zIndex: 0 }}>
      {/* Static floating lightning */}
      {lightningElements.map((element) => (
        <div
          key={element.id}
          className="absolute animate-pulse"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            transform: `rotate(${element.rotation}deg) scale(${element.scale})`,
            opacity: element.opacity,
            animationDelay: `${element.delay}s`,
            animationDuration: `${4 + Math.random() * 3}s`,
          }}
        >
          <Zap 
            className="w-8 h-8 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.3)]" 
            fill="rgba(250,204,21,0.15)"
          />
        </div>
      ))}
      
      {/* Additional floating lightning with bounce animation */}
      {Array.from({ length: 4 }, (_, i) => (
        <div
          key={`floating-${i}`}
          className="absolute animate-bounce"
          style={{
            left: `${15 + i * 20}%`,
            top: `${25 + (i % 2) * 30}%`,
            animationDelay: `${i * 1.2}s`,
            animationDuration: `${5 + i * 0.8}s`,
          }}
        >
          <Zap 
            className="w-10 h-10 text-yellow-300 opacity-12 drop-shadow-[0_0_10px_rgba(250,204,21,0.2)]" 
            fill="rgba(250,204,21,0.08)"
          />
        </div>
      ))}
    </div>
  );
}