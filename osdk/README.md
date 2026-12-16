<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-grammar — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-grammar-v1`
- **Display Name**: Kotoba Grammar Gate Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotobaGrammarGateToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotobaGrammarGateToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `GrammarRule` (PK: `entityId`) — A single production rule within the Kotoba guest grammar gate, defining the admissible source surface for a syntactic construct.
- `SourceToken` (PK: `entityId`) — A lexical token produced by the portable source tokenizer, representing a single syntactic unit in Kotoba source.
- `GeneratedProjection` (PK: `entityId`) — A machine-generated artifact derived from the grammar gate, such as embedded CLJC, TextMate grammar JSON, or VS Code theme files.
- `EditorExtension` (PK: `entityId`) — A VS Code extension artifact that consumes generated projections to provide syntax highlighting and language support.
- `DependencyFloor` (PK: `entityId`) — An explicit minimum version pin for a transitive dependency, ensuring deterministic resolution across JVM and nbb runtimes.
- `MutationTest` (PK: `entityId`) — A test case that mutates a grammar rule and verifies that the mutation is either caught or correctly propagated, ensuring grammar integrity.
