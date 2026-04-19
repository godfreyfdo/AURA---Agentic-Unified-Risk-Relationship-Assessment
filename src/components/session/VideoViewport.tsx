'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoViewportProps {
  showScanBox: boolean;
  scanLabel?: string;
  showLiveness: boolean;
  livenessStatus?: string;
}

export default function VideoViewport({ showScanBox, scanLabel, showLiveness, livenessStatus }: VideoViewportProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let stream: MediaStream | null = null;

    const initCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 1280, height: 720, facingMode: 'user' },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setCameraReady(true);
        }
      } catch {
        setError('Camera access denied. Demo will continue with placeholder.');
        setCameraReady(true);
      }
    };

    initCamera();

    return () => {
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      background: '#040812',
      borderRadius: '16px',
      overflow: 'hidden',
    }}>
      {/* Video feed */}
      {error ? (
        <div style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0d1829, #040812)',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>📷</div>
            <p style={{ color: '#64748b', fontSize: '14px' }}>Camera feed simulated</p>
          </div>
        </div>
      ) : (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scaleX(-1)',
          }}
        />
      )}

      {/* Scan lines overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(6, 182, 212, 0.02) 2px,
          rgba(6, 182, 212, 0.02) 4px
        )`,
        pointerEvents: 'none',
      }} />

      {/* Document scan box */}
      <AnimatePresence>
        {showScanBox && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '280px',
              height: '180px',
              border: '2px solid #06b6d4',
              borderRadius: '12px',
              boxShadow: '0 0 30px rgba(6, 182, 212, 0.3), inset 0 0 30px rgba(6, 182, 212, 0.05)',
            }}
          >
            {/* Corner markers */}
            {[
              { top: -2, left: -2, borderTop: '3px solid #10b981', borderLeft: '3px solid #10b981' },
              { top: -2, right: -2, borderTop: '3px solid #10b981', borderRight: '3px solid #10b981' },
              { bottom: -2, left: -2, borderBottom: '3px solid #10b981', borderLeft: '3px solid #10b981' },
              { bottom: -2, right: -2, borderBottom: '3px solid #10b981', borderRight: '3px solid #10b981' },
            ].map((style, i) => (
              <div key={i} style={{ position: 'absolute', width: '20px', height: '20px', ...style }} />
            ))}

            {/* Scanning line */}
            <motion.div
              animate={{ y: [0, 176, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #06b6d4, transparent)',
                boxShadow: '0 0 10px rgba(6, 182, 212, 0.5)',
              }}
            />

            {/* Label */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{
                position: 'absolute',
                bottom: -36,
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'rgba(6, 182, 212, 0.15)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
                borderRadius: '20px',
                padding: '4px 14px',
                fontSize: '11px',
                color: '#06b6d4',
                fontFamily: "'JetBrains Mono', monospace",
                whiteSpace: 'nowrap',
              }}
            >
              {scanLabel || 'Scanning document...'}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Liveness indicator */}
      <AnimatePresence>
        {showLiveness && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'absolute',
              top: '20px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '24px',
              padding: '8px 18px',
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#10b981',
              }}
            />
            <span style={{
              fontSize: '12px',
              fontWeight: 600,
              color: '#10b981',
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              {livenessStatus || 'LIVENESS: VERIFIED ✓'}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Face reticle */}
      {cameraReady && !showScanBox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          style={{
            position: 'absolute',
            top: '15%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '180px',
            height: '220px',
            border: '1px dashed rgba(6, 182, 212, 0.3)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Recording indicator */}
      <div style={{
        position: 'absolute',
        top: '16px',
        right: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        background: 'rgba(239, 68, 68, 0.15)',
        borderRadius: '20px',
        padding: '4px 12px',
      }}>
        <motion.div
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#ef4444',
          }}
        />
        <span style={{ fontSize: '11px', color: '#ef4444', fontWeight: 600 }}>REC</span>
      </div>

      {/* Encrypted badge */}
      <div style={{
        position: 'absolute',
        bottom: '16px',
        right: '16px',
        fontSize: '10px',
        color: '#64748b',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
      }}>
        🔒 E2EE · AES-256
      </div>
    </div>
  );
}
