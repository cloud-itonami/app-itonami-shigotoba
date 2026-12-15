import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestJobListing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    companyName: {
      displayName: 'CompanyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    countryCode: {
      displayName: 'CountryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    employmentType: {
      displayName: 'EmploymentType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    remoteCategory: {
      displayName: 'RemoteCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    salaryMinUsd: {
      displayName: 'SalaryMinUsd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates or upserts a job listing record from an upstream data-source feed payload.
   */
  export interface Params {
    readonly companyName: ActionParam.PrimitiveType<'string'>;

    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly employmentType?: ActionParam.PrimitiveType<'string'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly remoteCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly salaryMinUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or upserts a job listing record from an upstream data-source feed payload.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestJobListing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestJobListing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or upserts a job listing record from an upstream data-source feed payload.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} companyName
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [employmentType]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [remoteCategory]
 * @param {ActionParam.PrimitiveType<"double">} [salaryMinUsd]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestJobListing extends ActionDefinition<ingestJobListing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestJobListing';
    description: 'Creates or upserts a job listing record from an upstream data-source feed payload.';
    displayName: '求人登録';
    modifiedEntities: {
      JobListing: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestJobListing.ParamsDefinition;
    rid: 'ri.action.ingest-job-listing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-job-listing';

    signatures: ingestJobListing.Signatures;
  };
  apiName: 'ingestJobListing';
  type: 'action';
  unsanitizedApiName: 'ingest-job-listing';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestJobListing: ingestJobListing = {
  apiName: 'ingestJobListing',
  type: 'action',
  unsanitizedApiName: 'ingest-job-listing',
  osdkMetadata: $osdkMetadata,
};
