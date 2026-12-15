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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    geographicScope: {
      displayName: 'GeographicScope';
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
    insightType: {
      displayName: 'InsightType';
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
    remoteRatio: {
      displayName: 'RemoteRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    totalJobCount: {
      displayName: 'TotalJobCount';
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
   * Recalculates aggregate job-market metrics for a geographic scope and time window.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly geographicScope: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly insightType: ActionParam.PrimitiveType<'string'>;

    readonly medianSalaryUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly remoteRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly totalJobCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates aggregate job-market metrics for a geographic scope and time window.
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
 * Recalculates aggregate job-market metrics for a geographic scope and time window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} geographicScope
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} insightType
 * @param {ActionParam.PrimitiveType<"double">} [medianSalaryUsd]
 * @param {ActionParam.PrimitiveType<"double">} [remoteRatio]
 * @param {ActionParam.PrimitiveType<"integer">} totalJobCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recomputeMarketInsight extends ActionDefinition<recomputeMarketInsight.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recomputeMarketInsight';
    description: 'Recalculates aggregate job-market metrics for a geographic scope and time window.';
    displayName: '市場インサイト再計算';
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
