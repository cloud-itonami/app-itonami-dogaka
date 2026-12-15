import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMigrationExtraction {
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
    extractedAt: {
      displayName: 'ExtractedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    fileCount: {
      displayName: 'FileCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcePath: {
      displayName: 'SourcePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceRepo: {
      displayName: 'SourceRepo';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceRevision: {
      displayName: 'SourceRevision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalBytes: {
      displayName: 'TotalBytes';
      multiplicity: false;
      nullable: true;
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
   * Log a migration extraction event capturing source repo, revision, file count, and byte totals.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly fileCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourcePath: ActionParam.PrimitiveType<'string'>;

    readonly sourceRepo: ActionParam.PrimitiveType<'string'>;

    readonly sourceRevision: ActionParam.PrimitiveType<'string'>;

    readonly totalBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a migration extraction event capturing source repo, revision, file count, and byte totals.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMigrationExtraction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMigrationExtraction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a migration extraction event capturing source repo, revision, file count, and byte totals.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [extractedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [fileCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} sourcePath
 * @param {ActionParam.PrimitiveType<"string">} sourceRepo
 * @param {ActionParam.PrimitiveType<"string">} sourceRevision
 * @param {ActionParam.PrimitiveType<"integer">} [totalBytes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMigrationExtraction extends ActionDefinition<recordMigrationExtraction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMigrationExtraction';
    description: 'Log a migration extraction event capturing source repo, revision, file count, and byte totals.';
    displayName: 'Record Migration Extraction';
    modifiedEntities: {
      DogakaMigrationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMigrationExtraction.ParamsDefinition;
    rid: 'ri.action.record-migration-extraction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-migration-extraction';

    signatures: recordMigrationExtraction.Signatures;
  };
  apiName: 'recordMigrationExtraction';
  type: 'action';
  unsanitizedApiName: 'record-migration-extraction';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMigrationExtraction: recordMigrationExtraction = {
  apiName: 'recordMigrationExtraction',
  type: 'action',
  unsanitizedApiName: 'record-migration-extraction',
  osdkMetadata: $osdkMetadata,
};
