import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ZoomIn, ZoomOut, RotateCcw, Loader2, Download, FileWarning } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfCanvasViewerProps {
  pdfUrl: string;
  fallbackDriveUrl?: string;
  driveDownloadUrl?: string;
  lang: 'en' | 'ar';
  refreshNonce?: number;
}

export const PdfCanvasViewer: React.FC<PdfCanvasViewerProps> = ({
  pdfUrl,
  fallbackDriveUrl,
  driveDownloadUrl,
  lang,
  refreshNonce = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [scale, setScale] = useState<number>(1.15);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [renderedCount, setRenderedCount] = useState<number>(0);

  // Load PDF binary from our fast cached /api/cv-pdf endpoint
  useEffect(() => {
    let cancelled = false;
    let loadedTask: pdfjsLib.PDFDocumentLoadingTask | null = null;

    setLoading(true);
    setError(false);
    setNumPages(0);
    setRenderedCount(0);
    setPdfDoc(null);

    const loadPdf = async () => {
      try {
        const res = await fetch(pdfUrl, { cache: refreshNonce > 0 ? 'no-store' : 'default' });
        if (!res.ok) {
          throw new Error(`PDF HTTP ${res.status}`);
        }
        const arrayBuffer = await res.arrayBuffer();
        if (cancelled) return;

        loadedTask = pdfjsLib.getDocument({ data: arrayBuffer });
        const doc = await loadedTask.promise;
        if (cancelled) {
          await loadedTask.destroy();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
      } catch {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      if (loadedTask) {
        loadedTask.destroy().catch(() => {});
      }
    };
  }, [pdfUrl, refreshNonce]);

  // Render pages crisply onto high-DPI canvases whenever pdfDoc or zoom scale changes
  useEffect(() => {
    if (!pdfDoc || !containerRef.current) return;
    let cancelled = false;

    const renderAllPages = async () => {
      const container = containerRef.current;
      if (!container) return;

      const availableWidth = Math.max(300, container.clientWidth - 32);
      const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.25), 2);

      // Clear previous canvases before re-rendering
      container.innerHTML = '';

      for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
        if (cancelled) return;
        const page = await pdfDoc.getPage(pageNum);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const fitWidthScale = Math.min(availableWidth / baseViewport.width, 1.25);
        const cssScale = fitWidthScale * scale;
        const viewport = page.getViewport({ scale: cssScale });

        const pageWrapper = document.createElement('div');
        pageWrapper.className =
          'relative bg-white rounded-xl shadow-lg border border-slate-200/80 dark:border-white/10 overflow-hidden mx-auto';
        pageWrapper.style.width = `${Math.floor(viewport.width)}px`;
        pageWrapper.style.height = `${Math.floor(viewport.height)}px`;

        const canvas = document.createElement('canvas');
        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;
        canvas.className = 'block';

        const ctx = canvas.getContext('2d', { alpha: false });
        if (ctx) {
          await page.render({
            canvasContext: ctx,
            viewport,
            canvas,
            transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
          }).promise;
        }
        page.cleanup();

        if (cancelled) return;
        pageWrapper.appendChild(canvas);
        container.appendChild(pageWrapper);
        setRenderedCount(pageNum);
      }

      if (!cancelled) {
        setLoading(false);
      }
    };

    renderAllPages().catch(() => {
      if (!cancelled) {
        setError(true);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [pdfDoc, scale]);

  useEffect(() => {
    return () => {
      if (pdfDoc) {
        pdfDoc.cleanup();
      }
    };
  }, [pdfDoc]);

  if (error) {
    if (fallbackDriveUrl) {
      return (
        <iframe
          src={fallbackDriveUrl}
          className="w-full h-full border-0 bg-white dark:bg-[#0c0d14]"
          title="Official CV PDF Document"
          allow="autoplay"
        />
      );
    }

    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <FileWarning size={28} className="text-amber-500 mb-3" />
        <p className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
          {lang === 'ar'
            ? 'تعذر عرض معاينة PDF داخل المتصفح.'
            : 'Could not render inline PDF preview.'}
        </p>
        {driveDownloadUrl && (
          <a
            href={driveDownloadUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
          >
            <Download size={14} />
            <span>{lang === 'ar' ? 'فتح أو تحميل الملف' : 'Open / Download PDF'}</span>
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="relative flex flex-col w-full h-full bg-slate-200/70 dark:bg-[#0a0d15]">
      {/* Crisp Vector Toolbar */}
      <div className="px-4 py-2 border-b border-slate-300/70 dark:border-white/8 bg-white/80 dark:bg-[#101420]/90 flex items-center justify-between gap-3 shrink-0">
        <span className="text-xs font-mono text-slate-600 dark:text-slate-300">
          {numPages > 0
            ? lang === 'ar'
              ? `${numPages} صفحة · عرض متجهي فائق الدقة`
              : `${numPages} ${numPages === 1 ? 'page' : 'pages'} · High-DPI Vector Render`
            : lang === 'ar'
            ? 'جاري تجهيز الصفحات...'
            : 'Preparing crisp vector pages...'}
        </span>

        <div className="flex items-center gap-1.5" dir="ltr">
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(0.7, Number((s - 0.15).toFixed(2))))}
            disabled={scale <= 0.7}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 disabled:opacity-40 cursor-pointer"
            title="Zoom out"
            aria-label="Zoom out PDF"
          >
            <ZoomOut size={14} />
          </button>
          <span className="px-2 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
            {Math.round((scale / 1.15) * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(1.9, Number((s + 0.15).toFixed(2))))}
            disabled={scale >= 1.9}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 disabled:opacity-40 cursor-pointer"
            title="Zoom in"
            aria-label="Zoom in PDF"
          >
            <ZoomIn size={14} />
          </button>
          {scale !== 1.15 && (
            <button
              type="button"
              onClick={() => setScale(1.15)}
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 cursor-pointer"
              title="Reset zoom"
              aria-label="Reset PDF zoom"
            >
              <RotateCcw size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable High-DPI Canvas Pages Container */}
      <div className="relative flex-1 min-h-0 overflow-y-auto p-4 sm:p-6">
        {loading && renderedCount === 0 && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-100/90 dark:bg-[#0a0d15]/90 backdrop-blur-xs">
            <Loader2 size={26} className="animate-spin text-[#0284ff] mb-3" />
            <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
              {lang === 'ar'
                ? 'جاري رسم السيرة الذاتية بدقة عالية...'
                : 'Rendering High-DPI Resume PDF...'}
            </p>
          </div>
        )}
        <div ref={containerRef} className="flex flex-col items-center gap-5 w-full" />
      </div>
    </div>
  );
};
