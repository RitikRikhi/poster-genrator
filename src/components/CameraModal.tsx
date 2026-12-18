import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  Check,
  RefreshCw,
  RotateCcw,
  SwitchCamera,
  X,
} from 'lucide-react';

interface CameraModalProps {
  onCapture: (file: File) => void;
  onClose: () => void;
  onFallbackToFileInput: () => void;
}

export function CameraModal({
  onCapture,
  onClose,
  onFallbackToFileInput,
}: CameraModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [isStarting, setIsStarting] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);
  const [capturedBlob, setCapturedBlob] = useState<Blob | null>(null);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const startCamera = useCallback(
    async (mode: 'user' | 'environment') => {
      stopStream();
      setIsStarting(true);
      setErrorMessage(null);

      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {
        setIsStarting(false);
        setErrorMessage(
          'Live camera preview is not supported in this browser. You can still open your device camera or choose a photo.'
        );
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: mode },
            width: { ideal: 1280 },
            height: { ideal: 1280 },
          },
          audio: false,
        });
        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
      } catch (err) {
        const domErr = err as DOMException | undefined;
        if (domErr?.name === 'NotAllowedError' || domErr?.name === 'PermissionDeniedError') {
          setErrorMessage(
            'Camera permission was denied. Please allow camera access in your browser settings or upload a photo from your device.'
          );
        } else if (domErr?.name === 'NotFoundError' || domErr?.name === 'DevicesNotFoundError') {
          setErrorMessage(
            'No camera was detected on this device. Please choose a photo from your gallery instead.'
          );
        } else {
          setErrorMessage(
            'Could not access the camera right now. Please try again or upload a photo from your device.'
          );
        }
      } finally {
        setIsStarting(false);
      }
    },
    [stopStream]
  );

  // Start camera on open / facingMode toggle; always release tracks on unmount
  useEffect(() => {
    if (!capturedUrl) {
      void startCamera(facingMode);
    }
    return () => stopStream();
  }, [facingMode, capturedUrl, startCamera, stopStream]);

  // Revoke preview URL on unmount
  useEffect(() => {
    return () => {
      if (capturedUrl) URL.revokeObjectURL(capturedUrl);
    };
  }, [capturedUrl]);

  // Close cleanly on Escape key
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        stopStream();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, stopStream]);

  const handleShutter = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Mirror front-camera selfies so the captured photo matches the preview
    if (facingMode === 'user') {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        stopStream();
        const previewUrl = URL.createObjectURL(blob);
        setCapturedBlob(blob);
        setCapturedUrl(previewUrl);
      },
      'image/jpeg',
      0.94
    );
  };

  const handleRetake = () => {
    if (capturedUrl) URL.revokeObjectURL(capturedUrl);
    setCapturedUrl(null);
    setCapturedBlob(null);
  };

  const handleUsePhoto = () => {
    if (!capturedBlob) return;
    const file = new File([capturedBlob], `yuvaan-selfie-${Date.now()}.jpg`, {
      type: 'image/jpeg',
    });
    stopStream();
    onCapture(file);
    onClose();
  };

  const handleSwitchCamera = () => {
    setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="camera-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          stopStream();
          onClose();
        }
      }}
    >
      <div className="yuvaan-card animate-fade-up w-full max-w-md overflow-hidden rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#7c294b]/45 px-5 py-3.5">
          <div>
            <p className="font-condensed text-[10px] font-semibold tracking-[0.12em] text-yuvaan-gold uppercase">
              Live Camera
            </p>
            <h3
              id="camera-modal-title"
              className="font-display text-base font-semibold text-yuvaan-ivory"
            >
              {capturedUrl ? 'Preview Your Selfie' : 'Click Your Selfie'}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => {
              stopStream();
              onClose();
            }}
            aria-label="Close camera"
            className="cursor-pointer rounded-lg p-1.5 text-[#cfaab5] transition-colors hover:bg-[#3f0a1f] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Viewport */}
        <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-[#120107]">
          {errorMessage ? (
            <div className="flex flex-col items-center justify-center px-6 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-rose-950/60 text-rose-300 ring-1 ring-rose-400/35">
                <Camera className="h-6 w-6" />
              </div>
              <p className="font-sans text-sm font-medium text-yuvaan-ivory">
                Camera Unavailable
              </p>
              <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#cfaab5]">
                {errorMessage}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => void startCamera(facingMode)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#7c294b]/70 bg-[#2e0616] px-3.5 py-2 font-sans text-xs font-semibold text-yuvaan-ivory transition-colors hover:bg-[#3e091f]"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Try Again
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopStream();
                    onClose();
                    onFallbackToFileInput();
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#f48c25] to-[#f7a928] px-3.5 py-2 font-sans text-xs font-semibold text-[#1a0001]"
                >
                  Open Device Camera / Files
                </button>
              </div>
            </div>
          ) : capturedUrl ? (
            <img
              src={capturedUrl}
              alt="Captured selfie preview"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <>
              <video
                ref={videoRef}
                playsInline
                muted
                autoPlay
                className={`h-full w-full object-cover ${
                  facingMode === 'user' ? 'scale-x-[-1]' : ''
                }`}
              />

              {/* Subtle Octagonal Framing Guide matching the official pass slot */}
              {!isStarting && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center p-9"
                >
                  <div
                    className="h-full w-full border-2 border-dashed border-white/65 shadow-[0_0_0_9999px_rgba(18,1,7,0.42)]"
                    style={{
                      clipPath:
                        'polygon(11% 0, 89% 0, 100% 9%, 100% 91%, 89% 100%, 11% 100%, 0 91%, 0 9%)',
                    }}
                  />
                </div>
              )}

              {isStarting && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#120107]/90">
                  <div className="h-7 w-7 animate-spin rounded-full border-2 border-yuvaan-gold/30 border-t-yuvaan-gold" />
                  <p className="font-sans text-xs text-[#d7bcc5]">
                    Starting camera…
                  </p>
                </div>
              )}

              {!isStarting && (
                <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/55 px-3 py-1 font-sans text-[11px] font-medium text-white/90 backdrop-blur-xs">
                  Center your face inside the frame
                </span>
              )}
            </>
          )}
        </div>

        {/* Footer Controls */}
        {!errorMessage && (
          <div className="flex items-center justify-center gap-3 border-t border-[#7c294b]/45 bg-[#1b020b] px-5 py-4">
            {capturedUrl ? (
              <>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#7c294b]/70 bg-[#2c0615] px-4 py-3 font-sans text-sm font-semibold text-yuvaan-ivory transition-colors hover:bg-[#3f091e]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Retake
                </button>
                <button
                  type="button"
                  onClick={handleUsePhoto}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f48c25] to-[#f7a928] px-4 py-3 font-sans text-sm font-semibold text-[#1a0001] shadow-[0_8px_20px_-8px_rgba(244,140,37,0.65)] transition-all hover:brightness-105"
                >
                  <Check className="h-4 w-4" />
                  Use Photo
                </button>
              </>
            ) : (
              <div className="flex w-full items-center justify-between">
                <button
                  type="button"
                  onClick={handleSwitchCamera}
                  disabled={isStarting}
                  aria-label="Switch front or back camera"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#7c294b]/60 bg-[#2a0513] px-3 py-2.5 font-sans text-xs font-semibold text-[#e6cbd4] transition-colors hover:border-yuvaan-gold/45 hover:text-white disabled:opacity-40"
                >
                  <SwitchCamera className="h-4 w-4" />
                  Flip
                </button>

                <button
                  type="button"
                  onClick={handleShutter}
                  disabled={isStarting}
                  aria-label="Capture selfie"
                  className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#a5134d] via-[#cc225d] to-[#f48c25] p-[3px] shadow-[0_8px_24px_-6px_rgba(216,43,120,0.7)] transition-transform active:scale-95 disabled:opacity-40"
                >
                  <span className="flex h-full w-full items-center justify-center rounded-full bg-white text-[#640233]">
                    <Camera className="h-5 w-5" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    stopStream();
                    onClose();
                  }}
                  className="cursor-pointer rounded-xl px-3 py-2.5 font-sans text-xs font-semibold text-[#cfaab5] transition-colors hover:text-white"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
