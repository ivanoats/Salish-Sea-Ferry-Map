# Graph Report - Salish-Sea-Ferry-Map  (2026-11-22)

## Corpus Check
- 125 files · ~283,942 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 28 file(s) not represented in the graph (top: .zip 9, .puml 5, (none) 3)

## Summary
- 1120 nodes · 1944 edges · 80 communities (56 shown, 24 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 59 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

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
- Map layers and selection
- TypeScript compiler settings
- GTFS mapping validation
- Package build commands
- Standalone worker staging
- Schematic SVG rendering
- About page components
- Markdown block rendering
- Copilot environment setup
- Route leg GeoJSON
- Operator filters and sidebar
- Schematic design decisions
- Static GTFS inputs
- Development dependencies
- Slide navigation controls
- Slide search dialog
- Route filtering tests
- App icon generation
- Package metadata
- Historical ferry coverage
- Slide route navigation
- Map features and basemaps
- Schematic view navigation
- Slide overview
- Slide auto animation
- Slide keyboard shortcuts
- Web application architecture
- Next.js application setup
- Live vessel positions
- Map sidebar controls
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
- Basemap selection
- Talk deck rendering
- Markdown heading slugs
- Docker service configuration
- Browser smoke tests
- Map click details
- Mosquito Fleet popups
- Slide number display
- Presentation cursor visibility
- Static talk deployment
- Cross-border trip planning
- Ferry domain model
- ESLint configuration
- Application runtime dependencies
- Ferry icon variants
- Web talk narrative
- Presentation activation
- Graphify repository workflow
- Architecture decision records
- Package install scripts
- Panda CSS configuration
- Salish Sea artwork
- Markdown preprocessing hooks
- Vitest DOM setup
- Regional shoreline imagery

## God Nodes (most connected - your core abstractions)
1. `_` - 47 edges
2. `C` - 32 edges
3. `Architecture overview` - 26 edges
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
- `ADR 0009 — Stage static talk decks at build time` --references--> `TALKS`  [EXTRACTED]
  docs/adr/0009-talk-decks-as-staged-static-files.md → scripts/copy-talks.mjs
- `Architecture overview` --references--> `FerryMap()`  [EXTRACTED]
  docs/architecture/README.md → src/components/map/ferry-map.tsx
- `ADR 0006 — Separate SVG route diagram` --references--> `routesToLineFeatureCollection()`  [EXTRACTED]
  docs/adr/0006-octolinear-diagram-as-separate-page.md → src/domain/geojson.ts
- `ADR 0008 — Generate print files from diagram code` --references--> `buildSchematicDiagram()`  [EXTRACTED]
  docs/adr/0008-print-files-from-diagram-code.md → src/domain/schematic.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Runtime containers in the C4 model** — docs_architecture_readme_next_js_web_app, docs_architecture_readme_browser_ui, docs_architecture_readme_live_vessel_proxy [EXTRACTED 1.00]

## Communities (80 total, 24 thin omitted)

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
Cohesion: 0.12
Nodes (6): build(), normalize(), service_dates(), table(), archive(), GtfsTests

### Community 5 - "Continuous integration"
Cohesion: 0.08
Nodes (30): permissions, runs-on, steps, concurrency, cancel-in-progress, group, permissions, runs-on (+22 more)

### Community 6 - "Print file generation"
Cohesion: 0.11
Nodes (25): sharp, dpi, fromRoot, outDir, { values }, cropView(), escapeXml(), GridBox (+17 more)

### Community 7 - "Schematic route strokes"
Cohesion: 0.13
Nodes (23): FerryRoute, assignLanes(), buildSchematicDiagram(), compareLanes(), defaultBend(), isCanonical(), isOctolinear(), legVertices() (+15 more)

### Community 9 - "Octolinear schematic layout"
Cohesion: 0.13
Nodes (22): legVias, SCHEMATIC_BORDER, SCHEMATIC_INSETS, SCHEMATIC_LAND, SCHEMATIC_LAND_LINKS, SCHEMATIC_LAYOUT, SCHEMATIC_WATER_LABELS, SchematicInset (+14 more)

### Community 10 - "Map layers and selection"
Cohesion: 0.14
Nodes (23): MapClickChoice, MOSQUITO_FLEET_LAYER_IDS, operatorColorExpression, VesselProperties, ACTIVE_LINE_OPACITY, FIT_BOUNDS_PADDING, ROUTE_LINE_WIDTH, ROUTE_OFFSET_SPACING (+15 more)

### Community 11 - "TypeScript compiler settings"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 12 - "GTFS mapping validation"
Cohesion: 0.15
Nodes (19): checkCalendar(), checkMappings(), checkMembership(), checkRoute(), checkTerminals(), coordinatesValid(), Feed, FeedRoute (+11 more)

### Community 13 - "Package build commands"
Cohesion: 0.10
Nodes (20): scripts, build, build-gtfs, build-route-geometry, check-gtfs, dev, export:routes, favicons (+12 more)

### Community 14 - "Standalone worker staging"
Cohesion: 0.11
Nodes (13): @vitejs/plugin-react@^6.0.5, @vitejs/plugin-react, candidates, copied, dest, __dirname, isEsm, outDir (+5 more)

### Community 15 - "Schematic SVG rendering"
Cohesion: 0.23
Nodes (17): diagramSvg(), DiagramSvg(), routeTitle(), VIEW, ZOOM_STEPS, boxPath(), DiagramView, LABEL_DIRECTIONS (+9 more)

### Community 16 - "About page components"
Cohesion: 0.15
Nodes (16): AboutHeader(), AboutPage(), CoverageList(), ExternalLink(), ExternalLinkProps, gtfsPublishers, linkClassName, metadata (+8 more)

### Community 18 - "Copilot environment setup"
Cohesion: 0.11
Nodes (17): permissions, runs-on, steps, jobs, copilot-setup-steps, name, on, pull_request (+9 more)

### Community 19 - "Route leg GeoJSON"
Cohesion: 0.20
Nodes (15): ROUTE_LEG_GEOMETRY_BY_DIRECTED_TERMINAL_IDS, compareCodeUnits(), directedLegKey(), legKey(), orientWestToEast(), RouteLeg, routeLegGeometry(), RouteLegGeometryByDirectedTerminalIds (+7 more)

### Community 20 - "Operator filters and sidebar"
Cohesion: 0.20
Nodes (11): ALL_OPERATOR_IDS, FerryMark(), OperatorSection(), SidebarView, OperatorFilter(), OperatorFilterProps, OPERATORS, FerryMode (+3 more)

### Community 21 - "Schematic design decisions"
Cohesion: 0.14
Nodes (16): ADR 0006 — Separate SVG route diagram, Hand-placed octolinear grid, Shared corridor lane ordering, Shared map sidebar, SVG route diagram, ADR 0008 — Generate print files from diagram code, Printful print requirements, Puget Sound tote crop (+8 more)

### Community 22 - "Static GTFS inputs"
Cohesion: 0.17
Nodes (13): Calendar exceptions, Mobility Database catalog, Offline regeneration, Pinned GTFS archives, Pinned GTFS validation, Route and stop ID mappings, Terminal coordinate tolerance, ADR 0001: Use a static, hand-curated ferry dataset as the source of truth (+5 more)

### Community 23 - "Development dependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint@^9, jsdom@^29.1.1, sharp@^0.35.5, @testing-library/dom@^10.4.0, @types/react-dom@^19, typescript@^5, vitest@^4.1.12 (+7 more)

### Community 26 - "Route filtering tests"
Cohesion: 0.21
Nodes (6): @testing-library/react@^16.3.2, @testing-library/react, vitest, GTFS, OPERATORS_BY_ID, ROUTES

### Community 27 - "App icon generation"
Cohesion: 0.14
Nodes (11): Architecture overview, Browser UI, Build-time route geometry, C4 model, Curated ferry dataset, Live vessel proxy, Maintainer scripts, Netlify deployment (+3 more)

### Community 28 - "Package metadata"
Cohesion: 0.14
Nodes (13): react-dom@19.2.8, description, @types/node@^20, @types/react@^19, engines, node, name, private (+5 more)

### Community 29 - "Historical ferry coverage"
Cohesion: 0.19
Nodes (12): 1908 Mosquito Fleet, data/ — build-time inputs, Lowtide Seattle, ODbL attribution, OSM ferry-route geometry, OSM ferry terminal nodes, Salish navigation mesh, Standalone ferry ways (+4 more)

### Community 31 - "Map features and basemaps"
Cohesion: 0.17
Nodes (12): ADR 0007 — Selectable hosted basemaps, Hosted vector styles, Inline raster styles, Layer rebuild after map.setStyle, OpenFreeMap Positron, Stadia domain authentication, createMapFeatureChoices(), emptyFeatureCollection() (+4 more)

### Community 32 - "Schematic view navigation"
Cohesion: 0.29
Nodes (10): metadata, SchematicPage(), SidebarFooter(), useRouteFilter(), ViewSwitch(), RouteLegend(), SchematicDiagram(), DiagramKey() (+2 more)

### Community 36 - "Web application architecture"
Cohesion: 0.25
Nodes (10): ADR 0003: Use Next.js App Router with a client-side MapLibre map and a server-side vessel proxy, MapLibre GL JS, Next.js App Router, MapLibre worker staging, Octolinear route diagram, Playwright smoke tests, Printful tee and tote, Salish Sea Ferry Map (+2 more)

### Community 37 - "Next.js application setup"
Cohesion: 0.20
Nodes (4): nextConfig, next, metadata, viewport

### Community 38 - "Live vessel positions"
Cohesion: 0.33
Nodes (7): GET(), EMPTY_STATE, VesselPositionsState, isFiniteNumber(), parseVesselLocations(), RawWsdotVesselLocation, VesselPosition

### Community 39 - "Map sidebar controls"
Cohesion: 0.35
Nodes (9): Home(), AppShell(), BasemapSection(), HistoricalLayers(), LiveLayers(), SidebarIntro(), RouteCount(), SidebarHeader() (+1 more)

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
Cohesion: 0.20
Nodes (10): Coast Salish design elements, CUGOS lightning talk, October 2026, Ignite format, Stefan Freelan basin map, Bike and ferry loop, Dock-level terminal audit, Embedded WebP slide artwork, One Sea, 23 Ferry Operators, Zero Maps (offline) (+2 more)

### Community 52 - "UI dependency overrides"
Cohesion: 0.22
Nodes (9): @zag-js/core, overrides, @ark-ui/anatomy, browserslist, effect, postcss, postcss-selector-parser, @zag-js/time-picker (+1 more)

### Community 53 - "Basemap selection"
Cohesion: 0.25
Nodes (7): maplibre-gl@^6.3.0, maplibre-gl, BasemapId, BASEMAPS, stadiaApiKey, FerryMapProps, mock

### Community 54 - "Talk deck rendering"
Cohesion: 0.31
Nodes (4): d(), frame(), play(), step()

### Community 56 - "Docker service configuration"
Cohesion: 0.25
Nodes (7): build, environment, ports, restart, NODE_ENV, services, app

### Community 57 - "Browser smoke tests"
Cohesion: 0.25
Nodes (3): EMPTY_STYLE, @playwright/test@~1.64.0, @playwright/test

### Community 58 - "Map click details"
Cohesion: 0.29
Nodes (8): geometrySourceLabel(), historicalClickChoice(), mapClickChoice(), pointCoordinates(), routeClickChoice(), routeLegGeometrySource(), terminalClickChoice(), vesselClickChoice()

### Community 59 - "Mosquito Fleet popups"
Cohesion: 0.29
Nodes (6): createMosquitoFleetPopup(), HistoricalFeatureProperties, LOWTIDE_URL, MOSQUITO_FLEET_LAYERS, MOSQUITO_FLEET_SOURCE, MOSQUITO_FLEET_SOURCE_ID

### Community 62 - "Static talk deployment"
Cohesion: 0.33
Nodes (6): ADR 0009 — Stage static talk decks at build time, Next.js talk URL rewrite, Offline deck, Static talk staging, root, TALKS

### Community 63 - "Cross-border trip planning"
Cohesion: 0.33
Nodes (6): Agency fragmentation, Cross-border Salish Sea, Interview provenance, Kingston–Bainbridge bike loop, Salish Sea Ferry Map — "why" copy, Operator coverage

### Community 64 - "Ferry domain model"
Cohesion: 0.53
Nodes (6): ADR 0002: Keep the core domain model small and derive map views from it, Derived GeoJSON, FerryRoute, Operator catalogue, Terminal, Small ferry domain

### Community 65 - "ESLint configuration"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint-config-next@16.3.5, typescript-eslint@^8.73.0, eslint-config-next, typescript-eslint

### Community 66 - "Application runtime dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @ark-ui/react@^5.38.1, next@16.4.5, react@19.2.8, @ark-ui/react, react

### Community 67 - "Ferry icon variants"
Cohesion: 0.33
Nodes (6): Green square ferry app icon (192 px), Green square ferry app icon (512 px), Green square ferry app icon source, Circular ferry favicon source, Green square ferry Apple icon, Circular ferry app icon

### Community 68 - "Web talk narrative"
Cohesion: 0.33
Nodes (6): Bike and ferry loop, Dock-level terminal audit, One Sea, 23 Ferry Operators, Zero Maps (web), Regional ferry scope, Stefan Freelan basin map, WSDOT vessel positions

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
- **83 isolated node(s):** `Data integrity tests`, `Operator hex colors`, `Mermaid diagram validator`, `Mermaid diagram preview`, `Mermaid GitHub Sync` (+78 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 436 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `Markdown block tokenization` to `Slide overview`, `Markdown lexical analysis`, `Markdown preprocessing hooks`, `Inline Markdown rendering`, `Markdown block rendering`, `Markdown heading slugs`?**
  _High betweenness centrality (0.290) - this node is a cross-community bridge._
- **What connects `Data integrity tests`, `Operator hex colors`, `Mermaid diagram validator` to the rest of the system?**
  _83 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Ferry route geometry` be split into smaller, more focused modules?**
  _Cohesion score 0.06939890710382514 - nodes in this community are weakly interconnected._
- **Why does `M` connect `Markdown heading slugs` to `Markdown block tokenization`?**
  _High betweenness centrality (0.276) - this node is a cross-community bridge._
- **Should `Ferry system architecture` be split into smaller, more focused modules?**
  _Cohesion score 0.0899854862119013 - nodes in this community are weakly interconnected._
- **Why does `Architecture overview` connect `App icon generation` to `Ferry route geometry`, `Print file generation`, `Live vessel positions`, `Octolinear schematic layout`, `GTFS mapping validation`, `Standalone worker staging`, `Route GeoJSON export`, `Route leg GeoJSON`, `Schematic design decisions`, `Route filtering tests`, `Static talk deployment`, `Map features and basemaps`?**
  _High betweenness centrality (0.216) - this node is a cross-community bridge._
- **Should `Markdown block tokenization` be split into smaller, more focused modules?**
  _Cohesion score 0.08571428571428572 - nodes in this community are weakly interconnected._