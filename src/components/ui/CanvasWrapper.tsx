import React, { Component, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

interface CanvasWrapperProps {
  children: React.ReactNode;
  camera?: { position: [number, number, number]; fov?: number };
  className?: string;
  fallbackTitle?: string;
}

export function CanvasWrapper({
  children,
  camera = { position: [2.8, 1.9, 3.6], fov: 38 },
  className = '',
  fallbackTitle = 'MuteMatrix Conceptual Assembly',
}: CanvasWrapperProps) {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(checkWebGLSupport());
  }, []);

  const fallbackUI = (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#EBEAE4] border border-[#DEDFD8] p-8 text-center">
      <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#737873] mb-2">
        2D Architectural Fallback
      </div>
      <div className="font-heading text-lg font-medium text-[#282C2A] mb-2">
        {fallbackTitle}
      </div>
      <p className="text-sm text-[#737873] max-w-sm">
        Interactive 3D rendering requires WebGL. All engineering specifications,
        configuration controls, and technical drawings remain available below.
      </p>
    </div>
  );

  if (!supported) {
    return <div className={className}>{fallbackUI}</div>;
  }

  return (
    <div className={`relative ${className}`}>
      <WebGLErrorBoundary fallback={fallbackUI}>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: camera.position, fov: camera.fov ?? 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.75} color="#FCFCF9" />
          <directionalLight
            position={[4, 6, 5]}
            intensity={1.15}
            color="#FFFDF8"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[-4, -2, -3]} intensity={0.35} color="#EBEAE4" />
          {children}
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
