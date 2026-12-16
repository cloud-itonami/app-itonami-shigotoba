<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shigotoba — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shigotoba-v1`
- **Display Name**: Shigotoba Job Marketplace Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shigotobaJobMarketplaceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shigotobaJobMarketplaceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `JobListing` (PK: `entityId`) — A single job posting ingested from a public catalogue API such as remotive, arbeitnow, or remoteok.
- `CandidateApplication` (PK: `entityId`) — An application submitted by a candidate against a specific job listing, tracking status through the hiring pipeline.
- `DataSourceFeed` (PK: `entityId`) — A configured upstream catalogue feed (remotive, arbeitnow, remoteok) that periodically ingests job listings.
- `SkillTaxonomy` (PK: `entityId`) — A canonical skill entry used to classify and filter job listings by required competencies.
- `MarketInsight` (PK: `entityId`) — An aggregated analytical snapshot of job-market metrics computed across all active listings.
