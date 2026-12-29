export type FolderLayerHint = 'presentation' | 'domain' | 'data' | 'core' | 'other';

export interface FolderTreeNode {
  id: string;
  name: string;
  path: string;
  type: 'folder' | 'file';
  note?: string;
  layer: FolderLayerHint;
  children: FolderTreeNode[];
}

const KNOWN_FOLDER_NAMES = new Set([
  'lib',
  'src',
  'app',
  'core',
  'config',
  'features',
  'feature',
  'presentation',
  'domain',
  'data',
  'ui',
  'views',
  'screens',
  'pages',
  'widgets',
  'components',
  'cubit',
  'cubits',
  'bloc',
  'blocs',
  'state',
  'usecases',
  'use_cases',
  'entities',
  'repositories',
  'repos',
  'models',
  'dtos',
  'datasources',
  'data_sources',
  'remote',
  'local',
  'services',
  'network',
  'utils',
  'helpers',
  'constants',
  'theme',
  'routes',
  'di',
  'assets',
  'screenshots',
  'test',
]);

export function detectLayerHint(
  text: string,
  inherited: FolderLayerHint = 'other'
): FolderLayerHint {
  const lower = text.toLowerCase();
  if (/(presentation|cubit|bloc|widget|screen|page|view|ui)/.test(lower)) {
    return 'presentation';
  }
  if (/(domain|usecase|use_case|entity|entities|contract)/.test(lower)) {
    return 'domain';
  }
  if (/(data|datasource|data_source|model|dto|hive|sqlite|firebase|dio|retrofit|remote|local|api|service)/.test(lower)) {
    return 'data';
  }
  if (/(core|config|theme|route|router|injection|di|util|helper|constant|network|error|l10n)/.test(lower)) {
    return 'core';
  }
  return inherited;
}

function splitInlineComment(segment: string): { cleanName: string; note?: string } {
  const hashIdx = segment.indexOf(' # ');
  const slashIdx = segment.indexOf(' // ');
  let splitIdx = -1;
  let offset = 0;

  if (hashIdx !== -1 && (slashIdx === -1 || hashIdx < slashIdx)) {
    splitIdx = hashIdx;
    offset = 3;
  } else if (slashIdx !== -1) {
    splitIdx = slashIdx;
    offset = 4;
  }

  if (splitIdx === -1) {
    return { cleanName: segment.trim() };
  }

  const cleanName = segment.slice(0, splitIdx).trim();
  const note = segment.slice(splitIdx + offset).trim();
  return {
    cleanName,
    note: note || undefined,
  };
}

function looksLikeFolderName(rawName: string): boolean {
  if (!rawName) return false;
  if (rawName.endsWith('/')) return true;
  const normalized = rawName.toLowerCase().replace(/\/+$/, '');
  if (KNOWN_FOLDER_NAMES.has(normalized)) return true;
  // Entries with a file extension (e.g. .dart, .yaml, .md) are files
  return !/\.[a-z0-9]{1,8}$/i.test(normalized);
}

/**
 * Parses an ASCII or indented GitHub directory tree (e.g. `├── lib/`, `│   └── main.dart`)
 * into a structured hierarchical node array suitable for interactive collapsible UI rendering.
 */
export function parseAsciiFolderTree(rawTree: string): FolderTreeNode[] {
  if (!rawTree || typeof rawTree !== 'string') return [];

  const lines = rawTree
    .split(/\r?\n/)
    .map((line) => line.replace(/\t/g, '    '))
    .filter((line) => line.trim().length > 0);

  if (lines.length === 0) return [];

  const roots: FolderTreeNode[] = [];
  const stack: Array<{ depth: number; node: FolderTreeNode }> = [];
  const normalizedDepths: number[] = [];

  interface ParsedRow {
    depth: number;
    name: string;
    explicitFolder: boolean;
    note?: string;
  }

  const rows: ParsedRow[] = [];

  for (const line of lines) {
    // Match optional tree drawing prefix up to the node label
    const prefixMatch = line.match(/^([\s│|`├└─+\-]*)(.+)$/);
    if (!prefixMatch) continue;

    const prefix = prefixMatch[1] || '';
    const rawBody = prefixMatch[2].trim();

    // Skip ellipsis, blank vertical pipe dividers (│), and decorative dividers
    if (
      !rawBody ||
      /^\.{2,}$/.test(rawBody) ||
      /^[│|`├└─═+\-\s]+$/.test(rawBody)
    ) {
      continue;
    }

    // Standalone indented comment lines (e.g. `│   # → Hive.initFlutter()`) belong as a note on the previous node
    if (/^(?:#|\/\/)/.test(rawBody)) {
      const cleanComment = rawBody.replace(/^(?:#|\/\/)\s*(?:→|->)?\s*/, '').trim();
      if (cleanComment && rows.length > 0) {
        const lastRow = rows[rows.length - 1];
        lastRow.note = lastRow.note ? `${lastRow.note} · ${cleanComment}` : cleanComment;
      }
      continue;
    }

    const { cleanName, note } = splitInlineComment(rawBody);
    if (!cleanName || /^\.{2,}$/.test(cleanName) || /^[│|`├└─+\-\s]+$/.test(cleanName)) continue;

    const explicitFolder = cleanName.endsWith('/');
    const displayName = cleanName.replace(/\/+$/, '').trim();
    if (!displayName) continue;

    // Estimate logical indentation depth:
    // Root lines without tree glyphs sit at 0; standard ASCII trees advance by ~4 chars per level
    const hasBranchGlyph = /[├└│|`]/.test(prefix);
    const visualCols = prefix.length;
    const rawDepth = hasBranchGlyph ? Math.max(1, Math.round(visualCols / 4)) : Math.round(visualCols / 2);

    rows.push({
      depth: rawDepth,
      name: displayName,
      explicitFolder,
      note,
    });
    normalizedDepths.push(rawDepth);
  }

  if (rows.length === 0) return [];

  const minDepth = Math.min(...normalizedDepths);

  rows.forEach((row, index) => {
    const depth = Math.max(0, row.depth - minDepth);

    while (stack.length > 0 && stack[stack.length - 1].depth >= depth) {
      stack.pop();
    }

    // Do not nest under a leaf file node
    while (stack.length > 0 && stack[stack.length - 1].node.type === 'file') {
      stack.pop();
    }

    const parent = stack.length > 0 ? stack[stack.length - 1].node : null;
    const parentLayer: FolderLayerHint = parent ? parent.layer : 'other';
    const layer = detectLayerHint(row.name, parentLayer);
    const fullPath = parent ? `${parent.path}/${row.name}` : row.name;

    const node: FolderTreeNode = {
      id: `${index}-${fullPath}`,
      name: row.name,
      path: fullPath,
      type: row.explicitFolder || looksLikeFolderName(row.name) ? 'folder' : 'file',
      note: row.note,
      layer,
      children: [],
    };

    if (parent) {
      parent.type = 'folder';
      parent.children.push(node);
    } else {
      roots.push(node);
    }

    stack.push({ depth, node });
  });

  return roots;
}

export function buildFallbackArchitectureTree(
  repoName: string,
  techStack: string[] = []
): FolderTreeNode[] {
  const stackLower = techStack.join(' ').toLowerCase();
  const usesBloc = stackLower.includes('bloc') && !stackLower.includes('cubit');
  const usesHive = stackLower.includes('hive');
  const usesFirebase = stackLower.includes('firebase') || stackLower.includes('firestore');
  const usesDio = stackLower.includes('dio') || stackLower.includes('retrofit') || stackLower.includes('api');

  const stateFolderName = usesBloc ? 'bloc' : 'cubit';
  const dataSourceFile = usesHive
    ? 'local_hive_datasource.dart'
    : usesFirebase
    ? 'firestore_remote_datasource.dart'
    : 'remote_api_datasource.dart';

  const coreApiFile = usesDio
    ? 'dio_client.dart'
    : usesFirebase
    ? 'firebase_service.dart'
    : 'app_storage.dart';

  return [
    {
      id: 'fb-lib',
      name: 'lib',
      path: 'lib',
      type: 'folder',
      layer: 'core',
      note: `${repoName} Clean Architecture root`,
      children: [
        {
          id: 'fb-core',
          name: 'core',
          path: 'lib/core',
          type: 'folder',
          layer: 'core',
          children: [
            {
              id: 'fb-core-api',
              name: coreApiFile,
              path: `lib/core/${coreApiFile}`,
              type: 'file',
              layer: 'core',
              children: [],
            },
            {
              id: 'fb-core-theme',
              name: 'app_theme.dart',
              path: 'lib/core/app_theme.dart',
              type: 'file',
              layer: 'core',
              children: [],
            },
          ],
        },
        {
          id: 'fb-features',
          name: 'features',
          path: 'lib/features',
          type: 'folder',
          layer: 'other',
          children: [
            {
              id: 'fb-presentation',
              name: 'presentation',
              path: 'lib/features/presentation',
              type: 'folder',
              layer: 'presentation',
              children: [
                {
                  id: 'fb-pres-state',
                  name: stateFolderName,
                  path: `lib/features/presentation/${stateFolderName}`,
                  type: 'folder',
                  layer: 'presentation',
                  children: [],
                },
                {
                  id: 'fb-pres-screens',
                  name: 'screens & widgets',
                  path: 'lib/features/presentation/screens',
                  type: 'folder',
                  layer: 'presentation',
                  children: [],
                },
              ],
            },
            {
              id: 'fb-domain',
              name: 'domain',
              path: 'lib/features/domain',
              type: 'folder',
              layer: 'domain',
              children: [
                {
                  id: 'fb-dom-entities',
                  name: 'entities',
                  path: 'lib/features/domain/entities',
                  type: 'folder',
                  layer: 'domain',
                  children: [],
                },
                {
                  id: 'fb-dom-usecases',
                  name: 'usecases',
                  path: 'lib/features/domain/usecases',
                  type: 'folder',
                  layer: 'domain',
                  children: [],
                },
                {
                  id: 'fb-dom-repo',
                  name: 'repositories',
                  path: 'lib/features/domain/repositories',
                  type: 'folder',
                  layer: 'domain',
                  children: [],
                },
              ],
            },
            {
              id: 'fb-data',
              name: 'data',
              path: 'lib/features/data',
              type: 'folder',
              layer: 'data',
              children: [
                {
                  id: 'fb-data-models',
                  name: 'models_dto.dart',
                  path: 'lib/features/data/models_dto.dart',
                  type: 'file',
                  layer: 'data',
                  children: [],
                },
                {
                  id: 'fb-data-src',
                  name: dataSourceFile,
                  path: `lib/features/data/${dataSourceFile}`,
                  type: 'file',
                  layer: 'data',
                  children: [],
                },
              ],
            },
          ],
        },
        {
          id: 'fb-main',
          name: 'main.dart',
          path: 'lib/main.dart',
          type: 'file',
          layer: 'core',
          children: [],
        },
      ],
    },
  ];
}

export function countTreeNodes(nodes: FolderTreeNode[]): { folders: number; files: number } {
  let folders = 0;
  let files = 0;
  const walk = (items: FolderTreeNode[]) => {
    for (const item of items) {
      if (item.type === 'folder') folders += 1;
      else files += 1;
      if (Array.isArray(item.children) && item.children.length > 0) {
        walk(item.children);
      }
    }
  };
  walk(nodes);
  return { folders, files };
}
