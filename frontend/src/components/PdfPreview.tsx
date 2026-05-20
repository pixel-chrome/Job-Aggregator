import { useEffect, useState, useRef } from 'react';
import type { ReactNode } from 'react';
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist';

// Use a worker from the pdfjs-dist package. Vite will resolve this path.
// The exact path may vary between versions; this works with modern pdfjs-dist bundles.
try {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.js', import.meta.url).toString();
} catch {
  // ignore - failing to set workerSrc will fall back to built-in fallback
}

interface Props {
  blobUrl: string | null;
  className?: string;
  alt?: string;
  children?: ReactNode;
}

export default function PdfPreview({ blobUrl, className, alt = 'PDF preview' }: Props) {
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let clearFrame: number | null = null;
    if (!blobUrl) {
      // ensure we clear state when there's no blob, schedule via rAF to avoid
      // synchronous setState inside effect bodies
      clearFrame = requestAnimationFrame(() => {
        setImgSrc(null);
        setError(null);
      });
      return () => {
        cancelled = true;
        if (clearFrame) cancelAnimationFrame(clearFrame);
      };
    }

    // we'll observe resize events later with a named observer (ro2)

    const load = async () => {
      try {
        // If blob: URL is provided, fetch its data and pass ArrayBuffer to pdfjs to avoid XHR status=0 warnings.
  // pdfjs types are dynamic here; use unknown and narrow where required
  let loadingTask: unknown;
        if (blobUrl.startsWith('blob:')) {
          const resp = await fetch(blobUrl);
          const ab = await resp.arrayBuffer();
          loadingTask = getDocument({ data: new Uint8Array(ab) });
        } else {
          loadingTask = getDocument(blobUrl);
        }
  const pdf = await (loadingTask as { promise: Promise<unknown> }).promise;
  const page = await (pdf as { getPage(pageNumber: number): Promise<any> }).getPage(1);

        // A4 ratio in points is 595 x 842 (approx at 72dpi). We'll compute scale to fit container width.
        const viewportUnscaled = page.getViewport({ scale: 1 });

        const computeAndRender = async (width: number) => {
          const desiredWidth = Math.max(1, Math.floor(width * (window.devicePixelRatio || 1)));
          const scale = desiredWidth / viewportUnscaled.width;
          const viewport = page.getViewport({ scale });

          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);

          const renderContext = {
            canvasContext: context as CanvasRenderingContext2D,
            viewport,
          };

          await page.render(renderContext).promise;

          if (cancelled) return;
          const dataUrl = canvas.toDataURL('image/png');
          // schedule to avoid synchronous setState inside render/effect transitions
          requestAnimationFrame(() => {
            if (!cancelled) setImgSrc(dataUrl);
          });
        };

        // initial render based on current container width
        if (containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect();
          if (rect.width) await computeAndRender(rect.width);
        }

        // subscribe to changes
        const handleResize = () => {
          if (!containerRef.current) return;
          const w = containerRef.current.getBoundingClientRect().width;
          computeAndRender(w).catch(() => {});
        };

        window.addEventListener('resize', handleResize);

        // also react to ResizeObserver updates
        const roCallback = (entries: ResizeObserverEntry[]) => {
          for (const entry of entries) {
            const w = Math.floor(entry.contentRect.width);
            computeAndRender(w).catch(() => {});
          }
        };

        // nothing to disconnect here (we'll use ro2 below)

        const ro2 = new ResizeObserver(roCallback);
        if (containerRef.current) ro2.observe(containerRef.current);

        // cleanup
        return () => {
          cancelled = true;
          window.removeEventListener('resize', handleResize);
          ro2.disconnect();
          requestAnimationFrame(() => {
            /* clear image on unmount */
            setImgSrc(null);
          });
        };
      } catch (e) {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : 'Impossible de rendre le PDF.');
      }
    };

    load();

    // cleanup if useEffect re-runs
    return () => {
      setImgSrc(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blobUrl]);

  if (!blobUrl) return <div ref={containerRef} className={className} />;

  return (
    <div ref={containerRef} className={className}>
      {error && (
        <div className="p-4 text-sm text-red-400">{error}</div>
      )}
      {imgSrc ? (
        <img src={imgSrc} alt={alt} className="w-full h-auto select-none" />
      ) : (
        <div className="flex w-full items-center justify-center bg-white/5 text-white/50" style={{ minHeight: 400 }}>Chargement...</div>
      )}
    </div>
  );
}
