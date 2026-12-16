export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shigotoba" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shigotoba-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shigotobajobmarketplace" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShigotoba" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shigotoba Job Marketplace Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a global job-search platform that ingests listings from public APIs, tracks candidate applications, and derives market insights across countries, skills, and remote-work trends." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "shigotobaJobMarketplaceToRepositoryAnchor",
    "fromObject": "JobListing",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "shigotobaJobMarketplaceToCanonicalParent",
    "fromObject": "JobListing",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/shigotoba-job-marketplace-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "JobListing": "entityId",
  "CandidateApplication": "entityId",
  "DataSourceFeed": "entityId",
  "SkillTaxonomy": "entityId",
  "MarketInsight": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-job-listing": {
    "objectType": "JobListing",
    "primaryKey": "entityId"
  },
  "submit-application": {
    "objectType": "CandidateApplication",
    "primaryKey": "entityId"
  },
  "update-application-status": {
    "objectType": "CandidateApplication",
    "primaryKey": "entityId"
  },
  "toggle-data-source-feed": {
    "objectType": "DataSourceFeed",
    "primaryKey": "entityId"
  },
  "recompute-market-insight": {
    "objectType": "MarketInsight",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
