export type RepoAssetKind = 'cover' | 'screen' | 'ignored';

const IMAGE_FILE_REGEX = /\.(png|jpe?g|webp)$/i;
const ICON_OR_LOGO_REGEX =
  /(?:^|\/)(?:app_icon(?:_\d+)?|app_logo)\.(?:png|jpe?g|webp)$/i;
const COVER_PATH_REGEX =
  /(?:^|\/)covers?\/[^/]+\.(?:png|jpe?g|webp)$/i;
const ROOT_OR_SCREENSHOT_COVER_REGEX =
  /^(?:screenshots\/)?cover[^/]*\.(?:png|jpe?g|webp)$/i;
const SCREENSHOT_DIR_REGEX = /^screenshots\/.+\.(?:png|jpe?g|webp)$/i;

/**
 * Normalizes and classifies a repository relative asset path into:
 * - 'cover': `covers/*`, `cover/*`, `screenshots/covers/*`, `Screenshots/Cover/*`, or `cover*.png`
 * - 'screen': screenshots inside `screenshots/` (excluding covers and `app_icon*`/`app_logo*`)
 * - 'ignored': non-image files, app icons/logos, or unrelated images outside screenshots/covers
 */
export function classifyRepoAssetPath(relPath: string): RepoAssetKind {
  const normalized = (relPath || '').trim().replace(/^\/+/, '');
  if (!normalized || !IMAGE_FILE_REGEX.test(normalized)) {
    return 'ignored';
  }

  const lower = normalized.toLowerCase();

  if (ICON_OR_LOGO_REGEX.test(lower)) {
    return 'ignored';
  }

  if (COVER_PATH_REGEX.test(lower) || ROOT_OR_SCREENSHOT_COVER_REGEX.test(lower)) {
    return 'cover';
  }

  if (SCREENSHOT_DIR_REGEX.test(lower)) {
    return 'screen';
  }

  return 'ignored';
}

export function partitionRepoImagePaths(paths: string[]): {
  coverPaths: string[];
  screenPaths: string[];
} {
  const sorted = [...paths].sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true })
  );
  const coverPaths: string[] = [];
  const screenPaths: string[] = [];

  for (const p of sorted) {
    const kind = classifyRepoAssetPath(p);
    if (kind === 'cover') {
      coverPaths.push(p);
    } else if (kind === 'screen') {
      screenPaths.push(p);
    }
  }

  return {
    coverPaths: Array.from(new Set(coverPaths)),
    screenPaths: Array.from(new Set(screenPaths)),
  };
}
