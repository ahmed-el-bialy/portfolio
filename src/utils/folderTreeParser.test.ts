import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseAsciiFolderTree,
  buildFallbackArchitectureTree,
  countTreeNodes,
} from './folderTreeParser';

test('parseAsciiFolderTree parses standard GitHub lib/ ASCII trees into nested folder and file nodes', () => {
  const sample = `
lib/
├── core/ # shared helpers
│   └── app_theme.dart
└── features/
    ├── presentation/
    │   ├── cubit/
    │   └── home_screen.dart
    ├── domain/
    │   └── fetch_decks_usecase.dart
    └── data/
        └── hive_local_datasource.dart
`;

  const parsed = parseAsciiFolderTree(sample);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].name, 'lib');
  assert.equal(parsed[0].type, 'folder');

  const core = parsed[0].children.find((c) => c.name === 'core');
  assert.ok(core);
  assert.equal(core.note, 'shared helpers');
  assert.equal(core.layer, 'core');
  assert.equal(core.children[0].name, 'app_theme.dart');
  assert.equal(core.children[0].type, 'file');

  const features = parsed[0].children.find((c) => c.name === 'features');
  assert.ok(features);
  const pres = features.children.find((c) => c.name === 'presentation');
  const domain = features.children.find((c) => c.name === 'domain');
  const data = features.children.find((c) => c.name === 'data');
  assert.equal(pres?.layer, 'presentation');
  assert.equal(domain?.layer, 'domain');
  assert.equal(data?.layer, 'data');
});

test('parseAsciiFolderTree ignores ellipsis lines and handles empty input gracefully', () => {
  assert.deepEqual(parseAsciiFolderTree(''), []);
  const withDots = `
lib/
├── main.dart
└── ...
`;
  const parsed = parseAsciiFolderTree(withDots);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].children.length, 1);
  assert.equal(parsed[0].children[0].name, 'main.dart');
});

test('parseAsciiFolderTree skips pipe spacers and attaches standalone # lines as notes on previous file', () => {
  const revioStyle = `
lib/
├── main.dart # App entry point
│   # → Hive.initFlutter()
│   # → Hive.registerAdapters()
│
├── core/
│   └── constants/
└── features/
    └── domain/
        └── deck_entity.dart
`;
  const parsed = parseAsciiFolderTree(revioStyle);
  assert.equal(parsed.length, 1);
  const lib = parsed[0];
  const mainDart = lib.children.find((c) => c.name === 'main.dart');
  assert.ok(mainDart);
  assert.equal(mainDart.type, 'file');
  assert.equal(mainDart.children.length, 0);
  assert.match(mainDart.note || '', /Hive\.initFlutter/);
  assert.equal(lib.children.some((c) => c.name === '|'), false);
});

test('buildFallbackArchitectureTree adapts data & state folders to project stack', () => {
  const tree = buildFallbackArchitectureTree('Revio', ['Flutter', 'Cubit', 'Hive']);
  const counts = countTreeNodes(tree);
  assert.ok(counts.folders >= 6);
  assert.ok(counts.files >= 4);
  const jsonText = JSON.stringify(tree);
  assert.match(jsonText, /cubit/);
  assert.match(jsonText, /local_hive_datasource\.dart/);
});
