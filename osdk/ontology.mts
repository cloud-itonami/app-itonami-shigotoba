import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objJobListing = defineObject({
  apiName: "JobListing",
  displayName: "Job Listing",
  pluralDisplayName: "Job Listings",
  description: "A single job posting ingested from a public catalogue API such as remotive, arbeitnow, or remoteok.",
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
    minSalaryUsd: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCandidateApplication = defineObject({
  apiName: "CandidateApplication",
  displayName: "Candidate Application",
  pluralDisplayName: "Candidate Applications",
  description: "An application submitted by a candidate against a specific job listing, tracking status through the hiring pipeline.",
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
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataSourceFeed = defineObject({
  apiName: "DataSourceFeed",
  displayName: "Data Source Feed",
  pluralDisplayName: "Data Source Feeds",
  description: "A configured upstream catalogue feed (remotive, arbeitnow, remoteok) that periodically ingests job listings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedName: str(),
    endpointUrl: str(),
    isActive: bool(),
    lastSyncAt: ts(),
    syncIntervalMinutes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSkillTaxonomy = defineObject({
  apiName: "SkillTaxonomy",
  displayName: "Skill Taxonomy",
  pluralDisplayName: "Skill Taxonomys",
  description: "A canonical skill entry used to classify and filter job listings by required competencies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skillName: str(),
    skillCategory: str(),
    demandScore: dbl(),
    lastUpdatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketInsight = defineObject({
  apiName: "MarketInsight",
  displayName: "Market Insight",
  pluralDisplayName: "Market Insights",
  description: "An aggregated analytical snapshot of job-market metrics computed across all active listings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotDate: ts(),
    totalListingCount: int(),
    remoteRatio: dbl(),
    topCountryCode: str(),
    topSkillName: str(),
    medianSalaryUsd: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkListingHasApplication = defineLink({
  apiName: "listingHasApplication",
  one: {
    object: objJobListing,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCandidateApplication,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeedSourceListing = defineLink({
  apiName: "feedSourceListing",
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

export const linkListingRequiresSkill = defineLink({
  apiName: "listingRequiresSkill",
  one: {
    object: objJobListing,
    metadata: {
      apiName: "requiredSkills",
      displayName: "requiredSkills",
      pluralDisplayName: "requiredSkills",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkillTaxonomy,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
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
      apiName: "insight",
      displayName: "insight",
      pluralDisplayName: "insight",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "shigotobaJobMarketplaceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "shigotobaJobMarketplaceGovernedRecords",
      displayName: "shigotobaJobMarketplaceGovernedRecords",
      pluralDisplayName: "shigotobaJobMarketplaceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobListing,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "shigotobaJobMarketplaceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "shigotobaJobMarketplaceDomainItems",
      displayName: "shigotobaJobMarketplaceDomainItems",
      pluralDisplayName: "shigotobaJobMarketplaceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobListing,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestJobListing = defineCreateObjectAction({
  objectType: objJobListing,
  apiName: "ingest-job-listing",
  displayName: "Ingest Job Listing",
  description: "Creates or upserts a job listing record from an upstream catalogue feed, validating required fields and setting the ingestedAt timestamp.",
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
  displayName: "Submit Application",
  description: "Records a new candidate application against a job listing, setting the initial status to 'submitted' and capturing the CV URL.",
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
  displayName: "Update Application Status",
  description: "Transitions an application to a new pipeline status (reviewing, interview, offered, rejected, or withdrawn) and stamps the lastStatusChangeAt timestamp.",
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

export const actionToggleDataSourceFeed = defineCreateObjectAction({
  objectType: objDataSourceFeed,
  apiName: "toggle-data-source-feed",
  displayName: "Toggle Data Source Feed",
  description: "Enables or disables a catalogue feed, controlling whether periodic ingestion continues for that source.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedName: reqStr(),
    endpointUrl: reqStr(),
    isActive: reqBool(),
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
  displayName: "Recompute Market Insight",
  description: "Recalculates aggregate market metrics (listing counts, remote ratio, top skills, median salary) across all active listings and writes a new snapshot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotDate: reqTs(),
    totalListingCount: reqInt(),
    remoteRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
