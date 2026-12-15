import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDogakaShot {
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
   * Register a new shot atom with its USD scene graph reference and initialize pipeline stage tracking.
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
     * Register a new shot atom with its USD scene graph reference and initialize pipeline stage tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDogakaShot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDogakaShot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new shot atom with its USD scene graph reference and initialize pipeline stage tracking.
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
export interface registerDogakaShot extends ActionDefinition<registerDogakaShot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDogakaShot';
    description: 'Register a new shot atom with its USD scene graph reference and initialize pipeline stage tracking.';
    displayName: 'Register Dogaka Shot';
    modifiedEntities: {
      DogakaShot: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDogakaShot.ParamsDefinition;
    rid: 'ri.action.register-dogaka-shot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-dogaka-shot';

    signatures: registerDogakaShot.Signatures;
  };
  apiName: 'registerDogakaShot';
  type: 'action';
  unsanitizedApiName: 'register-dogaka-shot';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDogakaShot: registerDogakaShot = {
  apiName: 'registerDogakaShot',
  type: 'action',
  unsanitizedApiName: 'register-dogaka-shot',
  osdkMetadata: $osdkMetadata,
};
