import test from 'node:test';
import assert from 'node:assert/strict';
import { extractStructuredReadmeTemplate } from './readmeTemplateExtractor';
import { extractEmbeddedCaseStudyFromReadme } from '../services/githubService';
import { classifyRepoAssetPath, partitionRepoImagePaths } from './repoAssetClassifier';

test('extractStructuredReadmeTemplate parses Component | Technology | Purpose tables without header/category leakage', () => {
  const sampleReadme = `
## 📖 Overview
Revio is an offline-first flashcard & quiz learning application built with Flutter and Hive CE.

## 📌 Case Study
### 🔍 Key Engineering Highlights Covered in the Case Study
- Clean separation between Hive boxes and Cubit state machines
- GPU-accelerated 3D flip transform cards

## 🔧 Technical Stack
| Component | Technology | Purpose |
|:---------:|:----------:|:-------:|
| **Framework** | Flutter 3.x | Cross-platform UI |
| **State Management** | flutter_bloc ^9.1.1 | Cubit pattern |
| **Local Database** | hive_ce ^2.19.3 | Offline persistence |

## 🏗 Architecture
Revio follows **feature-based Clean Architecture** with isolated data, logic, and ui layers.

### 📁 Project Structure
\`\`\`
lib/
├── main.dart
└── features/
    └── quiz/
        └── logic/
            └── quiz_cubit.dart
\`\`\`

### 🔄 Data Flow
\`\`\`
UI (Screens)
    │
    ▼
Cubit (emit states)
    │
    ▼
Hive Box Storage
\`\`\`

## 📦 Dependencies
\`\`\`yaml
dependencies:
  flutter:
    sdk: flutter
  flutter_screenutil: ^5.9.3
  hive_ce_flutter: ^2.3.4
\`\`\`
`;

  const parsed = extractStructuredReadmeTemplate(sampleReadme, 'Revio', 'main', 'ahmed-el-bialy');

  assert.ok(parsed.overviewText?.includes('offline-first flashcard'));
  assert.ok(parsed.folderTree?.includes('quiz_cubit.dart'));
  assert.ok(!parsed.folderTree?.includes('UI (Screens)'));
  assert.ok(parsed.dataFlowDiagram?.includes('Hive Box Storage'));
  assert.ok(parsed.architectureNotes.length >= 2);
  assert.ok(parsed.caseStudyHighlights.length === 2);

  assert.ok(parsed.techPackages.includes('Flutter'));
  assert.ok(parsed.techPackages.includes('flutter_bloc'));
  assert.ok(parsed.techPackages.includes('hive_ce'));
  assert.ok(parsed.techPackages.includes('flutter_screenutil'));
  assert.ok(!parsed.techPackages.includes('Component'));
  assert.ok(!parsed.techPackages.includes('Framework'));
  assert.ok(!parsed.techPackages.includes('State Management'));
  assert.equal(parsed.techStackRows.length, 3);
  assert.equal(parsed.techStackRows[1].category, 'State Management');
  assert.equal(parsed.techStackRows[1].technology, 'flutter_bloc');
});

test('extractStructuredReadmeTemplate parses Movura Package | Version | Purpose tables cleanly', () => {
  const movuraLikeReadme = `
## 📦 Dependencies & Tech Stack
### 🎨 UI & Styling Foundations
| Package | Version | Purpose & Usage in Movura |
|:---|:---:|:---|
| \`flutter\` | SDK | Core Flutter SDK framework engine |
| \`flutter_screenutil\` | \`^5.9.3\` | Responsive adaptation |
| \`dio\` | \`^5.8.0\` | HTTP client |
`;

  const parsed = extractStructuredReadmeTemplate(movuraLikeReadme, 'Movura', 'main');
  assert.ok(parsed.techPackages.includes('flutter'));
  assert.ok(parsed.techPackages.includes('flutter_screenutil'));
  assert.ok(parsed.techPackages.includes('dio'));
  assert.ok(!parsed.techPackages.includes('Package'));
  assert.ok(!parsed.techPackages.includes('Version'));
  assert.equal(parsed.caseStudyHighlights.length, 0);
});

test('extractStructuredReadmeTemplate and extractEmbeddedCaseStudyFromReadme do NOT synthesize case studies from ordinary READMEs', () => {
  const ordinaryReadme = `
## 📖 Overview
SkyCast is a weather forecast application built with Flutter and WeatherAPI.

## ✨ Key Highlights & Features
- Dynamic gradient backgrounds for sunny and rainy forecasts
- Autocomplete city search using custom SearchDelegate

## 🏗 Architecture
Feature-first Clean Architecture with BLoC state management.
`;

  const parsed = extractStructuredReadmeTemplate(ordinaryReadme, 'Sky-Cast', 'main');
  assert.equal(parsed.caseStudyHighlights.length, 0);
  assert.equal(extractEmbeddedCaseStudyFromReadme(ordinaryReadme), null);
});

test('extractEmbeddedCaseStudyFromReadme extracts explicit Arabic or English Case Study sections only', () => {
  const explicitArabicReadme = `
## 📖 نظرة عامة
تطبيق ذكي لإدارة المهام.

## 📌 دراسة الحالة الهندسية
### المشكلة
تزامن الحالة بدون إنترنت في الأجهزة الضعيفة.
### الحل
استخدام Hive مع Cubit لتقليل استهلاك الذاكرة بنسبة 40%.
`;

  const extracted = extractEmbeddedCaseStudyFromReadme(explicitArabicReadme);
  assert.ok(extracted !== null);
  assert.ok(extracted.includes('تزامن الحالة بدون إنترنت'));
});

test('extractStructuredReadmeTemplate captures grouped feature modules, roadmap items, and known limitations', () => {
  const richReadme = `
## ✨ Features
### 🏠 Home Dashboard
- Animated stat counters for total cards and favorites
- Recent Quiz activity quick card
### 🎯 Quiz Arena
- Multiple Choice with 4 shuffled options
- Smart Typing mode with Levenshtein matcher

## ⚠️ Known Limitations
- Audio pronunciation requires external TTS plugin

## 🗺 Roadmap
- Cloud backup sync with Firebase Auth
- Dark/light theme customization
`;

  const parsed = extractStructuredReadmeTemplate(richReadme, 'Revio', 'main', 'ahmed-el-bialy');
  assert.equal(parsed.featureGroups.length, 2);
  assert.equal(parsed.featureGroups[0].title, 'Home Dashboard');
  assert.equal(parsed.featureGroups[0].items.length, 2);
  assert.equal(parsed.featureGroups[1].title, 'Quiz Arena');
  assert.equal(parsed.knownLimitations.length, 1);
  assert.ok(parsed.knownLimitations[0].includes('Audio pronunciation'));
  assert.equal(parsed.roadmapItems.length, 2);
  assert.ok(parsed.roadmapItems[0].includes('Cloud backup'));
});

test('partitionRepoImagePaths separates screenshots/covers/ and mixed-case Cover folders from phone screens and icons', () => {
  const repoTreePaths = [
    'screenshots/covers/cover.png',
    'Screenshots/Cover/hero_banner.webp',
    'covers/card_bg.jpg',
    'cover_preview.png',
    'screenshots/cover_alt.png',
    'screenshots/app_icon_512.png',
    'screenshots/app_logo.png',
    'screenshots/1_home.png',
    'Screenshots/2_quiz.png',
    'screenshots/dark/3_result.webp',
    'assets/images/logo.png',
    'README.md',
  ];

  assert.equal(classifyRepoAssetPath('screenshots/covers/cover.png'), 'cover');
  assert.equal(classifyRepoAssetPath('Screenshots/Cover/hero_banner.webp'), 'cover');
  assert.equal(classifyRepoAssetPath('screenshots/app_icon_512.png'), 'ignored');
  assert.equal(classifyRepoAssetPath('screenshots/1_home.png'), 'screen');
  assert.equal(classifyRepoAssetPath('assets/images/logo.png'), 'ignored');

  const { coverPaths, screenPaths } = partitionRepoImagePaths(repoTreePaths);

  assert.deepEqual(coverPaths, [
    'cover_preview.png',
    'covers/card_bg.jpg',
    'screenshots/cover_alt.png',
    'Screenshots/Cover/hero_banner.webp',
    'screenshots/covers/cover.png',
  ]);
  assert.deepEqual(screenPaths, [
    'screenshots/1_home.png',
    'Screenshots/2_quiz.png',
    'screenshots/dark/3_result.webp',
  ]);
});

