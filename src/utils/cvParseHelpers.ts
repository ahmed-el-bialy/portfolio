export function isGeminiAuthError(error: any): boolean {
  const status = Number(error?.status ?? error?.code ?? error?.error?.code);
  const message = String(error?.message || error?.error?.message || error || '');
  return (
    status === 400 ||
    status === 401 ||
    status === 403 ||
    /API key not valid|API_KEY_INVALID|ACCESS_TOKEN_TYPE_UNSUPPORTED|UNAUTHENTICATED|PERMISSION_DENIED/i.test(
      message
    )
  );
}

export function isGeminiQuotaError(error: any): boolean {
  const status = Number(error?.status ?? error?.code ?? error?.error?.code);
  const message = String(error?.message || error?.error?.message || error || '');
  const statusStr = String(error?.error?.status || error?.statusText || '');
  return (
    status === 429 ||
    statusStr === 'RESOURCE_EXHAUSTED' ||
    /RESOURCE_EXHAUSTED|exceeded your current quota|rate[- ]?limit|too many requests|quota/i.test(
      message
    )
  );
}

export function resolveGoogleDrivePdfUrl(pdfUrl?: string | null): string {
  const trimmed = typeof pdfUrl === 'string' ? pdfUrl.trim() : '';
  if (!trimmed) return '';
  if (trimmed.includes('drive.google.com')) {
    const idMatch =
      trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/) ||
      trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (idMatch && idMatch[1]) {
      return `https://drive.google.com/uc?export=download&id=${idMatch[1]}`;
    }
  }
  return trimmed;
}

export function extractStructuredCvJson(text: string): Record<string, any> | null {
  if (!text || typeof text !== 'string') return null;
  const trimmed = text.trim();
  try {
    const direct = JSON.parse(trimmed);
    if (direct && typeof direct === 'object' && !Array.isArray(direct)) {
      return direct;
    }
  } catch {
    // Fall back to extracting the outermost JSON object if wrapped in markdown fences
  }

  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  if (!jsonMatch) return null;
  try {
    const parsed = JSON.parse(jsonMatch[0]);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}
