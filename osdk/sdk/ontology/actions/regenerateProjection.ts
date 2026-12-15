import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace regenerateProjection {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    floorId: {
      displayName: 'FloorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    generatorTool: {
      displayName: 'GeneratorTool';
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
    isEditable: {
      displayName: 'IsEditable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outputPath: {
      displayName: 'OutputPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    projectionId: {
      displayName: 'ProjectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    projectionType: {
      displayName: 'ProjectionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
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
   * Triggers re-generation of a machine projection from the current grammar EDN catalog, updating the embedded CLJC, TextMate JSON, or VS Code theme.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly floorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly generatorTool: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEditable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outputPath: ActionParam.PrimitiveType<'string'>;

    readonly projectionId: ActionParam.PrimitiveType<'string'>;

    readonly projectionType: ActionParam.PrimitiveType<'string'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers re-generation of a machine projection from the current grammar EDN catalog, updating the embedded CLJC, TextMate JSON, or VS Code theme.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: regenerateProjection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<regenerateProjection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers re-generation of a machine projection from the current grammar EDN catalog, updating the embedded CLJC, TextMate JSON, or VS Code theme.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [floorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} generatorTool
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEditable]
 * @param {ActionParam.PrimitiveType<"string">} outputPath
 * @param {ActionParam.PrimitiveType<"string">} projectionId
 * @param {ActionParam.PrimitiveType<"string">} projectionType
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface regenerateProjection extends ActionDefinition<regenerateProjection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'regenerateProjection';
    description: 'Triggers re-generation of a machine projection from the current grammar EDN catalog, updating the embedded CLJC, TextMate JSON, or VS Code theme.';
    displayName: 'Regenerate Projection';
    modifiedEntities: {
      GeneratedProjection: {
        created: true;
        modified: false;
      };
    };
    parameters: regenerateProjection.ParamsDefinition;
    rid: 'ri.action.regenerate-projection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'regenerate-projection';

    signatures: regenerateProjection.Signatures;
  };
  apiName: 'regenerateProjection';
  type: 'action';
  unsanitizedApiName: 'regenerate-projection';
  osdkMetadata: typeof $osdkMetadata;
}

export const regenerateProjection: regenerateProjection = {
  apiName: 'regenerateProjection',
  type: 'action',
  unsanitizedApiName: 'regenerate-projection',
  osdkMetadata: $osdkMetadata,
};
