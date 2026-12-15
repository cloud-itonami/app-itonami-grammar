import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishExtension {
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
    extensionId: {
      displayName: 'ExtensionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    extensionName: {
      displayName: 'ExtensionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    extensionVersion: {
      displayName: 'ExtensionVersion';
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
    lastPublished: {
      displayName: 'LastPublished';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    projectionId: {
      displayName: 'ProjectionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    supportsDarkTheme: {
      displayName: 'SupportsDarkTheme';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    supportsLightTheme: {
      displayName: 'SupportsLightTheme';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Publishes the VS Code extension with the latest generated syntax and theme artifacts.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extensionId: ActionParam.PrimitiveType<'string'>;

    readonly extensionName: ActionParam.PrimitiveType<'string'>;

    readonly extensionVersion: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastPublished?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly projectionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly supportsDarkTheme: ActionParam.PrimitiveType<'boolean'>;

    readonly supportsLightTheme?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes the VS Code extension with the latest generated syntax and theme artifacts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishExtension.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishExtension.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes the VS Code extension with the latest generated syntax and theme artifacts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} extensionId
 * @param {ActionParam.PrimitiveType<"string">} extensionName
 * @param {ActionParam.PrimitiveType<"string">} extensionVersion
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPublished]
 * @param {ActionParam.PrimitiveType<"string">} [projectionId]
 * @param {ActionParam.PrimitiveType<"boolean">} supportsDarkTheme
 * @param {ActionParam.PrimitiveType<"boolean">} [supportsLightTheme]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishExtension extends ActionDefinition<publishExtension.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishExtension';
    description: 'Publishes the VS Code extension with the latest generated syntax and theme artifacts.';
    displayName: 'Publish Editor Extension';
    modifiedEntities: {
      EditorExtension: {
        created: true;
        modified: false;
      };
    };
    parameters: publishExtension.ParamsDefinition;
    rid: 'ri.action.publish-extension';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-extension';

    signatures: publishExtension.Signatures;
  };
  apiName: 'publishExtension';
  type: 'action';
  unsanitizedApiName: 'publish-extension';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishExtension: publishExtension = {
  apiName: 'publishExtension',
  type: 'action',
  unsanitizedApiName: 'publish-extension',
  osdkMetadata: $osdkMetadata,
};
