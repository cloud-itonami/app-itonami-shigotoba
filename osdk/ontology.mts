import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-shigotoba under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objJobListing = defineObject({
  apiName: "JobListing",
  displayName: "求人",
  pluralDisplayName: "求人s",
  description: "A single job posting aggregated from a public job-board API such as remotive, arbeitnow, or remoteok.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    companyName: str(),
    countryCode: str(),
    remoteCategory: str(),
    employmentType: str(),
    salaryMinUsd: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCandidateApplication = defineObject({
  apiName: "CandidateApplication",
  displayName: "応募",
  pluralDisplayName: "応募s",
  description: "A job application submitted by a candidate, including CV reference and current pipeline status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    applicantEmail: str(),
    cvUrl: str(),
    applicationStatus: str(),
    submittedAt: ts(),
    lastStatusChangeAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSkillTaxonomy = defineObject({
  apiName: "SkillTaxonomy",
  displayName: "スキル分類",
  pluralDisplayName: "スキル分類s",
  description: "A normalized skill entry used to tag and cross-reference job listings and candidate profiles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skillName: str(),
    skillCategory: str(),
    demandScore: dbl(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketInsight = defineObject({
  apiName: "MarketInsight",
  displayName: "市場インサイト",
  pluralDisplayName: "市場インサイトs",
  description: "An aggregated analytical snapshot of job-market metrics for a given time window and geographic scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    insightType: str(),
    geographicScope: str(),
    totalJobCount: int(),
    remoteRatio: dbl(),
    medianSalaryUsd: dbl(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataSourceFeed = defineObject({
  apiName: "DataSourceFeed",
  displayName: "データソースフィード",
  pluralDisplayName: "データソースフィードs",
  description: "A configured upstream job-board API feed that periodically ingests new listings into the catalogue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedName: str(),
    endpointUrl: str(),
    pollIntervalSeconds: int(),
    lastSuccessfulSync: ts(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkListingRequiresSkill = defineLink({
  apiName: "listingRequiresSkill",
  one: {
    object: objJobListing,
    metadata: {
      apiName: "skills",
      displayName: "skills",
      pluralDisplayName: "skills",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkillTaxonomy,
    metadata: {
      apiName: "referencingListings",
      displayName: "referencingListings",
      pluralDisplayName: "referencingListings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationTargetsListing = defineLink({
  apiName: "applicationTargetsListing",
  one: {
    object: objCandidateApplication,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobListing,
    metadata: {
      apiName: "targetListing",
      displayName: "targetListing",
      pluralDisplayName: "targetListing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeedProducesListing = defineLink({
  apiName: "feedProducesListing",
  one: {
    object: objDataSourceFeed,
    metadata: {
      apiName: "ingestedListings",
      displayName: "ingestedListings",
      pluralDisplayName: "ingestedListings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobListing,
    metadata: {
      apiName: "sourceFeed",
      displayName: "sourceFeed",
      pluralDisplayName: "sourceFeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInsightCoversListing = defineLink({
  apiName: "insightCoversListing",
  one: {
    object: objMarketInsight,
    metadata: {
      apiName: "coveredListings",
      displayName: "coveredListings",
      pluralDisplayName: "coveredListings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobListing,
    metadata: {
      apiName: "analyzedByInsight",
      displayName: "analyzedByInsight",
      pluralDisplayName: "analyzedByInsight",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestJobListing = defineCreateObjectAction({
  objectType: objJobListing,
  apiName: "ingest-job-listing",
  displayName: "求人登録",
  description: "Creates or upserts a job listing record from an upstream data-source feed payload.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    companyName: reqStr(),
    countryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitApplication = defineCreateObjectAction({
  objectType: objCandidateApplication,
  apiName: "submit-application",
  displayName: "応募送信",
  description: "Records a new candidate application against a specific job listing and sets initial status to submitted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    applicantEmail: reqStr(),
    cvUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateApplicationStatus = defineCreateObjectAction({
  objectType: objCandidateApplication,
  apiName: "update-application-status",
  displayName: "応募ステータス更新",
  description: "Transitions an application's pipeline status and stamps the lastStatusChangeAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    applicantEmail: reqStr(),
    cvUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecomputeMarketInsight = defineCreateObjectAction({
  objectType: objMarketInsight,
  apiName: "recompute-market-insight",
  displayName: "市場インサイト再計算",
  description: "Recalculates aggregate job-market metrics for a geographic scope and time window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    insightType: reqStr(),
    geographicScope: reqStr(),
    totalJobCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleDataSourceFeed = defineCreateObjectAction({
  objectType: objDataSourceFeed,
  apiName: "toggle-data-source-feed",
  displayName: "フィード有効/無効切替",
  description: "Enables or disables a data-source feed to control upstream ingestion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedName: reqStr(),
    endpointUrl: reqStr(),
    pollIntervalSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
