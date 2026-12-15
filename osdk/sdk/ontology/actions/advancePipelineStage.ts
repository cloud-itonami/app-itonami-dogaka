import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advancePipelineStage {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRenderable: {
      displayName: 'IsRenderable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pipelineStage: {
      displayName: 'PipelineStage';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shotLabel: {
      displayName: 'ShotLabel';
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
    usdSceneGraphUri: {
      displayName: 'UsdSceneGraphUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Advance the shot's pipeline stage index forward, validating that the current stage is non-blocking.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRenderable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pipelineStage: ActionParam.PrimitiveType<'integer'>;

    readonly shotLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usdSceneGraphUri: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance the shot's pipeline stage index forward, validating that the current stage is non-blocking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advancePipelineStage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advancePipelineStage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance the shot's pipeline stage index forward, validating that the current stage is non-blocking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRenderable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"integer">} pipelineStage
 * @param {ActionParam.PrimitiveType<"string">} shotLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} usdSceneGraphUri
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advancePipelineStage extends ActionDefinition<advancePipelineStage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advancePipelineStage';
    description: "Advance the shot's pipeline stage index forward, validating that the current stage is non-blocking.";
    displayName: 'Advance Pipeline Stage';
    modifiedEntities: {
      DogakaShot: {
        created: true;
        modified: false;
      };
    };
    parameters: advancePipelineStage.ParamsDefinition;
    rid: 'ri.action.advance-pipeline-stage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-pipeline-stage';

    signatures: advancePipelineStage.Signatures;
  };
  apiName: 'advancePipelineStage';
  type: 'action';
  unsanitizedApiName: 'advance-pipeline-stage';
  osdkMetadata: typeof $osdkMetadata;
}

export const advancePipelineStage: advancePipelineStage = {
  apiName: 'advancePipelineStage',
  type: 'action',
  unsanitizedApiName: 'advance-pipeline-stage',
  osdkMetadata: $osdkMetadata,
};
