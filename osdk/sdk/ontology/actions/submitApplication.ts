import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantEmail: {
      displayName: 'ApplicantEmail';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicantName: {
      displayName: 'ApplicantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicationStatus: {
      displayName: 'ApplicationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cvUrl: {
      displayName: 'CvUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    lastStatusChangeAt: {
      displayName: 'LastStatusChangeAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Records a new candidate application against a job listing, setting the initial status to 'submitted' and capturing the CV URL.
   */
  export interface Params {
    readonly applicantEmail: ActionParam.PrimitiveType<'string'>;

    readonly applicantName: ActionParam.PrimitiveType<'string'>;

    readonly applicationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cvUrl: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastStatusChangeAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new candidate application against a job listing, setting the initial status to 'submitted' and capturing the CV URL.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new candidate application against a job listing, setting the initial status to 'submitted' and capturing the CV URL.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantEmail
 * @param {ActionParam.PrimitiveType<"string">} applicantName
 * @param {ActionParam.PrimitiveType<"string">} [applicationStatus]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cvUrl
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastStatusChangeAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitApplication extends ActionDefinition<submitApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitApplication';
    description: "Records a new candidate application against a job listing, setting the initial status to 'submitted' and capturing the CV URL.";
    displayName: 'Submit Application';
    modifiedEntities: {
      CandidateApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: submitApplication.ParamsDefinition;
    rid: 'ri.action.submit-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-application';

    signatures: submitApplication.Signatures;
  };
  apiName: 'submitApplication';
  type: 'action';
  unsanitizedApiName: 'submit-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitApplication: submitApplication = {
  apiName: 'submitApplication',
  type: 'action',
  unsanitizedApiName: 'submit-application',
  osdkMetadata: $osdkMetadata,
};
