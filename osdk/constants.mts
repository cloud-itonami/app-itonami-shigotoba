export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shigotoba" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shigotoba-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shigotobajobmarketplace" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShigotoba" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shigotoba Job Marketplace Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a global job-search platform that aggregates listings from public APIs, tracks candidate applications, and surfaces market insights across countries, skills, and remote-work modalities." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "SkillTaxonomy": "entityId",
  "MarketInsight": "entityId",
  "DataSourceFeed": "entityId"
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
  "recompute-market-insight": {
    "objectType": "MarketInsight",
    "primaryKey": "entityId"
  },
  "toggle-data-source-feed": {
    "objectType": "DataSourceFeed",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
