import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SkillTaxonomy } from './SkillTaxonomy.js';
import type { CandidateApplication } from './CandidateApplication.js';
import type { DataSourceFeed } from './DataSourceFeed.js';
import type { MarketInsight } from './MarketInsight.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace JobListing {
  export type PropertyKeys =
    | 'companyName'
    | 'countryCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'employmentType'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'remoteCategory'
    | 'salaryMinUsd'
    | 'title'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly analyzedByInsight: $SingleLinkAccessor<MarketInsight>;
    readonly skills: SkillTaxonomy.ObjectSet;
    readonly sourceFeed: $SingleLinkAccessor<DataSourceFeed>;
    readonly targetListing: $SingleLinkAccessor<CandidateApplication>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompanyName'
     */
    readonly companyName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CountryCode'
     */
    readonly countryCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EmploymentType'
     */
    readonly employmentType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RemoteCategory'
     */
    readonly remoteCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SalaryMinUsd'
     */
    readonly salaryMinUsd: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<JobListing, JobListing.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JobListing.Props = keyof JobListing.Props,
  > = $Osdk.Instance<JobListing, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JobListing.Props = keyof JobListing.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface JobListing extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'JobListing';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: JobListing.ObjectSet;
    props: JobListing.Props;
    linksType: JobListing.Links;
    strictProps: JobListing.StrictProps;
    requiredProps: 'entityId';
    apiName: 'JobListing';
    description: 'A single job posting aggregated from a public job-board API such as remotive, arbeitnow, or remoteok.';
    displayName: '求人';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      analyzedByInsight: $ObjectMetadata.Link<MarketInsight, false>;
      skills: $ObjectMetadata.Link<SkillTaxonomy, true>;
      sourceFeed: $ObjectMetadata.Link<DataSourceFeed, false>;
      targetListing: $ObjectMetadata.Link<CandidateApplication, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompanyName'
       */
      companyName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CountryCode'
       */
      countryCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EmploymentType'
       */
      employmentType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RemoteCategory'
       */
      remoteCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SalaryMinUsd'
       */
      salaryMinUsd: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.JobListing';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const JobListing = {
  type: 'object',
  apiName: 'JobListing',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.JobListing',
  },
} satisfies JobListing & { internalDoNotUseMetadata: { rid: string } } as JobListing;
