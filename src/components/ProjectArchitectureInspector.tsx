import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Layers,
  Smartphone,
  GitBranch,
  Database,
  ArrowRight,
  ArrowDown,
  FolderTree,
  Folder,
  FolderOpen,
  FileCode2,
  Terminal,
  Copy,
  Check,
  Workflow,
  ChevronRight,
  ChevronDown,
  LayoutGrid,
  Cpu,
  HardDrive,
  Wifi,
  ShieldCheck,
  Play,
  Pause,
  Code2,
  FolderKanban,
} from 'lucide-react';
import { Project } from '../data/portfolioData';
import { RepoReleaseInfo } from '../services/githubService';
import { copyToClipboard } from '../utils/clipboard';
import { useToast } from '../context/ToastContext';
import {
  parseAsciiFolderTree,
  buildFallbackArchitectureTree,
  countTreeNodes,
  FolderTreeNode,
  FolderLayerHint,
} from '../utils/folderTreeParser';

type ArchLayerId = 'presentation' | 'domain' | 'data';
type InspectorViewMode = 'all' | 'visual' | 'technical';
type FolderViewStyle = 'explorer' | 'ascii';

interface ProjectArchitectureInspectorProps {
  lang: 'en' | 'ar';
  dir: 'ltr' | 'rtl';
  project: Project;
  repoName: string;
  githubRepoUrl: string;
  techStack: string[];
  architectureNotes: string[];
  caseStudyHighlights?: string[];
  folderTree?: string;
  dataFlowDiagram?: string;
  releaseInfo: RepoReleaseInfo;
  realApkSizeLabel: string | null;
}

const LAYER_ORDER: ArchLayerId[] = ['presentation', 'domain', 'data'];

const LAYER_FOLDER_COLORS: Record<
  FolderLayerHint,
  { icon: string; badge: string; labelEn: string; labelAr: string }
> = {
  presentation: {
    icon: 'text-[#0284ff] dark:text-[#38bdf8]',
    badge: 'text-[#0369a1] dark:text-[#38bdf8]',
    labelEn: 'UI & State',
    labelAr: 'واجهة وحالة',
  },
  domain: {
    icon: 'text-emerald-600 dark:text-emerald-400',
    badge: 'text-emerald-700 dark:text-emerald-400',
    labelEn: 'Domain',
    labelAr: 'منطق الأعمال',
  },
  data: {
    icon: 'text-violet-600 dark:text-violet-400',
    badge: 'text-violet-700 dark:text-violet-400',
    labelEn: 'Data & APIs',
    labelAr: 'بيانات ومصادر',
  },
  core: {
    icon: 'text-amber-600 dark:text-amber-400',
    badge: 'text-amber-700 dark:text-amber-400',
    labelEn: 'Core Config',
    labelAr: 'إعدادات أساسية',
  },
  other: {
    icon: 'text-slate-500 dark:text-slate-400',
    badge: 'text-slate-500 dark:text-slate-400',
    labelEn: 'Module',
    labelAr: 'وحدة',
  },
};

const InlineCopyButton: React.FC<{
  value: string;
  label?: string;
  lang: 'en' | 'ar';
}> = ({ value, label, lang }) => {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  return (
    <button
      type="button"
      onClick={async () => {
        const ok = await copyToClipboard(value);
        if (!ok) return;
        setCopied(true);
        showToast({
          message: lang === 'ar' ? 'تم النسخ للحافظة' : 'Copied to clipboard',
          detail: value.split('\n')[0],
        });
        window.setTimeout(() => setCopied(false), 1800);
      }}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors cursor-pointer text-[11px] font-mono shrink-0"
    >
      {copied ? (
        <>
          <Check size={12} className="text-emerald-400" />
          <span className="text-emerald-400">{lang === 'ar' ? 'تم' : 'Copied'}</span>
        </>
      ) : (
        <>
          <Copy size={12} />
          <span>{label || (lang === 'ar' ? 'نسخ' : 'Copy')}</span>
        </>
      )}
    </button>
  );
};

function classifyStackByLayer(stack: string[]): Record<ArchLayerId, string[]> {
  const presentation: string[] = [];
  const domain: string[] = [];
  const data: string[] = [];

  for (const raw of stack) {
    if (!raw || raw.length > 28) continue;
    const lower = raw.toLowerCase();
    if (
      lower.includes('hive') ||
      lower.includes('dio') ||
      lower.includes('http') ||
      lower.includes('retrofit') ||
      lower.includes('firebase') ||
      lower.includes('firestore') ||
      lower.includes('api') ||
      lower.includes('sqlite') ||
      lower.includes('shared') ||
      lower.includes('cache') ||
      lower.includes('json')
    ) {
      data.push(raw);
    } else if (
      lower.includes('clean') ||
      lower.includes('solid') ||
      lower.includes('dart') ||
      lower.includes('usecase') ||
      lower.includes('repository') ||
      lower.includes('entity') ||
      lower.includes('getit') ||
      lower.includes('di') ||
      lower.includes('either')
    ) {
      domain.push(raw);
    } else {
      presentation.push(raw);
    }
  }

  return {
    presentation:
      presentation.length > 0 ? presentation.slice(0, 6) : ['Flutter UI', 'Cubit / BLoC'],
    domain: domain.length > 0 ? domain.slice(0, 6) : ['Pure Dart', 'Clean Architecture'],
    data: data.length > 0 ? data.slice(0, 6) : ['Repository Impl', 'Datasources'],
  };
}

function collectFolderIds(nodes: FolderTreeNode[]): string[] {
  const ids: string[] = [];
  const walk = (items: FolderTreeNode[]) => {
    for (const n of items) {
      if (n.type === 'folder' && n.children.length > 0) {
        ids.push(n.id);
        walk(n.children);
      }
    }
  };
  walk(nodes);
  return ids;
}

const InteractiveTreeRow: React.FC<{
  node: FolderTreeNode;
  depth: number;
  expandedIds: Set<string>;
  onToggle: (id: string) => void;
  lang: 'en' | 'ar';
  prefersReducedMotion: boolean;
}> = ({ node, depth, expandedIds, onToggle, lang, prefersReducedMotion }) => {
  const isFolder = node.type === 'folder';
  const hasChildren = isFolder && node.children.length > 0;
  const isExpanded = expandedIds.has(node.id);
  const meta = LAYER_FOLDER_COLORS[node.layer] || LAYER_FOLDER_COLORS.other;

  return (
    <div>
      <div
        className={`group flex items-center justify-between gap-3 py-1.5 px-2.5 rounded-xl transition-colors ${
          hasChildren
            ? 'hover:bg-slate-100/90 dark:hover:bg-white/[0.045] cursor-pointer'
            : 'hover:bg-slate-50/90 dark:hover:bg-white/[0.025]'
        }`}
        style={{ paddingLeft: `${depth * 18 + 10}px` }}
        onClick={hasChildren ? () => onToggle(node.id) : undefined}
        role={hasChildren ? 'button' : undefined}
        tabIndex={hasChildren ? 0 : undefined}
        aria-expanded={hasChildren ? isExpanded : undefined}
        onKeyDown={
          hasChildren
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onToggle(node.id);
                }
              }
            : undefined
        }
      >
        <div className="flex items-center gap-2 min-w-0">
          {hasChildren ? (
            <ChevronDown
              size={13}
              className={`text-slate-400 shrink-0 transition-transform duration-150 ${
                isExpanded ? 'rotate-0' : '-rotate-90'
              }`}
            />
          ) : (
            <span className="w-[13px] shrink-0" aria-hidden="true" />
          )}

          {isFolder ? (
            isExpanded && hasChildren ? (
              <FolderOpen size={15} className={`${meta.icon} shrink-0`} />
            ) : (
              <Folder size={15} className={`${meta.icon} shrink-0`} />
            )
          ) : (
            <FileCode2 size={14} className="text-slate-400 dark:text-slate-500 shrink-0" />
          )}

          <span
            className={`font-mono text-xs shrink-0 ${
              isFolder
                ? 'font-semibold text-slate-900 dark:text-slate-100'
                : 'font-normal text-slate-600 dark:text-slate-300'
            }`}
          >
            {node.name}
            {isFolder ? '/' : ''}
          </span>

          {node.note && (
            <span className="hidden sm:inline text-[11px] text-slate-400 dark:text-slate-500 truncate min-w-0">
              · {node.note}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isFolder && node.layer !== 'other' && (
            <span className={`text-[10.5px] font-medium whitespace-nowrap ${meta.badge}`}>
              {lang === 'ar' ? meta.labelAr : meta.labelEn}
            </span>
          )}
          {hasChildren && (
            <span className="text-[10px] font-mono tabular-nums text-slate-400 dark:text-slate-500">
              {node.children.length}
            </span>
          )}
        </div>
      </div>

      {hasChildren && isExpanded && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="relative"
        >
          <span
            aria-hidden="true"
            className="absolute top-0 bottom-1 w-px bg-slate-200/85 dark:bg-white/[0.07]"
            style={{ left: `${depth * 18 + 16}px` }}
          />
          {node.children.map((child) => (
            <InteractiveTreeRow
              key={child.id}
              node={child}
              depth={depth + 1}
              expandedIds={expandedIds}
              onToggle={onToggle}
              lang={lang}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
};

export const ProjectArchitectureInspector: React.FC<ProjectArchitectureInspectorProps> = ({
  lang,
  dir,
  project,
  repoName,
  githubRepoUrl,
  techStack,
  architectureNotes,
  caseStudyHighlights = [],
  folderTree,
  dataFlowDiagram,
  releaseInfo,
  realApkSizeLabel,
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [viewMode, setViewMode] = useState<InspectorViewMode>('all');
  const [folderViewStyle, setFolderViewStyle] = useState<FolderViewStyle>('explorer');
  const [activeLayer, setActiveLayer] = useState<ArchLayerId>('presentation');
  const [prevLayerIdx, setPrevLayerIdx] = useState<number>(0);
  const [flowPulseKey, setFlowPulseKey] = useState<number>(0);
  const [isAutoStepping, setIsAutoStepping] = useState<boolean>(false);

  const isRtl = dir === 'rtl';
  const showVisualSection = viewMode === 'all' || viewMode === 'visual';
  const showTechnicalSection = viewMode === 'all' || viewMode === 'technical';
  const layerTechMap = useMemo(() => classifyStackByLayer(techStack), [techStack]);

  const selectLayer = (nextId: ArchLayerId, stopAutoPlay = true) => {
    if (stopAutoPlay) setIsAutoStepping(false);
    const currentIdx = LAYER_ORDER.indexOf(activeLayer);
    const targetIdx = LAYER_ORDER.indexOf(nextId);
    setPrevLayerIdx(currentIdx);
    setActiveLayer(nextId);
    setFlowPulseKey((k) => k + 1);
    return targetIdx;
  };

  useEffect(() => {
    if (!isAutoStepping || viewMode === 'technical') return;
    const timer = window.setInterval(() => {
      setActiveLayer((prev) => {
        const curIdx = LAYER_ORDER.indexOf(prev);
        setPrevLayerIdx(curIdx);
        setFlowPulseKey((k) => k + 1);
        return LAYER_ORDER[(curIdx + 1) % LAYER_ORDER.length];
      });
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isAutoStepping, viewMode]);

  const handleStepNext = () => {
    setIsAutoStepping(false);
    const curIdx = LAYER_ORDER.indexOf(activeLayer);
    const nextId = LAYER_ORDER[(curIdx + 1) % LAYER_ORDER.length];
    selectLayer(nextId, false);
  };

  const activeLayerIdx = LAYER_ORDER.indexOf(activeLayer);
  const isReturningFlow = activeLayerIdx < prevLayerIdx;

  // Stabilize techStack dependency by serialized key so live metadata re-renders never wipe expanded folders
  const techStackKey = useMemo(
    () => (Array.isArray(techStack) ? techStack.join('|') : ''),
    [techStack]
  );

  // Parse folderTree from GitHub README when available, otherwise derive Clean Architecture blueprint
  const { treeNodes, isLiveGithubTree } = useMemo(() => {
    if (folderTree) {
      const parsed = parseAsciiFolderTree(folderTree);
      if (parsed.length > 0) {
        return { treeNodes: parsed, isLiveGithubTree: true };
      }
    }
    return {
      treeNodes: buildFallbackArchitectureTree(repoName, techStack),
      isLiveGithubTree: false,
    };
  }, [folderTree, repoName, techStackKey]);

  const allExpandableIds = useMemo(() => collectFolderIds(treeNodes), [treeNodes]);
  const treeStats = useMemo(() => countTreeNodes(treeNodes), [treeNodes]);

  const initializedRepoRef = useRef<string>(repoName);
  const userTouchedFoldersRef = useRef<boolean>(false);
  const expandAllActiveRef = useRef<boolean>(false);

  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    treeNodes.forEach((n) => {
      if (n.type === 'folder') initial.add(n.id);
      n.children.forEach((c) => {
        if (c.type === 'folder') initial.add(c.id);
      });
    });
    return initial;
  });

  useEffect(() => {
    if (initializedRepoRef.current !== repoName) {
      initializedRepoRef.current = repoName;
      userTouchedFoldersRef.current = false;
      expandAllActiveRef.current = false;
      const initial = new Set<string>();
      treeNodes.forEach((n) => {
        if (n.type === 'folder') initial.add(n.id);
        n.children.forEach((c) => {
          if (c.type === 'folder') initial.add(c.id);
        });
      });
      setExpandedIds(initial);
      return;
    }

    if (expandAllActiveRef.current) {
      setExpandedIds(new Set(allExpandableIds));
      return;
    }

    if (!userTouchedFoldersRef.current && isLiveGithubTree) {
      setExpandedIds((prev) => {
        const next = new Set(prev);
        treeNodes.forEach((n) => {
          if (n.type === 'folder') next.add(n.id);
          n.children.forEach((c) => {
            if (c.type === 'folder') next.add(c.id);
          });
        });
        return next;
      });
    }
  }, [repoName, treeNodes, allExpandableIds, isLiveGithubTree]);

  const toggleFolderId = (id: string) => {
    userTouchedFoldersRef.current = true;
    expandAllActiveRef.current = false;
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allExpanded =
    allExpandableIds.length > 0 && allExpandableIds.every((id) => expandedIds.has(id));

  const handleToggleAllFolders = () => {
    userTouchedFoldersRef.current = true;
    if (allExpanded) {
      expandAllActiveRef.current = false;
      setExpandedIds(new Set(treeNodes.map((n) => n.id)));
    } else {
      expandAllActiveRef.current = true;
      setExpandedIds(new Set(allExpandableIds));
    }
  };

  const layers = useMemo(
    () => [
      {
        id: 'presentation' as ArchLayerId,
        step: '01',
        title: lang === 'ar' ? 'طبقة العرض والحالة' : 'Presentation Layer',
        shortTitle: lang === 'ar' ? '١. الواجهة والحالة' : '1. Presentation',
        subtitle: lang === 'ar' ? 'الشاشات وإدارة الحالة' : 'UI Screens & State Cubits',
        colorClass: 'text-[#0369a1] dark:text-[#38bdf8]',
        ringColor: 'border-[#0284ff] shadow-[0_0_0_2px_rgba(2,132,255,0.2)]',
        bgActive: 'bg-[#0284ff]/[0.07] dark:bg-[#0284ff]/[0.13]',
        dotColor: 'bg-[#0284ff]',
        pillClass: 'bg-[#0284ff]/10 text-[#0369a1] dark:text-[#38bdf8] border-[#0284ff]/20',
        icon: Smartphone,
        description:
          project.architecture?.presentationLayer ||
          (lang === 'ar'
            ? 'واجهات فلاتر المتجاوبة، الشاشات، ومستمعو الحالة (Cubit / BlocBuilder) دون أي منطق بيانات مباشر.'
            : 'Responsive Flutter screens, reusable widgets, and BLoC/Cubit state consumers decoupled from data sources.'),
        inputSignal:
          lang === 'ar'
            ? 'تفاعل المستخدم ← إرسال حدث إلى Cubit / BLoC'
            : 'User Gesture → Dispatch Cubit / BLoC Event',
        outputSignal:
          lang === 'ar'
            ? 'تحديث ذكي للواجهة حسب الحالة الجديدة'
            : 'Targeted BlocBuilder Rebuild from Emitted State',
        packages: layerTechMap.presentation,
      },
      {
        id: 'domain' as ArchLayerId,
        step: '02',
        title: lang === 'ar' ? 'طبقة المنطق والكيانات' : 'Domain Layer',
        shortTitle: lang === 'ar' ? '٢. المنطق والكيانات' : '2. Domain',
        subtitle: lang === 'ar' ? 'منطق الأعمال النقي' : 'Use Cases & Contracts',
        colorClass: 'text-emerald-700 dark:text-emerald-400',
        ringColor: 'border-emerald-500 shadow-[0_0_0_2px_rgba(16,185,129,0.2)]',
        bgActive: 'bg-emerald-500/[0.07] dark:bg-emerald-500/[0.13]',
        dotColor: 'bg-emerald-500',
        pillClass: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
        icon: GitBranch,
        description:
          project.architecture?.domainLayer ||
          (lang === 'ar'
            ? 'منطق الأعمال النقي (Pure Dart)، الكيانات المستقلة، وحالات الاستخدام وعقود المستودعات.'
            : 'Pure Dart business rules, immutable entities, use cases, and abstract repository contracts.'),
        inputSignal:
          lang === 'ar'
            ? 'استدعاء UseCase لتنفيذ قاعدة العمل المحددة'
            : 'Invoke Typed UseCase with Validated Params',
        outputSignal:
          lang === 'ar'
            ? 'إرجاع نتيجة موثقة (Success Entity / Failure)'
            : 'Return Deterministic Entity or Typed Failure',
        packages: layerTechMap.domain,
      },
      {
        id: 'data' as ArchLayerId,
        step: '03',
        title: lang === 'ar' ? 'طبقة البيانات والمصادر' : 'Data Layer',
        shortTitle: lang === 'ar' ? '٣. البيانات والمصادر' : '3. Data',
        subtitle: lang === 'ar' ? 'التخزين المحلي والـ APIs' : 'Local Storage & APIs',
        colorClass: 'text-violet-700 dark:text-violet-400',
        ringColor: 'border-violet-500 shadow-[0_0_0_2px_rgba(139,92,246,0.2)]',
        bgActive: 'bg-violet-500/[0.07] dark:bg-violet-500/[0.13]',
        dotColor: 'bg-violet-500',
        pillClass: 'bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/20',
        icon: Database,
        description:
          project.architecture?.dataLayer ||
          (lang === 'ar'
            ? 'تنفيذ المستودعات، نماذج DTO، والتكامل بين التخزين المحلي (Hive) أو الشبكة (REST / Firebase).'
            : 'Repository implementations, JSON/DTO mapping, local Hive caching, and REST/Firebase data sources.'),
        inputSignal:
          lang === 'ar'
            ? 'قراءة البيانات من التخزين المحلي أو الشبكة'
            : 'Query Local Cache First or Remote Endpoint',
        outputSignal:
          lang === 'ar'
            ? 'تحويل DTO إلى Domain Entity وحفظ التحديثات'
            : 'Map Raw DTO to Clean Entity & Persist Cache',
        packages: layerTechMap.data,
      },
    ],
    [lang, project.architecture, layerTechMap]
  );

  const activeLayerObj = layers.find((l) => l.id === activeLayer) || layers[0];

  const visualCards = [
    project.architecture?.stateManagementPattern && {
      icon: Cpu,
      title: lang === 'ar' ? 'نمط إدارة الحالة' : 'State Pattern',
      value: project.architecture.stateManagementPattern,
      accent: 'text-[#0369a1] dark:text-[#38bdf8] bg-[#0284ff]/10 border-[#0284ff]/20',
    },
    project.architecture?.storageStrategy && {
      icon: HardDrive,
      title: lang === 'ar' ? 'استراتيجية التخزين' : 'Local Persistence',
      value: project.architecture.storageStrategy,
      accent: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    },
    project.architecture?.networkingStrategy && {
      icon: Wifi,
      title: lang === 'ar' ? 'الشبكة والاتصال' : 'Networking & Sync',
      value: project.architecture.networkingStrategy,
      accent: 'text-violet-700 dark:text-violet-400 bg-violet-500/10 border-violet-500/20',
    },
  ].filter(Boolean) as Array<{
    icon: React.FC<{ size?: number; className?: string }>;
    title: string;
    value: string;
    accent: string;
  }>;

  return (
    <div className="space-y-6">
      {/* Header Row with Clean Primary vs Technical GitHub Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h4 className="font-display text-base sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers size={19} className="text-[#0369a1] dark:text-[#38bdf8] shrink-0" />
            <span>
              {lang === 'ar'
                ? 'المعمارية وتدفق البيانات'
                : 'Architecture & Data Flow'}
            </span>
          </h4>
          <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
            {viewMode === 'all'
              ? lang === 'ar'
                ? 'مخطط Clean Architecture التفاعلي مع تقسيمة مجلدات المستودع وتدفق البيانات المباشر من GitHub'
                : 'Interactive Clean Architecture workflow paired with live GitHub repository folder structure & data flow'
              : viewMode === 'visual'
              ? lang === 'ar'
                ? 'عرض تفاعلي لمراحل Clean Architecture — اضغط على أي مرحلة لتتبع التدفق خطوة بخطوة'
                : 'Interactive Clean Architecture workflow — click any stage to animate state & data flow step by step'
              : lang === 'ar'
              ? 'مستكشف المجلدات التفاعلي + هيكل GitHub الأصلي وأوامر التشغيل'
              : 'Interactive folder breakdown, original GitHub ASCII tree & developer CLI commands'}
          </p>
        </div>

        {/* Clean Segmented View Toggle */}
        <div className="inline-flex flex-wrap items-center p-1 rounded-xl bg-slate-100 dark:bg-[#0c1018] border border-slate-200/90 dark:border-white/10 self-start sm:self-auto shrink-0 gap-1">
          <button
            type="button"
            onClick={() => setViewMode('all')}
            aria-pressed={viewMode === 'all'}
            className={`inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 min-h-[38px] sm:min-h-[34px] rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              viewMode === 'all'
                ? 'bg-white dark:bg-[#172033] text-[#0369a1] dark:text-[#38bdf8] shadow-xs border border-slate-200/70 dark:border-white/10'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers size={13.5} className="shrink-0" />
            <span>{lang === 'ar' ? 'العرض الشامل' : 'Full Blueprint'}</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('visual')}
            aria-pressed={viewMode === 'visual'}
            className={`inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 min-h-[38px] sm:min-h-[34px] rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              viewMode === 'visual'
                ? 'bg-white dark:bg-[#172033] text-[#0369a1] dark:text-[#38bdf8] shadow-xs border border-slate-200/70 dark:border-white/10'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <LayoutGrid size={13.5} className="shrink-0" />
            <span>{lang === 'ar' ? 'مسار المعمارية' : 'Workflow Only'}</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('technical')}
            aria-pressed={viewMode === 'technical'}
            className={`inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 min-h-[38px] sm:min-h-[34px] rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              viewMode === 'technical'
                ? 'bg-white dark:bg-[#172033] text-[#0369a1] dark:text-[#38bdf8] shadow-xs border border-slate-200/70 dark:border-white/10'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FolderTree size={13.5} className="shrink-0" />
            <span>{lang === 'ar' ? 'الفولدرات والأوامر' : 'Folders & CLI'}</span>
          </button>
        </div>
      </div>

      {showVisualSection && (
        <div className="space-y-5">
          {/* Interactive Clean 3-Layer Animated Workflow Diagram */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0d111a] p-4 sm:p-6 space-y-5 shadow-xs">
            {/* Workflow Stepper Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-slate-100 dark:border-white/[0.07]">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold tabular-nums text-[#0369a1] dark:text-[#38bdf8]">
                  {lang === 'ar'
                    ? `المرحلة 0${activeLayerIdx + 1} / 03`
                    : `Step 0${activeLayerIdx + 1} / 03`}
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {lang === 'ar'
                    ? 'اضغط على أي طبقة لتتبع المسار'
                    : 'Click any layer to step through'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsAutoStepping((prev) => !prev)}
                  aria-pressed={isAutoStepping}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isAutoStepping
                      ? 'bg-[#0284ff]/12 border-[#0284ff]/35 text-[#0369a1] dark:text-[#38bdf8]'
                      : 'bg-slate-100 dark:bg-white/[0.06] border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-[#0284ff]/40'
                  }`}
                >
                  {isAutoStepping ? <Pause size={12.5} /> : <Play size={12.5} />}
                  <span>
                    {isAutoStepping
                      ? lang === 'ar'
                        ? 'إيقاف العرض'
                        : 'Pause Flow'
                      : lang === 'ar'
                      ? 'تشغيل تلقائي'
                      : 'Auto Play'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleStepNext}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-xl bg-[#0284ff] hover:bg-[#0070e0] text-white border border-[#0284ff] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                >
                  <Workflow size={13} />
                  <span>{lang === 'ar' ? 'الخطوة التالية' : 'Next Step'}</span>
                  <ChevronRight size={13} className={isRtl ? 'rotate-180' : ''} />
                </button>
              </div>
            </div>

            {/* Smooth Progress Rail Across 3 Stages */}
            <div
              aria-hidden="true"
              className="h-1 w-full rounded-full bg-slate-100 dark:bg-white/[0.06] overflow-hidden"
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#0284ff] via-emerald-500 to-violet-500 origin-left"
                initial={false}
                animate={{
                  scaleX: (activeLayerIdx + 1) / layers.length,
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 280, damping: 28 }
                }
                style={{ transformOrigin: isRtl ? 'right center' : 'left center' }}
              />
            </div>

            {/* 3 Interactive Layer Cards + Animated Directional Bridges */}
            <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
              {layers.map((layer, index) => {
                const Icon = layer.icon;
                const isSelected = activeLayer === layer.id;
                const isPassed = index <= activeLayerIdx;
                const isBridgeActive =
                  index === activeLayerIdx - 1 ||
                  (isReturningFlow && index === activeLayerIdx);

                return (
                  <React.Fragment key={layer.id}>
                    <motion.button
                      type="button"
                      onClick={() => selectLayer(layer.id)}
                      aria-pressed={isSelected}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              scale: isSelected ? 1.015 : 1,
                              opacity: isPassed ? 1 : 0.78,
                            }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 26 }
                      }
                      className={`relative md:col-span-3 text-start p-4 rounded-2xl border transition-colors cursor-pointer flex flex-col gap-2.5 min-h-[118px] ${
                        isSelected
                          ? `${layer.ringColor} ${layer.bgActive}`
                          : 'border-slate-200/85 dark:border-white/10 bg-slate-50/75 dark:bg-white/[0.025] hover:border-slate-300 dark:hover:border-white/20'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId={`arch-active-indicator-${repoName}`}
                          aria-hidden="true"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 380, damping: 30 }
                          }
                          className={`absolute top-2.5 end-2.5 w-2 h-2 rounded-full ${layer.dotColor}`}
                        />
                      )}

                      <div className="flex items-center justify-between gap-2 pe-3">
                        <span className={`inline-flex items-center gap-2 text-xs font-bold ${layer.colorClass}`}>
                          <motion.span
                            animate={
                              prefersReducedMotion
                                ? undefined
                                : isSelected
                                ? { scale: [1, 1.12, 1] }
                                : { scale: 1 }
                            }
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${layer.pillClass}`}
                          >
                            <Icon size={14} />
                          </motion.span>
                          <span>{layer.shortTitle}</span>
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-slate-400 dark:text-slate-500 tabular-nums">
                          {layer.step}
                        </span>
                      </div>

                      <p className="text-[13px] font-bold text-slate-900 dark:text-white leading-snug">
                        {layer.subtitle}
                      </p>

                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate mt-auto">
                        {layer.packages.slice(0, 2).join(' · ')}
                      </div>
                    </motion.button>

                    {index < layers.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="md:col-span-1 flex md:flex-col items-center justify-center gap-1.5 py-1.5 text-slate-400 dark:text-slate-500 relative"
                      >
                        {/* Desktop Horizontal Animated Pipeline */}
                        <div className="hidden md:flex flex-col items-center gap-1 w-full">
                          <div className="relative w-full h-7 flex items-center justify-center">
                            <div className="w-full h-[2px] rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden relative">
                              <motion.div
                                className="h-full w-full bg-gradient-to-r from-[#0284ff] to-emerald-400"
                                initial={false}
                                animate={{
                                  opacity: activeLayerIdx > index ? 1 : 0.18,
                                }}
                                transition={{ duration: 0.25 }}
                              />
                            </div>

                            {/* Traveling Signal Orb on Click / Step */}
                            {!prefersReducedMotion && isBridgeActive && (
                              <motion.span
                                key={`orb-h-${index}-${flowPulseKey}`}
                                initial={{
                                  x: isRtl
                                    ? isReturningFlow
                                      ? -18
                                      : 18
                                    : isReturningFlow
                                    ? 18
                                    : -18,
                                  opacity: 0,
                                  scale: 0.6,
                                }}
                                animate={{
                                  x: isRtl
                                    ? isReturningFlow
                                      ? 18
                                      : -18
                                    : isReturningFlow
                                    ? -18
                                    : 18,
                                  opacity: [0, 1, 1, 0],
                                  scale: [0.7, 1.15, 0.85],
                                }}
                                transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
                                className="absolute w-2.5 h-2.5 rounded-full bg-[#0284ff] shadow-[0_0_10px_rgba(2,132,255,0.85)]"
                              />
                            )}

                            <span
                              className={`relative z-10 inline-flex items-center justify-center w-6 h-6 rounded-full border transition-colors ${
                                activeLayerIdx > index
                                  ? 'bg-[#0284ff] border-[#0284ff] text-white'
                                  : 'bg-white dark:bg-[#0d111a] border-slate-200 dark:border-white/12 text-slate-400'
                              }`}
                            >
                              <ArrowRight
                                size={12}
                                className={`${isRtl ? 'rotate-180' : ''} transition-transform duration-200 ${
                                  isReturningFlow && isBridgeActive ? 'scale-x-[-1]' : ''
                                }`}
                              />
                            </span>
                          </div>

                          <span className="text-[10px] font-mono font-medium text-slate-500 dark:text-slate-400">
                            {index === 0 ? 'UseCase' : 'Repo'}
                          </span>
                        </div>

                        {/* Mobile Vertical Animated Connector */}
                        <div className="md:hidden flex items-center gap-2">
                          <span
                            className={`inline-flex items-center justify-center w-7 h-7 rounded-full border transition-colors ${
                              activeLayerIdx > index
                                ? 'bg-[#0284ff] border-[#0284ff] text-white'
                                : 'bg-slate-100 dark:bg-white/[0.05] border-slate-200 dark:border-white/10 text-slate-400'
                            }`}
                          >
                            <ArrowDown size={13} />
                          </span>
                          <span className="text-[10px] font-mono font-medium text-slate-500 dark:text-slate-400">
                            {index === 0 ? 'UseCase' : 'Repo'}
                          </span>
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Animated Active Layer Detail Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLayerObj.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="pt-5 border-t border-slate-200/80 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
              >
                <div className="lg:col-span-7 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`font-display text-base font-extrabold ${activeLayerObj.colorClass}`}>
                        {activeLayerObj.title}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                        ·
                      </span>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {repoName}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {activeLayerObj.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-mono font-semibold text-slate-600 dark:text-[#7DD3FC]">
                    {activeLayerObj.packages.map((pkg, idx) => (
                      <React.Fragment key={pkg}>
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                            ·
                          </span>
                        )}
                        <span>{pkg}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-slate-50/90 dark:bg-[#131926] border border-slate-200/85 dark:border-white/10 p-4 space-y-3 flex flex-col justify-center">
                  <div className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400">
                    {lang === 'ar' ? 'اتجاه تدفق الطلب والنتيجة' : 'Request & Response Flow'}
                  </div>
                  <div className="space-y-2.5 text-xs">
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, x: isRtl ? 10 : -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white dark:bg-[#0c111d] border border-slate-200/70 dark:border-white/[0.06]"
                    >
                      <span className="font-mono font-bold text-[#0284ff] dark:text-[#38bdf8] shrink-0">
                        IN →
                      </span>
                      <span className="text-slate-700 dark:text-slate-200 leading-relaxed">
                        {activeLayerObj.inputSignal}
                      </span>
                    </motion.div>
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, x: isRtl ? -10 : 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white dark:bg-[#0c111d] border border-slate-200/70 dark:border-white/[0.06]"
                    >
                      <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                        OUT ←
                      </span>
                      <span className="text-slate-700 dark:text-slate-200 leading-relaxed">
                        {activeLayerObj.outputSignal}
                      </span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Clean Engineering Architecture Choices Grid */}
          {visualCards.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {visualCards.map((card) => {
                const CardIcon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0d111a] p-4 sm:p-5 space-y-2.5 shadow-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${card.accent}`}
                      >
                        <CardIcon size={15} />
                      </span>
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {card.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {card.value}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Clean Verified Metrics & Distribution Strip */}
          {(project.metrics?.offlineSupport ||
            project.metrics?.liveStatus ||
            realApkSizeLabel ||
            releaseInfo?.tagName) && (
            <div className="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/75 dark:bg-white/[0.02] p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {project.metrics?.offlineSupport && (
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    <ShieldCheck size={12} className="text-purple-500 shrink-0" />
                    <span>{lang === 'ar' ? 'العمل بدون إنترنت' : 'Offline Mode'}</span>
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-purple-700 dark:text-purple-400">
                    {project.metrics.offlineSupport}
                  </div>
                </div>
              )}
              {project.metrics?.liveStatus && (
                <div className="space-y-1">
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {lang === 'ar' ? 'حالة النشر' : 'Distribution'}
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
                    {project.metrics.liveStatus}
                  </div>
                </div>
              )}
              {releaseInfo?.tagName && (
                <div className="space-y-1">
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {lang === 'ar' ? 'إصدار GitHub' : 'GitHub Release'}
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-[#0369a1] dark:text-cyan-400 font-mono tabular-nums">
                    {releaseInfo.tagName}
                  </div>
                </div>
              )}
              {realApkSizeLabel && (
                <div className="space-y-1">
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {lang === 'ar' ? 'حجم حزمة APK' : 'Verified APK Size'}
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-amber-700 dark:text-amber-400 tabular-nums">
                    {realApkSizeLabel}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* FOLDERS, EXTRACTED DATA FLOW & CLI VIEW: Always shown in Full Blueprint mode or Folders & CLI tab */}
      {showTechnicalSection && (
        <div className="space-y-5">
          {caseStudyHighlights.length > 0 && (
            <div className="p-4 sm:p-5 rounded-2xl border border-[#0284ff]/20 dark:border-[#0284ff]/25 bg-[#0284ff]/[0.04] dark:bg-[#0284ff]/[0.07] space-y-2.5">
              <h5 className="text-xs font-bold text-[#0369a1] dark:text-[#38bdf8] flex items-center gap-2">
                <Workflow size={14} className="shrink-0" />
                <span>
                  {lang === 'ar' ? 'أبرز النقاط الهندسية في دراسة الحالة' : 'Key Engineering Case Study Highlights'}
                </span>
              </h5>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                {caseStudyHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#0284ff] font-mono shrink-0">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {architectureNotes.length > 0 && (
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200/85 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] space-y-2.5">
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">
                {lang === 'ar' ? 'ملاحظات معمارية من المستودع' : 'Repository Architecture Notes'}
              </h5>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {architectureNotes.map((note, ni) => (
                  <li key={ni} className="flex items-start gap-2">
                    <span className="text-[#0284ff] font-mono shrink-0">·</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {dataFlowDiagram && (
            <div dir="ltr" className="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-[#0a0d16] text-slate-200 font-mono text-xs overflow-hidden shadow-xs">
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-2 bg-white/[0.03]">
                <span className="flex items-center gap-2 font-bold text-[#38bdf8]">
                  <Workflow size={14} />
                  <span>{lang === 'ar' ? 'مخطط تدفق البيانات من README' : 'GitHub README Data Flow & State Machine'}</span>
                </span>
                <InlineCopyButton label="Copy Flow" value={dataFlowDiagram} lang={lang} />
              </div>
              <pre className="p-4 overflow-x-auto text-[11px] leading-relaxed text-slate-300">
                {dataFlowDiagram}
              </pre>
            </div>
          )}

          {/* Folder Architecture Explorer Container */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0d111a] overflow-hidden shadow-xs">
            {/* Folder Header + Dual Style Switch (Interactive Explorer vs Raw GitHub ASCII) */}
            <div className="px-4 py-3.5 sm:px-5 border-b border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70 dark:bg-white/[0.02]">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <FolderKanban size={15} className="text-[#0284ff] dark:text-[#38bdf8] shrink-0" />
                <span className="font-bold text-slate-900 dark:text-white">
                  {lang === 'ar' ? 'تنظيم المجلدات' : 'Project Folder Architecture'}
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {treeStats.folders} {lang === 'ar' ? 'مجلد' : 'folders'} · {treeStats.files}{' '}
                  {lang === 'ar' ? 'ملف' : 'files'}
                </span>
                {!isLiveGithubTree && (
                  <>
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                      ·
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lang === 'ar' ? 'هيكل Clean Architecture' : 'Clean Architecture layout'}
                    </span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {folderViewStyle === 'explorer' && allExpandableIds.length > 0 && (
                  <button
                    type="button"
                    onClick={handleToggleAllFolders}
                    className="px-2.5 py-1 min-h-[30px] rounded-lg border border-slate-200/85 dark:border-white/10 bg-white dark:bg-white/[0.04] hover:border-[#0284ff]/40 text-[11px] font-semibold text-slate-600 dark:text-slate-300 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {allExpanded
                      ? lang === 'ar'
                        ? 'طيّ المجلدات'
                        : 'Collapse All'
                      : lang === 'ar'
                      ? 'توسيع الكل'
                      : 'Expand All'}
                  </button>
                )}

                <div className="inline-flex items-center p-0.5 rounded-xl bg-slate-200/70 dark:bg-[#080b12] border border-slate-200/90 dark:border-white/10 gap-0.5">
                  <button
                    type="button"
                    onClick={() => setFolderViewStyle('explorer')}
                    aria-pressed={folderViewStyle === 'explorer'}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 min-h-[30px] rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                      folderViewStyle === 'explorer'
                        ? 'bg-white dark:bg-[#172033] text-[#0369a1] dark:text-[#38bdf8] shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <FolderTree size={12} />
                    <span>{lang === 'ar' ? 'عرض منظم' : 'Visual Explorer'}</span>
                  </button>

                  {folderTree && (
                    <button
                      type="button"
                      onClick={() => setFolderViewStyle('ascii')}
                      aria-pressed={folderViewStyle === 'ascii'}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 min-h-[30px] rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                        folderViewStyle === 'ascii'
                          ? 'bg-white dark:bg-[#172033] text-[#0369a1] dark:text-[#38bdf8] shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Code2 size={12} />
                      <span>{lang === 'ar' ? 'هيكل GitHub النصي' : 'GitHub ASCII'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {folderViewStyle === 'explorer' || !folderTree ? (
              <div dir="ltr" className="p-3 sm:p-4 space-y-0.5 overflow-x-auto">
                {treeNodes.map((node) => (
                  <InteractiveTreeRow
                    key={node.id}
                    node={node}
                    depth={0}
                    expandedIds={expandedIds}
                    onToggle={toggleFolderId}
                    lang={lang}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                ))}
              </div>
            ) : (
              <div dir="ltr" className="p-4 sm:p-5 bg-[#0a0d16] text-slate-200 font-mono text-xs space-y-2.5">
                <div className="flex items-center justify-between text-[#00C7FF] font-bold">
                  <span className="flex items-center gap-2">
                    <FolderTree size={14} />
                    <span>GitHub README Tree</span>
                  </span>
                  <InlineCopyButton label="Copy Tree" value={folderTree} lang={lang} />
                </div>
                <pre className="p-3.5 rounded-xl bg-black/40 border border-white/5 overflow-x-auto text-[11px] leading-relaxed text-slate-300">
                  {folderTree}
                </pre>
              </div>
            )}
          </div>

          <div
            dir="ltr"
            className="p-4 sm:p-5 rounded-2xl bg-[#0a0d16] text-slate-200 font-mono text-xs space-y-3 border border-slate-800 shadow-lg"
          >
            <div className="flex items-center justify-between text-[#00C7FF] font-bold">
              <div className="flex items-center gap-2">
                <Terminal size={14} />
                <span>Developer Build Commands</span>
              </div>
              <InlineCopyButton
                label="Copy All"
                lang={lang}
                value={`git clone ${githubRepoUrl}.git\ncd ${repoName}\nflutter pub get\nflutter run`}
              />
            </div>
            <div className="space-y-1.5 text-[11px] sm:text-xs text-gray-300 bg-black/40 p-3.5 rounded-xl border border-white/5 overflow-x-auto">
              <div>
                <span className="text-slate-500 me-2">$</span>
                <span className="text-emerald-400">git clone {githubRepoUrl}.git</span>
              </div>
              <div>
                <span className="text-slate-500 me-2">$</span>
                <span className="text-cyan-300">flutter pub get &amp;&amp; flutter run</span>
              </div>
              <div>
                <span className="text-slate-500 me-2">$</span>
                <span className="text-purple-300">flutter build apk --release</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
