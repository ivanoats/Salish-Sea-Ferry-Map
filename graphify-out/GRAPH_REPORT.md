# Graph Report - Salish-Sea-Ferry-Map  (2026-11-22)

## Corpus Check
- 102 files · ~284,078 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 28 file(s) not represented in the graph (top: .zip 9, .puml 5, (none) 3)

## Summary
- 1126 nodes · 1963 edges · 70 communities (46 shown, 24 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 59 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c32a5e35`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Ferry route geometry
- Ferry system architecture
- Markdown block tokenization
- GTFS schedule generation
- Scrollable slide navigation
- Continuous integration
- Print file generation
- Schematic route strokes
- Slide backgrounds and media
- Octolinear schematic layout
- ferry-map.tsx
- TypeScript compiler settings
- GTFS mapping validation
- Package build commands
- Standalone worker staging
- Schematic SVG rendering
- About page components
- Markdown block rendering
- Copilot environment setup
- reveal.js
- Schematic design decisions
- Static GTFS inputs
- devDependencies
- Slide navigation controls
- Slide search dialog
- app-shell.tsx
- App icon generation
- package.json
- Historical ferry coverage
- Slide route navigation
- ADR 0007 — Selectable hosted basemaps
- schematic-diagram.tsx
- Slide overview
- Slide auto animation
- Slide keyboard shortcuts
- Salish Sea Ferry Map
- Markdown lexical analysis
- Slide URL history
- Presentation pointer focus
- Touch slide navigation
- Proposed bridge overlay
- Repository design guidelines
- Route GeoJSON export
- CUGOS Ignite talk
- Inline Markdown rendering
- Presentation progress bar
- Slide plugin lifecycle
- Speaker notes display
- UI dependency overrides
- Talk deck rendering
- Markdown heading slugs
- Docker service configuration
- Browser smoke tests
- Slide number display
- Presentation cursor visibility
- Static talk deployment
- Ferry domain model
- ESLint configuration
- Ferry icon variants
- Web talk narrative
- Presentation activation
- Graphify repository workflow
- Architecture decision records
- Package install scripts
- Panda CSS configuration
- Salish Sea artwork
- Markdown preprocessing hooks
- Regional shoreline imagery

## God Nodes (most connected - your core abstractions)
1. `_` - 47 edges
2. `C` - 32 edges
3. `Architecture overview` - 27 edges
4. `L` - 23 edges
5. `scripts` - 20 edges
6. `vitest` - 18 edges
7. `v` - 18 edges
8. `compilerOptions` - 18 edges
9. `Browser UI component view` - 16 edges
10. `AppShell()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Octolinear ferry route diagram` --semantically_similar_to--> `Browser UI component view`  [INFERRED] [semantically similar]
  talks/2026-10-cugos/web/assets/diagram.webp → docs/architecture/generated/plantuml/structurizr-component-view-browser-map.svg
- `Beck-style diagram` --semantically_similar_to--> `ADR 0006 — Separate SVG route diagram`  [INFERRED] [semantically similar]
  talks/2026-10-cugos/web/index.html → docs/adr/0006-octolinear-diagram-as-separate-page.md
- `ADR 0009 — Stage static talk decks at build time` --references--> `TALKS`  [EXTRACTED]
  docs/adr/0009-talk-decks-as-staged-static-files.md → scripts/copy-talks.mjs
- `ADR 0007 — Selectable hosted basemaps` --references--> `FerryMap()`  [EXTRACTED]
  docs/adr/0007-selectable-no-key-basemaps.md → src/components/map/ferry-map.tsx
- `Architecture overview` --references--> `FerryMap()`  [EXTRACTED]
  docs/architecture/README.md → src/components/map/ferry-map.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Runtime containers in the C4 model** — docs_architecture_readme_next_js_web_app, docs_architecture_readme_browser_ui, docs_architecture_readme_live_vessel_proxy [EXTRACTED 1.00]

## Communities (70 total, 24 thin omitted)

### Community 0 - "Ferry route geometry"
Cohesion: 0.07
Nodes (49): buildOsmRouteGraph(), buildRouteLegGeometryByDirectedTerminalIds(), compareCodeUnits(), directedLegKey(), lineDistanceNm(), loadMesh(), loadOsmFerryRoutes(), MESH_PATH (+41 more)

### Community 1 - "Ferry system architecture"
Cohesion: 0.09
Nodes (53): Browser UI component view, Ferry map, Live vessel proxy, Map shell, Map user, Next.js web app, OpenFreeMap, OpenStreetMap (+45 more)

### Community 2 - "Markdown block tokenization"
Cohesion: 0.09
Nodes (8): _, i(), l(), p(), r(), t(), v(), y()

### Community 3 - "GTFS schedule generation"
Cohesion: 0.09
Nodes (7): build(), normalize(), service_dates(), table(), index_mappings(), archive(), GtfsTests

### Community 5 - "Continuous integration"
Cohesion: 0.08
Nodes (30): permissions, runs-on, steps, concurrency, cancel-in-progress, group, permissions, runs-on (+22 more)

### Community 6 - "Print file generation"
Cohesion: 0.12
Nodes (23): sharp, dpi, fromRoot, outDir, { values }, cropView(), GridBox, LandStyle (+15 more)

### Community 7 - "Schematic route strokes"
Cohesion: 0.13
Nodes (24): FerryRoute, assignLanes(), buildSchematicDiagram(), compareLanes(), defaultBend(), isCanonical(), isOctolinear(), legVertices() (+16 more)

### Community 9 - "Octolinear schematic layout"
Cohesion: 0.20
Nodes (14): SchematicInset, distanceBetween(), distanceToCoast(), distanceToLand(), distanceToSegment(), edgesOf(), insetAt(), insidePolygon() (+6 more)

### Community 10 - "ferry-map.tsx"
Cohesion: 0.05
Nodes (62): maplibre-gl@^6.3.0, @testing-library/dom@^10.4.0, maplibre-gl, @testing-library/dom, createMapFeatureChoices(), emptyFeatureCollection(), ensureWorkerUrl(), FerryMap() (+54 more)

### Community 11 - "TypeScript compiler settings"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 12 - "GTFS mapping validation"
Cohesion: 0.11
Nodes (22): checkCalendar(), checkMappings(), checkMembership(), checkRoute(), checkTerminals(), coordinatesValid(), Feed, FeedRoute (+14 more)

### Community 13 - "Package build commands"
Cohesion: 0.10
Nodes (20): scripts, build, build-gtfs, build-route-geometry, check-gtfs, dev, export:routes, favicons (+12 more)

### Community 14 - "Standalone worker staging"
Cohesion: 0.18
Nodes (9): candidates, copied, dest, __dirname, isEsm, outDir, root, seen (+1 more)

### Community 15 - "Schematic SVG rendering"
Cohesion: 0.18
Nodes (16): diagramSvg(), escapeXml(), styles(), waterlineMarkup(), DiagramSvg(), routeTitle(), boxPath(), LABEL_DIRECTIONS (+8 more)

### Community 16 - "About page components"
Cohesion: 0.15
Nodes (16): AboutHeader(), AboutPage(), CoverageList(), ExternalLink(), ExternalLinkProps, gtfsPublishers, linkClassName, metadata (+8 more)

### Community 18 - "Copilot environment setup"
Cohesion: 0.11
Nodes (17): permissions, runs-on, steps, jobs, copilot-setup-steps, name, on, pull_request (+9 more)

### Community 21 - "Schematic design decisions"
Cohesion: 0.15
Nodes (14): ADR 0006 — Separate SVG route diagram, Hand-placed octolinear grid, Shared corridor lane ordering, Shared map sidebar, SVG route diagram, ADR 0008 — Generate print files from diagram code, Printful print requirements, Puget Sound tote crop (+6 more)

### Community 22 - "Static GTFS inputs"
Cohesion: 0.17
Nodes (13): Calendar exceptions, Mobility Database catalog, Offline regeneration, Pinned GTFS archives, Pinned GTFS validation, Route and stop ID mappings, Terminal coordinate tolerance, ADR 0001: Use a static, hand-curated ferry dataset as the source of truth (+5 more)

### Community 23 - "devDependencies"
Cohesion: 0.11
Nodes (16): devDependencies, eslint@^9, sharp@^0.35.5, @testing-library/jest-dom@^7.0.1, @testing-library/react@^16.3.2, @types/node@^20, @types/react@^19, @types/react-dom@^19 (+8 more)

### Community 26 - "app-shell.tsx"
Cohesion: 0.06
Nodes (48): nextConfig, react@19.2.8, next, react, @testing-library/react, vitest, GET(), metadata (+40 more)

### Community 27 - "App icon generation"
Cohesion: 0.14
Nodes (11): Architecture overview, Browser UI, Build-time route geometry, C4 model, Curated ferry dataset, Live vessel proxy, Maintainer scripts, Netlify deployment (+3 more)

### Community 28 - "package.json"
Cohesion: 0.11
Nodes (19): dependencies, @ark-ui/react@^5.38.1, next@16.4.5, react-dom@19.2.8, description, jsdom@^29.1.1, typescript@^5, @vitest/coverage-v8@^4.1.12 (+11 more)

### Community 29 - "Historical ferry coverage"
Cohesion: 0.19
Nodes (12): 1908 Mosquito Fleet, data/ — build-time inputs, Lowtide Seattle, ODbL attribution, OSM ferry-route geometry, OSM ferry terminal nodes, Salish navigation mesh, Standalone ferry ways (+4 more)

### Community 31 - "ADR 0007 — Selectable hosted basemaps"
Cohesion: 0.20
Nodes (10): ADR 0003: Use Next.js App Router with a client-side MapLibre map and a server-side vessel proxy, MapLibre GL JS, Next.js App Router, ADR 0007 — Selectable hosted basemaps, Hosted vector styles, Inline raster styles, Layer rebuild after map.setStyle, OpenFreeMap Positron (+2 more)

### Community 32 - "schematic-diagram.tsx"
Cohesion: 0.22
Nodes (12): RouteLegend(), SchematicDiagram(), VIEW, ZOOM_STEPS, legVias, SCHEMATIC_BORDER, SCHEMATIC_INSETS, SCHEMATIC_LAND (+4 more)

### Community 36 - "Salish Sea Ferry Map"
Cohesion: 0.20
Nodes (12): Agency fragmentation, Cross-border Salish Sea, Interview provenance, Kingston–Bainbridge bike loop, Salish Sea Ferry Map — "why" copy, MapLibre worker staging, Octolinear route diagram, Operator coverage (+4 more)

### Community 40 - "Markdown lexical analysis"
Cohesion: 0.22
Nodes (4): A(), E(), R, S()

### Community 44 - "Proposed bridge overlay"
Cohesion: 0.33
Nodes (10): Agate Pass Bridge, Deception Pass Bridge, First-release salt-water crossings, Hand-reviewed bridge GeoJSON, Hood Canal Bridge, Ironworkers Memorial Second Narrows Crossing, Lions Gate Bridge, Proposed bridge layer (+2 more)

### Community 45 - "Repository design guidelines"
Cohesion: 0.22
Nodes (10): C4 model, Data integrity tests, Operator hex colors, Structurizr, Working in this repository, Mermaid AI Skills, Mermaid diagram preview, Mermaid diagram validator (+2 more)

### Community 46 - "Route GeoJSON export"
Cohesion: 0.20
Nodes (9): body, features, header, INPUT_PATH, OsmFerryRoute, OsmFerryRoutes, OUTPUT_PATH, Position (+1 more)

### Community 47 - "CUGOS Ignite talk"
Cohesion: 0.29
Nodes (7): Beck-style diagram, Bike and ferry loop, Dock-level terminal audit, Embedded WebP slide artwork, One Sea, 23 Ferry Operators, Zero Maps (offline), Stefan Freelan basin map, WSDOT vessel positions

### Community 52 - "UI dependency overrides"
Cohesion: 0.22
Nodes (9): @zag-js/core, overrides, @ark-ui/anatomy, browserslist, effect, postcss, postcss-selector-parser, @zag-js/time-picker (+1 more)

### Community 54 - "Talk deck rendering"
Cohesion: 0.31
Nodes (4): d(), frame(), play(), step()

### Community 56 - "Docker service configuration"
Cohesion: 0.25
Nodes (7): build, environment, ports, restart, NODE_ENV, services, app

### Community 57 - "Browser smoke tests"
Cohesion: 0.25
Nodes (3): EMPTY_STYLE, @playwright/test@~1.64.0, @playwright/test

### Community 62 - "Static talk deployment"
Cohesion: 0.20
Nodes (8): ADR 0009 — Stage static talk decks at build time, Next.js talk URL rewrite, Offline deck, Static talk staging, root, TALKS, root, standalone

### Community 64 - "Ferry domain model"
Cohesion: 0.53
Nodes (6): ADR 0002: Keep the core domain model small and derive map views from it, Derived GeoJSON, FerryRoute, Operator catalogue, Terminal, Small ferry domain

### Community 65 - "ESLint configuration"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint-config-next@16.3.5, typescript-eslint@^8.73.0, eslint-config-next, typescript-eslint

### Community 67 - "Ferry icon variants"
Cohesion: 0.33
Nodes (6): Green square ferry app icon (192 px), Green square ferry app icon (512 px), Green square ferry app icon source, Circular ferry favicon source, Green square ferry Apple icon, Circular ferry app icon

### Community 68 - "Web talk narrative"
Cohesion: 0.18
Nodes (11): Coast Salish design elements, CUGOS lightning talk, October 2026, Ignite format, Stefan Freelan basin map, Beck-style diagram, Bike and ferry loop, Dock-level terminal audit, One Sea, 23 Ferry Operators, Zero Maps (web) (+3 more)

### Community 70 - "Graphify repository workflow"
Cohesion: 0.40
Nodes (5): graphify, Graphify explain, Graphify path, Graphify query, Incremental AST graph updates

### Community 71 - "Architecture decision records"
Cohesion: 0.40
Nodes (5): Append-only decision history, Architecture decision log, Documentation, Optional bridge overlay proposal, Structurizr DSL architecture model

### Community 72 - "Package install scripts"
Cohesion: 0.40
Nodes (5): allowScripts, esbuild@0.25.12, fsevents@2.3.3, @park-ui/panda-preset@0.43.1, unrs-resolver@1.12.2

### Community 73 - "Panda CSS configuration"
Cohesion: 0.40
Nodes (4): @pandacss/dev@^1.12.0, @park-ui/panda-preset@^0.43.1, @pandacss/dev, @park-ui/panda-preset

### Community 74 - "Salish Sea artwork"
Cohesion: 0.40
Nodes (5): Abstract Salish Sea illustration (raster), Abstract Salish Sea illustration (vector), Circular Salish Sea emblem (raster), Circular Salish Sea emblem (vector), Translucent circular Salish Sea emblem

### Community 78 - "Regional shoreline imagery"
Cohesion: 0.67
Nodes (3): Salish Sea shoreline illustration (raster), Salish Sea shoreline illustration (vector), Shaded relief map of the Salish Sea

## Knowledge Gaps
- **83 isolated node(s):** `Ferry network geometry comparison`, `Hand-placed octolinear grid`, `Shared corridor lane ordering`, `Shared map sidebar`, `SVG route diagram` (+78 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 440 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `Markdown block tokenization` to `Presentation activation`, `Markdown lexical analysis`, `Markdown preprocessing hooks`, `Inline Markdown rendering`, `Markdown block rendering`, `Markdown heading slugs`?**
  _High betweenness centrality (0.317) - this node is a cross-community bridge._
- **What connects `Ferry network geometry comparison`, `Hand-placed octolinear grid`, `Shared corridor lane ordering` to the rest of the system?**
  _83 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Ferry route geometry` be split into smaller, more focused modules?**
  _Cohesion score 0.06939890710382514 - nodes in this community are weakly interconnected._
- **Why does `M` connect `Markdown heading slugs` to `Markdown block tokenization`?**
  _High betweenness centrality (0.304) - this node is a cross-community bridge._
- **Should `Ferry system architecture` be split into smaller, more focused modules?**
  _Cohesion score 0.0899854862119013 - nodes in this community are weakly interconnected._
- **Why does `Architecture overview` connect `App icon generation` to `Ferry route geometry`, `schematic-diagram.tsx`, `Print file generation`, `ferry-map.tsx`, `GTFS mapping validation`, `Standalone worker staging`, `Route GeoJSON export`, `Schematic design decisions`, `Static GTFS inputs`, `app-shell.tsx`, `Static talk deployment`, `ADR 0007 — Selectable hosted basemaps`?**
  _High betweenness centrality (0.252) - this node is a cross-community bridge._
- **Should `Markdown block tokenization` be split into smaller, more focused modules?**
  _Cohesion score 0.08571428571428572 - nodes in this community are weakly interconnected._