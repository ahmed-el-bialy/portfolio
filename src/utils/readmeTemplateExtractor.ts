export interface StructuredTechStackRow {
  category?: string;
  technology: string;
  version?: string;
  purpose?: string;
}

export interface StructuredFeatureGroup {
  title: string;
  items: string[];
}

export interface StructuredReadmeTemplate {
  overviewText?: string;
  features: string[];
  featureGroups: StructuredFeatureGroup[];
  techPackages: string[];
  techStackRows: StructuredTechStackRow[];
  architectureNotes: string[];
  caseStudyHighlights: string[];
  roadmapItems: string[];
  knownLimitations: string[];
  folderTree?: string;
  dataFlowDiagram?: string;
  badges: Array<{ label: string; href?: string }>;
  screenshots: string[];
}

export interface ScreenshotCategoryGroup {
  id: string;
  label: string;
  items: Array<{ url: string; label: string; globalIndex: number }>;
}

function stripInlineFormatting(input: string): string {
  return input
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[`*~]/g, '')
    .replace(/(^|\s)_+([^_\s][^_\n]*?)_+($|\s|[.,:;!?)])/g, '$1$2$3')
    .replace(/\s+/g, ' ')
    .trim();
}

export function resolveGitHubRawUrl(
  rawUrl: string,
  repoName: string,
  branch: string = 'main',
  owner: string = 'ahmed-el-bialy'
): string {
  const url = (rawUrl || '').trim();
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) {
    const blobMatch = url.match(
      /^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/i
    );
    if (blobMatch) {
      return `https://raw.githubusercontent.com/${blobMatch[1]}/${blobMatch[2]}/${blobMatch[3]}/${blobMatch[4]}`;
    }
    return url;
  }
  if (url.startsWith('#') || url.startsWith('mailto:')) return url;
  const cleanPath = url.replace(/^\.?\//, '');
  return `https://raw.githubusercontent.com/${encodeURIComponent(owner)}/${encodeURIComponent(
    repoName
  )}/${encodeURIComponent(branch)}/${cleanPath}`;
}

function isBadgeOrIconAsset(url: string): boolean {
  const lower = (url || '').toLowerCase();
  return (
    lower.includes('img.shields.io') ||
    lower.includes('camo.githubusercontent.com') ||
    lower.includes('capsule-render') ||
    lower.includes('readme-typing-svg') ||
    lower.includes('komarev.com') ||
    lower.includes('skillicons.dev') ||
    lower.includes('shields.io') ||
    lower.includes('/badge') ||
    lower.endsWith('.svg') ||
    lower.endsWith('.gif')
  );
}

const IGNORED_GENERIC_TABLE_HEADERS = new Set([
  'component',
  'category',
  'layer',
  'technology',
  'package',
  'library',
  'tool',
  'version',
  'purpose',
  'description',
  'detail',
  'technique',
  'feature',
  'screen',
  'image',
  'purpose & usage',
]);

const CATEGORY_ONLY_LABELS = new Set([
  'framework',
  'language',
  'state management',
  'state mgmt',
  'local database',
  'local storage',
  'database',
  'http client',
  'type-safe api',
  'api generator',
  'json parsing',
  'code gen',
  'code generation',
  'debug logging',
  'responsive ui',
  'screen adaptation',
  'image caching',
  'date formatting',
  'icons',
  'design',
  'design system',
  'architecture',
  'api',
  'ui',
  'ui & styling',
  'authentication',
  'backend',
  'storage',
  'navigation',
  'routing',
  'di',
  'dependency injection',
]);

function normalizeTechLabel(raw: string): string {
  const cleaned = stripInlineFormatting(raw)
    .replace(/\((?:sdk|latest|live)[^)]*\)/gi, '')
    .replace(/\s+\^?\d+(?:\.\d+)*(?:\+\d+|\.x)?$/i, '')
    .replace(/\s+3\.x|\s+5\.x/gi, '')
    .trim();

  if (!cleaned || cleaned.length < 2 || cleaned.length > 36) return '';
  const lower = cleaned.toLowerCase();
  if (IGNORED_GENERIC_TABLE_HEADERS.has(lower) || CATEGORY_ONLY_LABELS.has(lower)) {
    return '';
  }
  return cleaned;
}

function isFolderTreeSnippet(snippet: string, headingContext: string): boolean {
  if (!snippet) return false;
  // Data-flow / state-machine box diagrams are distinct from directory trees
  const hasFlowBoxGlyphs = /[┌┐└┘▼▲◀▶]/.test(snippet) && !/(?:├──|└──)/.test(snippet);
  if (hasFlowBoxGlyphs) return false;

  if (/(?:├──|└──)/.test(snippet)) return true;
  if (/^\s*(?:lib|src|app)\//m.test(snippet)) return true;
  if (/project structure|folder structure|directory|هيكلة/i.test(headingContext) && /[│├└\/]/.test(snippet)) {
    return true;
  }
  return false;
}

function isDataFlowSnippet(snippet: string, headingContext: string): boolean {
  if (!snippet || isFolderTreeSnippet(snippet, headingContext)) return false;
  const hasDiagramArrows = /[▼▲◀▶─┌┐└┘]|──>|-->/.test(snippet);
  const hasFlowHeading = /(data flow|state machine|architecture flow|pipeline|workflow|تدفق)/i.test(
    headingContext
  );
  return (hasDiagramArrows && (hasFlowHeading || snippet.split('\n').length >= 4)) || (hasFlowHeading && /[│─▼>]/.test(snippet));
}

function extractYamlDependencyNames(snippet: string): string[] {
  const results: string[] = [];
  const lines = snippet.split('\n');
  let inDeps = false;
  let baseIndent = 0;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    if (/^(?:dev_)?dependencies\s*:/.test(trimmed)) {
      inDeps = true;
      baseIndent = line.search(/\S/);
      continue;
    }

    if (inDeps) {
      const indent = line.search(/\S/);
      if (indent <= baseIndent && /^[a-z0-9_]+\s*:/i.test(trimmed)) {
        inDeps = false;
        continue;
      }
      const depMatch = line.match(/^(\s{2,})([a-z][a-z0-9_]{1,34})\s*:/i);
      if (depMatch) {
        const pkg = depMatch[2];
        if (!['flutter', 'sdk', 'cupertino_icons', 'flutter_test', 'flutter_lints'].includes(pkg.toLowerCase())) {
          results.push(pkg);
        }
      }
    }
  }
  return results;
}

type SectionKind =
  | 'intro'
  | 'casestudy'
  | 'features'
  | 'tech'
  | 'architecture'
  | 'screenshots'
  | 'roadmap'
  | 'limitations'
  | 'other';

/**
 * Extracts Ahmed's predictable README template sections into clean, typed data structures
 * for native UI views, maximizing architecture/folder/data-flow/stack telemetry without raw dumps.
 */
export function extractStructuredReadmeTemplate(
  rawText: string | undefined,
  repoName: string,
  branch: string = 'main',
  owner: string = 'ahmed-el-bialy'
): StructuredReadmeTemplate {
  const emptyResult: StructuredReadmeTemplate = {
    features: [],
    featureGroups: [],
    techPackages: [],
    techStackRows: [],
    architectureNotes: [],
    caseStudyHighlights: [],
    roadmapItems: [],
    knownLimitations: [],
    badges: [],
    screenshots: [],
  };

  if (typeof rawText !== 'string' || !rawText.trim()) {
    return emptyResult;
  }

  try {
    const safeRepo = typeof repoName === 'string' && repoName.trim() ? repoName.trim() : 'project';
    const safeBranch = typeof branch === 'string' && branch.trim() ? branch.trim() : 'main';
    const safeOwner = typeof owner === 'string' && owner.trim() ? owner.trim() : 'ahmed-el-bialy';

    let normalized = rawText.replace(/\r\n/g, '\n');
    normalized = normalized.replace(/<!--[\s\S]*?-->/g, '');
    normalized = normalized.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (_, t) => `\n# ${stripInlineFormatting(t)}\n`);
    normalized = normalized.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, t) => `\n## ${stripInlineFormatting(t)}\n`);
    normalized = normalized.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_, t) => `\n### ${stripInlineFormatting(t)}\n`);
    normalized = normalized.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => `\n- ${stripInlineFormatting(t)}`);
    normalized = normalized.replace(/<\/?(?:div|p|center|section|ul|ol|span|br|hr)[^>]*>/gi, '\n');

    const lines = normalized.split('\n');
    const features: string[] = [];
    const featureGroupsMap = new Map<string, string[]>();
    const techPackages: string[] = [];
    const techStackRows: StructuredTechStackRow[] = [];
    const architectureNotes: string[] = [];
    const caseStudyHighlights: string[] = [];
    const roadmapItems: string[] = [];
    const knownLimitations: string[] = [];
    const badges: Array<{ label: string; href?: string }> = [];
    const seenBadges = new Set<string>();
    const screenshots: string[] = [];
    const seenScreens = new Set<string>();

    let overviewText: string | undefined;
    let folderTree: string | undefined;
    let dataFlowDiagram: string | undefined;

    let currentSection: SectionKind = 'intro';
    let currentHeadingText = '';
    let currentFeatureGroupTitle = '';
    let activeTableColumns: string[] = [];
    let inCodeBlock = false;
    let codeLang = '';
    let codeLines: string[] = [];

    for (const rawLine of lines) {
      const trimmed = rawLine.trim();

      if (trimmed.startsWith('```')) {
        if (!inCodeBlock) {
          inCodeBlock = true;
          codeLang = trimmed.slice(3).trim().toLowerCase();
          codeLines = [];
        } else {
          inCodeBlock = false;
          const snippet = codeLines.join('\n').trim();
          if (snippet) {
            if (!folderTree && isFolderTreeSnippet(snippet, currentHeadingText)) {
              folderTree = snippet;
            } else if (!dataFlowDiagram && isDataFlowSnippet(snippet, currentHeadingText)) {
              dataFlowDiagram = snippet;
            } else if (
              codeLang === 'yaml' ||
              codeLang === 'yml' ||
              /^\s*dependencies\s*:/m.test(snippet)
            ) {
              const yamlDeps = extractYamlDependencyNames(snippet);
              yamlDeps.forEach((pkg) => techPackages.push(pkg));
            }
          }
          codeLang = '';
          codeLines = [];
        }
        continue;
      }

      if (inCodeBlock) {
        codeLines.push(rawLine);
        continue;
      }

      if (!trimmed) {
        activeTableColumns = [];
        continue;
      }

      // Extract images & badges cleanly
      const linkedImgRegex = /\[!\[([^\]]*)\]\(([^)]+)\)\]\(([^)]+)\)/g;
      let m: RegExpExecArray | null;
      while ((m = linkedImgRegex.exec(trimmed)) !== null) {
        const alt = (m[1] || '').trim();
        const url = resolveGitHubRawUrl(m[2], safeRepo, safeBranch, safeOwner);
        const href = m[3].trim();
        if (isBadgeOrIconAsset(url)) {
          if (alt && !seenBadges.has(alt.toLowerCase()) && alt.length < 36) {
            seenBadges.add(alt.toLowerCase());
            badges.push({ label: alt, href });
          }
        } else if (url && !seenScreens.has(url)) {
          seenScreens.add(url);
          screenshots.push(url);
        }
      }

      const imgRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
      while ((m = imgRegex.exec(trimmed)) !== null) {
        const alt = (m[1] || '').trim();
        const url = resolveGitHubRawUrl(m[2], safeRepo, safeBranch, safeOwner);
        if (isBadgeOrIconAsset(url)) {
          if (alt && !seenBadges.has(alt.toLowerCase()) && alt.length < 36) {
            seenBadges.add(alt.toLowerCase());
            badges.push({ label: alt });
          }
        } else if (url && !seenScreens.has(url)) {
          seenScreens.add(url);
          screenshots.push(url);
        }
      }

      // Track section context via heading hierarchy
      const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const hClean = stripInlineFormatting(headingMatch[2]);
        const hLower = hClean.toLowerCase();
        currentHeadingText = hLower;
        activeTableColumns = [];

        if (/(overview|about|summary|introduction|نبذة|نظرة)/i.test(hLower)) {
          currentSection = 'intro';
          currentFeatureGroupTitle = '';
        } else if (/(case\s*study|study\s*case|دراسة\s*(?:ال)?حالة)/i.test(hLower)) {
          currentSection = 'casestudy';
          currentFeatureGroupTitle = '';
        } else if (/(known\s*limitations|limitations|caveats|قيود|ملاحظات)/i.test(hLower)) {
          currentSection = 'limitations';
          currentFeatureGroupTitle = '';
        } else if (/(roadmap|future\s*(?:plans|enhancements|work|updates)|upcoming|خارطة\s*الطريق)/i.test(hLower)) {
          currentSection = 'roadmap';
          currentFeatureGroupTitle = '';
        } else if (/(screenshot|gallery|launch|media|لقطات|صور)/i.test(hLower)) {
          currentSection = 'screenshots';
          currentFeatureGroupTitle = '';
        } else if (/(architect|project structure|folder structure|data flow|state machine|design system|data model|smart answer|layer|clean|هيكلة)/i.test(hLower)) {
          currentSection = 'architecture';
          currentFeatureGroupTitle = '';
        } else if (/(technical stack|tech stack|dependencies\s*&\s*tech|dependencies|built with|تقنيات)/i.test(hLower)) {
          currentSection = 'tech';
          currentFeatureGroupTitle = '';
        } else if (/(feature|capabilit|what it does|responsive layout|adaptability|study mode|ميزات)/i.test(hLower)) {
          currentSection = 'features';
          currentFeatureGroupTitle = level >= 3 || !/^features?$/i.test(hClean.replace(/[^\w\s&/-]/g, '').trim())
            ? hClean.replace(/^[^\w\u0600-\u06FF]+/, '').trim()
            : '';
        } else if (currentSection === 'features' && level >= 3) {
          currentFeatureGroupTitle = hClean.replace(/^[^\w\u0600-\u06FF]+/, '').trim();
        } else if (level <= 2) {
          currentSection = 'other';
          currentFeatureGroupTitle = '';
        }
        // For ### / #### sub-headings under features/tech/architecture (e.g. ### Home Dashboard, ### UI & Styling Foundations), preserve parent currentSection!
        continue;
      }

      // Parse Markdown tables carefully using header column awareness
      if (trimmed.startsWith('|')) {
        if (/^\|\s*[:\-| ]+\|$/.test(trimmed)) {
          continue;
        }
        const cells = trimmed
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => stripInlineFormatting(c));

        const nonEmpty = cells.map((c) => c.trim()).filter(Boolean);
        if (nonEmpty.length === 0) continue;

        // Detect header rows like | Component | Technology | Purpose | or | Package | Version | Purpose |
        const looksLikeHeaderRow = nonEmpty.some((c) =>
          /^(component|category|layer|technology|package|library|tool|version|purpose|technique|detail|description|screen)/i.test(c)
        ) && nonEmpty.every((c) => c.length <= 32);

        if (looksLikeHeaderRow && nonEmpty.length >= 2) {
          activeTableColumns = cells.map((c) => c.trim().toLowerCase());
          continue;
        }

        if (currentSection === 'tech') {
          let techCell = '';
          let categoryCell: string | undefined;
          let versionCell: string | undefined;
          let purposeCell: string | undefined;

          const techColIdx = activeTableColumns.findIndex((col) =>
            /(technology|package|library|tool)/i.test(col)
          );
          const catColIdx = activeTableColumns.findIndex((col) =>
            /(component|category|layer)/i.test(col)
          );
          const verColIdx = activeTableColumns.findIndex((col) => /version/i.test(col));
          const purpColIdx = activeTableColumns.findIndex((col) => /(purpose|usage|detail|description)/i.test(col));

          if (techColIdx !== -1 && cells[techColIdx]) {
            techCell = cells[techColIdx];
            if (catColIdx !== -1 && cells[catColIdx]) categoryCell = cells[catColIdx];
            if (verColIdx !== -1 && cells[verColIdx]) versionCell = cells[verColIdx];
            if (purpColIdx !== -1 && cells[purpColIdx]) purposeCell = cells[purpColIdx];
          } else if (cells.length >= 3) {
            const firstNorm = (cells[0] || '').toLowerCase();
            if (CATEGORY_ONLY_LABELS.has(firstNorm)) {
              categoryCell = cells[0];
              techCell = cells[1] || '';
              purposeCell = cells[2];
            } else {
              techCell = cells[0] || '';
              versionCell = cells[1];
              purposeCell = cells[2];
            }
          } else if (cells.length === 2) {
            const firstNorm = (cells[0] || '').toLowerCase();
            if (CATEGORY_ONLY_LABELS.has(firstNorm)) {
              categoryCell = cells[0];
              techCell = cells[1] || '';
            } else {
              techCell = cells[0] || '';
              purposeCell = cells[1];
            }
          }

          const cleanTech = normalizeTechLabel(techCell);
          if (cleanTech) {
            techPackages.push(cleanTech);
            techStackRows.push({
              category: categoryCell?.trim() || undefined,
              technology: cleanTech,
              version: versionCell?.trim() || undefined,
              purpose: purposeCell?.trim() || undefined,
            });
          }
        } else if (currentSection === 'features' && nonEmpty.length >= 2 && !/img|png|jpg/i.test(trimmed)) {
          // Adaptive layout / technical capability tables e.g. | LayoutBuilder + ConstrainedBox | Caps content width... |
          const combined = `${nonEmpty[0]} — ${nonEmpty[1]}`;
          if (combined.length >= 10 && combined.length <= 180) {
            features.push(combined);
          }
        }
        continue;
      }

      // Parse bullet / numbered lists into exact target category
      const bulletMatch = trimmed.match(/^(?:[-*+]\s+(?:\[[ xX]\]\s+)?|\d+\.\s+)(.+)/);
      if (bulletMatch) {
        const cleanItem = stripInlineFormatting(bulletMatch[1]);
        if (cleanItem.length >= 3 && cleanItem.length <= 220) {
          if (currentSection === 'features') {
            features.push(cleanItem);
            if (currentFeatureGroupTitle) {
              const list = featureGroupsMap.get(currentFeatureGroupTitle) || [];
              if (!list.includes(cleanItem) && list.length < 8) {
                list.push(cleanItem);
                featureGroupsMap.set(currentFeatureGroupTitle, list);
              }
            }
          } else if (currentSection === 'roadmap') {
            roadmapItems.push(cleanItem);
          } else if (currentSection === 'limitations') {
            knownLimitations.push(cleanItem);
          } else if (currentSection === 'tech') {
            const rawPrefix = cleanItem.split(/[:—–-]/)[0]?.trim() || cleanItem;
            const norm = normalizeTechLabel(rawPrefix);
            if (norm) techPackages.push(norm);
            else if (cleanItem.length >= 12) features.push(cleanItem);
          } else if (currentSection === 'architecture') {
            architectureNotes.push(cleanItem);
          } else if (currentSection === 'casestudy') {
            caseStudyHighlights.push(cleanItem);
            architectureNotes.push(cleanItem);
          } else if (currentSection === 'intro' && cleanItem.length >= 12) {
            architectureNotes.push(cleanItem);
          }
        }
        continue;
      }

      // Capture architecture prose summary sentences
      if (
        currentSection === 'architecture' &&
        !trimmed.startsWith('!') &&
        !trimmed.startsWith('[!') &&
        !trimmed.startsWith('>') &&
        !trimmed.startsWith('<img') &&
        !trimmed.startsWith('---')
      ) {
        const cleanPara = stripInlineFormatting(trimmed);
        if (
          cleanPara.length >= 28 &&
          cleanPara.length <= 260 &&
          !/(back to top|table of contents)/i.test(cleanPara)
        ) {
          architectureNotes.push(cleanPara);
        }
        continue;
      }

      // Extract overview prose paragraph
      if (
        !overviewText &&
        currentSection === 'intro' &&
        !trimmed.startsWith('!') &&
        !trimmed.startsWith('[!') &&
        !trimmed.startsWith('>') &&
        !trimmed.startsWith('<img') &&
        !trimmed.startsWith('---')
      ) {
        const cleanPara = stripInlineFormatting(trimmed);
        if (cleanPara.length >= 38) {
          overviewText = cleanPara;
        }
      }
    }

    const featureGroups: StructuredFeatureGroup[] = Array.from(featureGroupsMap.entries())
      .map(([title, items]) => ({ title, items }))
      .filter((g) => g.items.length > 0)
      .slice(0, 8);

    return {
      overviewText,
      features: Array.from(new Set(features)).slice(0, 28),
      featureGroups,
      techPackages: Array.from(new Set(techPackages)).slice(0, 20),
      techStackRows: techStackRows.slice(0, 20),
      architectureNotes: Array.from(new Set(architectureNotes)).slice(0, 12),
      caseStudyHighlights: Array.from(new Set(caseStudyHighlights)).slice(0, 8),
      roadmapItems: Array.from(new Set(roadmapItems)).slice(0, 8),
      knownLimitations: Array.from(new Set(knownLimitations)).slice(0, 8),
      folderTree,
      dataFlowDiagram,
      badges: badges.slice(0, 10),
      screenshots,
    };
  } catch {
    return emptyResult;
  }
}

export function formatReadableScreenName(url: string, index: number): string {
  try {
    if (typeof url !== 'string' || !url.trim()) return `Screen ${index + 1}`;
    const clean = url.split('?')[0].split('/').pop() || '';
    const base = clean.replace(/\.(png|jpe?g|webp|gif)$/i, '');
    if (!base) return `Screen ${index + 1}`;
    const words = base
      .replace(/[_-]+/g, ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .trim();
    return words.length > 26 ? `${words.slice(0, 24)}…` : words;
  } catch {
    return `Screen ${index + 1}`;
  }
}

/**
 * Groups large arrays of up to 40+ mobile screenshots into clean domain categories
 * based on filename semantics so large apps remain scannable and fast to browse.
 */
export function groupScreenshotsByCategory(
  urls: string[],
  lang: 'en' | 'ar'
): ScreenshotCategoryGroup[] {
  const safeUrls = Array.isArray(urls)
    ? urls.filter((u): u is string => typeof u === 'string' && u.trim().length > 0)
    : [];

  const fallbackAllGroup: ScreenshotCategoryGroup = {
    id: 'all',
    label: lang === 'ar' ? `الكل (${safeUrls.length})` : `All (${safeUrls.length})`,
    items: safeUrls.map((url, idx) => ({
      url,
      label: formatReadableScreenName(url, idx),
      globalIndex: idx,
    })),
  };

  try {
    const defs: Array<{ id: string; labelEn: string; labelAr: string; regex: RegExp }> = [
      {
        id: 'home',
        labelEn: 'Home & Explore',
        labelAr: 'الرئيسية والاستكشاف',
        regex: /(home|main|feed|dashboard|general|discover|start|category|categories|sunny|cloudy|rainy|snowy)/i,
      },
      {
        id: 'interactive',
        labelEn: 'Core Flows & Actions',
        labelAr: 'العمليات والتفاعل',
        regex: /(quiz|mcq|typing|score|cart|chat|sender|manage|add|edit|topic|result|family|colors|numbers|phrases)/i,
      },
      {
        id: 'detail',
        labelEn: 'Details & Media',
        labelAr: 'التفاصيل والوسائط',
        regex: /(detail|product|movie|tv|anime|trailer|player|review|article|webview|quote|business|sports|tech)/i,
      },
      {
        id: 'auth',
        labelEn: 'Onboarding & Search',
        labelAr: 'البداية والبحث',
        regex: /(login|auth|signup|register|password|splash|loading|search|filter|library|setting|profile|secure)/i,
      },
    ];

    const buckets: Record<string, Array<{ url: string; label: string; globalIndex: number }>> = {};
    const otherItems: Array<{ url: string; label: string; globalIndex: number }> = [];

    safeUrls.forEach((url, idx) => {
      const label = formatReadableScreenName(url, idx);
      const filename = (url.split('?')[0].split('/').pop() || '').toLowerCase();
      const matched = defs.find((d) => d.regex.test(filename));
      if (matched) {
        if (!buckets[matched.id]) buckets[matched.id] = [];
        buckets[matched.id].push({ url, label, globalIndex: idx });
      } else {
        otherItems.push({ url, label, globalIndex: idx });
      }
    });

    const groups: ScreenshotCategoryGroup[] = [fallbackAllGroup];

    const activeBuckets = defs.filter((d) => (buckets[d.id]?.length || 0) > 0);
    if (safeUrls.length >= 5 && activeBuckets.length >= 2) {
      activeBuckets.forEach((d) => {
        const items = buckets[d.id];
        groups.push({
          id: d.id,
          label: `${lang === 'ar' ? d.labelAr : d.labelEn} (${items.length})`,
          items,
        });
      });

      if (otherItems.length > 0) {
        groups.push({
          id: 'other',
          label: lang === 'ar' ? `أخرى (${otherItems.length})` : `More (${otherItems.length})`,
          items: otherItems,
        });
      }
    }

    return groups;
  } catch {
    return [fallbackAllGroup];
  }
}
