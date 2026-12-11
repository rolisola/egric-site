# Graph Report - egric-site  (2026-12-11)

## Corpus Check
- 39 files · ~8,827 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .ico 1)

## Summary
- 249 nodes · 409 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c37509da`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- plugin-outdated.cjs
- #t
- routes.jsx
- App.jsx
- EGRIC Site
- execute
- manifest.json
- br
- .yarnrc.yml
- print
- Cartilhas do EGRIC
- ot

## God Nodes (most connected - your core abstractions)
1. `#t()` - 23 edges
2. `react` - 12 edges
3. `AppRoutes()` - 10 edges
4. `EGRIC Site` - 10 edges
5. `react-router-dom` - 9 edges
6. `#E()` - 8 edges
7. `#C()` - 8 edges
8. `delete()` - 8 edges
9. `execute()` - 8 edges
10. `getOutdatedDependencies()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `AppRoutes()`  [EXTRACTED]
  src/App.jsx → src/routes/routes.jsx
- `App()` --calls--> `Footer()`  [EXTRACTED]
  src/App.jsx → src/components/footer/footer.jsx
- `App()` --calls--> `Header()`  [EXTRACTED]
  src/App.jsx → src/components/header/header.jsx
- `App()` --calls--> `ScrollToHash()`  [EXTRACTED]
  src/App.jsx → src/components/scrolltohash/scrolltohash.jsx
- `Header()` --calls--> `useCompactOnScroll()`  [EXTRACTED]
  src/components/header/header.jsx → src/hooks/useCompactOnScroll.js

## Import Cycles
- None detected.

## Communities (14 total, 2 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (40): dependencies, pdfjs-dist@^5.4.394, react@^19.1.1, react-dom@^19.2.0, react-icons@^5.5.0, react-pdf@^10.2.0, react-router-dom@^7.9.5, devDependencies (+32 more)

### Community 2 - "#t"
Cohesion: 0.10
Nodes (35): #C(), clear(), constructor(), delete(), dump(), #E(), entries(), fetch() (+27 more)

### Community 3 - "routes.jsx"
Cohesion: 0.15
Nodes (10): react, UnderConstruction(), AboutUs(), Cartilhas(), Comissoes(), Cursos(), Espeleologia(), Galeria() (+2 more)

### Community 4 - "App.jsx"
Cohesion: 0.14
Nodes (6): react-router-dom, App(), Footer(), Header(), ScrollToHash(), useCompactOnScroll()

### Community 5 - "EGRIC Site"
Cohesion: 0.09
Nodes (21): Cloudflare Pages (Recomendado), 🚀 Como Executar, 🔧 Configuração, 🤝 Contribuindo, 🌐 Deploy, EGRIC Site, ESLint, Estrutura do Projeto (+13 more)

### Community 6 - "execute"
Cohesion: 0.19
Nodes (15): checkOutdatedDependencies(), execute(), getDependencies(), getOutdatedDependencies(), getSeverity(), getWorkspaceName(), getWorkspaces(), includeURL() (+7 more)

### Community 7 - "manifest.json"
Cohesion: 0.17
Nodes (11): background_color, description, display, icons, lang, name, orientation, scope (+3 more)

### Community 8 - "br"
Cohesion: 0.20
Nodes (10): br(), Cr(), Er(), It(), Nt(), Pt(), _r(), Sr() (+2 more)

### Community 9 - ".yarnrc.yml"
Cohesion: 0.22
Nodes (8): approvedGitRepositories, enableScripts, nodeLinker, npmMinimalAgeGate, plugins, checksum, path, spec

### Community 10 - "print"
Cohesion: 0.32
Nodes (8): applyColor(), formatColumnHeader(), formatVersion(), getColumnSizes(), getDiffColor(), print(), printHeader(), printRow()

### Community 11 - "Cartilhas do EGRIC"
Cohesion: 0.40
Nodes (4): Arquivos esperados:, Cartilhas do EGRIC, Como adicionar os PDFs:, Para habilitar a visualização:

### Community 12 - "ot"
Cohesion: 0.67
Nodes (3): Dt(), ot(), Rr()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-router-dom` connect `App.jsx` to `package.json`, `routes.jsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0664451827242525 - nodes in this community are weakly interconnected._
- **Why does `react` connect `routes.jsx` to `package.json`, `App.jsx`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `plugin-outdated.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05555555555555555 - nodes in this community are weakly interconnected._
- **Should `#t` be split into smaller, more focused modules?**
  _Cohesion score 0.09915966386554621 - nodes in this community are weakly interconnected._
- **Should `routes.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14666666666666667 - nodes in this community are weakly interconnected._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1422924901185771 - nodes in this community are weakly interconnected._