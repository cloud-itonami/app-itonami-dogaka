import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyActorCharter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorDid: {
      displayName: 'ActorDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    capabilitySet: {
      displayName: 'CapabilitySet';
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
    isCharterCompliant: {
      displayName: 'IsCharterCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    subscribeReposCount: {
      displayName: 'SubscribeReposCount';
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
   * Validate and mark an actor record as charter-compliant against the etzhayyim Charter requirements.
   */
  export interface Params {
    readonly actorDid: ActionParam.PrimitiveType<'string'>;

    readonly capabilitySet: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCharterCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly subscribeReposCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validate and mark an actor record as charter-compliant against the etzhayyim Charter requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyActorCharter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyActorCharter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validate and mark an actor record as charter-compliant against the etzhayyim Charter requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorDid
 * @param {ActionParam.PrimitiveType<"string">} capabilitySet
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCharterCompliant]
 * @param {ActionParam.PrimitiveType<"integer">} subscribeReposCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyActorCharter extends ActionDefinition<certifyActorCharter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyActorCharter';
    description: 'Validate and mark an actor record as charter-compliant against the etzhayyim Charter requirements.';
    displayName: 'Certify Actor Charter Compliance';
    modifiedEntities: {
      DogakaActor: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyActorCharter.ParamsDefinition;
    rid: 'ri.action.certify-actor-charter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-actor-charter';

    signatures: certifyActorCharter.Signatures;
  };
  apiName: 'certifyActorCharter';
  type: 'action';
  unsanitizedApiName: 'certify-actor-charter';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyActorCharter: certifyActorCharter = {
  apiName: 'certifyActorCharter',
  type: 'action',
  unsanitizedApiName: 'certify-actor-charter',
  osdkMetadata: $osdkMetadata,
};
