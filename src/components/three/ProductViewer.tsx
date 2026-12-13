import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { Box, Image, RotateCcw, TriangleAlert } from 'lucide-react';
import { trackEvent } from '@/lib/data';
import { resolveVariant } from './variants';

const Model3DViewer = lazy(() => import('./Model3DViewer'));

export const MODEL_OPTIONS = [
  { value: 'none', label: 'No 3D model (image only)' },
  { value: 'chair', label: 'Chair' },
  { value: 'table', label: 'Table' },
  { value: 'console', label: 'Console / sideboard' },
  { value: 'lamp', label: 'Floor lamp' },
  { value: 'speaker', label: 'Speaker' },
  { value: 'headphones', label: 'Headphones' },
  { value: 'vase', label: 'Vase' },
] as const;

interface ProductViewerProps {
  modelKind: string;
  productName: string;
  productSlug?: string;
  imageUrl: string;
}

interface BoundaryState {
  failed: boolean;
}

class ViewerErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn('3D viewer failed, falling back to photo:', error);
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-ink-100 p-6 text-center">
          <TriangleAlert className="h-6 w-6 text-amber-600" />
          <p className="text-sm text-ink-600">
            The 3D view could not start on this device. Please use the photo view.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function useWebXRSupported(): boolean | null {
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => {
    const xr = (navigator as Navigator & { xr?: { isSessionSupported: (mode: string) => Promise<boolean> } }).xr;
    if (!xr?.isSessionSupported) {
      setSupported(false);
      return;
    }
    xr.isSessionSupported('immersive-vr')
      .then((ok) => setSupported(ok))
      .catch(() => setSupported(false));
  }, []);
  return supported;
}

function ViewerSkeleton() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-ink-100">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-ink-200 border-t-brass-500" />
    </div>
  );
}

function PhotoView({ imageUrl, productName }: { imageUrl: string; productName: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-ink-100">
      <img src={imageUrl} alt={productName} className="h-full w-full object-cover" loading="lazy" />
      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-ink-900/70 px-3 py-1.5 text-xs text-ink-50 backdrop-blur">
        <Image className="h-3.5 w-3.5" />
        Photographic view
      </div>
    </div>
  );
}

export default function ProductViewer({ modelKind, productName, productSlug, imageUrl }: ProductViewerProps) {
  const [show3D, setShow3D] = useState(true);
  const xrSupported = useWebXRSupported();

  useEffect(() => {
    setShow3D(true);
  }, [modelKind, productName]);

  useEffect(() => {
    if (modelKind !== 'none' && show3D) {
      trackEvent(null, 'viewer_open');
    }
  }, [modelKind, show3D]);

  if (modelKind === 'none' || !show3D) {
    return <PhotoView imageUrl={imageUrl} productName={productName} />;
  }

  const variant = resolveVariant(productSlug, modelKind);

  return (
    <div className="relative h-full w-full bg-ink-100">
      <ViewerErrorBoundary>
        <Suspense fallback={<ViewerSkeleton />}>
          <Model3DViewer modelKind={modelKind} variant={variant} />
        </Suspense>
      </ViewerErrorBoundary>
      <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-ink-900/70 px-3 py-1.5 text-xs text-ink-50 backdrop-blur">
        <Box className="h-3.5 w-3.5" />
        Drag to rotate - scroll or pinch to zoom
      </div>
      {xrSupported === false && (
        <div className="pointer-events-none absolute right-3 top-3 rounded-full bg-ink-900/70 px-3 py-1.5 text-xs text-ink-50 backdrop-blur">
          VR headset not detected - interactive view shown
        </div>
      )}
      <button
        type="button"
        onClick={() => setShow3D(false)}
        className="absolute bottom-3 left-3 z-10 rounded-full bg-white/90 px-3.5 py-2 text-xs font-medium text-ink-700 shadow backdrop-blur transition hover:bg-white"
      >
        View photo instead
      </button>
    </div>
  );
}
