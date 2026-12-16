import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recomputeMarketInsight {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    medianSalaryUsd: {
      displayName: 'MedianSalaryUsd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    remoteRatio: {
      displayName: 'RemoteRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotDate: {
      displayName: 'SnapshotDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    topCountryCode: {
      displayName: 'TopCountryCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    topSkillName: {
      displayName: 'TopSkillName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalListingCount: {
      displayName: 'TotalListingCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Recalculates aggregate market metrics (listing counts, remote ratio, top skills, median salary) across all active listings and writes a new snapshot.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly medianSalaryUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly remoteRatio: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly topCountryCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly topSkillName?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalListingCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates aggregate market metrics (listing counts, remote ratio, top skills, median salary) across all active listings and writes a new snapshot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recomputeMarketInsight.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recomputeMarketInsight.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates aggregate market metrics (listing counts, remote ratio, top skills, median salary) across all active listings and writes a new snapshot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [medianSalaryUsd]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} remoteRatio
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotDate
 * @param {ActionParam.PrimitiveType<"string">} [topCountryCode]
 * @param {ActionParam.PrimitiveType<"string">} [topSkillName]
 * @param {ActionParam.PrimitiveType<"integer">} totalListingCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recomputeMarketInsight extends ActionDefinition<recomputeMarketInsight.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recomputeMarketInsight';
    description: 'Recalculates aggregate market metrics (listing counts, remote ratio, top skills, median salary) across all active listings and writes a new snapshot.';
    displayName: 'Recompute Market Insight';
    modifiedEntities: {
      MarketInsight: {
        created: true;
        modified: false;
      };
    };
    parameters: recomputeMarketInsight.ParamsDefinition;
    rid: 'ri.action.recompute-market-insight';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recompute-market-insight';

    signatures: recomputeMarketInsight.Signatures;
  };
  apiName: 'recomputeMarketInsight';
  type: 'action';
  unsanitizedApiName: 'recompute-market-insight';
  osdkMetadata: typeof $osdkMetadata;
}

export const recomputeMarketInsight: recomputeMarketInsight = {
  apiName: 'recomputeMarketInsight',
  type: 'action',
  unsanitizedApiName: 'recompute-market-insight',
  osdkMetadata: $osdkMetadata,
};
