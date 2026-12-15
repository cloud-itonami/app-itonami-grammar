import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyMutation {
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
    expectedOutcome: {
      displayName: 'ExpectedOutcome';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    mutationDescription: {
      displayName: 'MutationDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mutationId: {
      displayName: 'MutationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetRuleId: {
      displayName: 'TargetRuleId';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Runs the mutation test suite against the grammar gate to confirm that the mutation is correctly rejected or accepted.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedOutcome: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mutationDescription: ActionParam.PrimitiveType<'string'>;

    readonly mutationId: ActionParam.PrimitiveType<'string'>;

    readonly targetRuleId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the mutation test suite against the grammar gate to confirm that the mutation is correctly rejected or accepted.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyMutation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyMutation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the mutation test suite against the grammar gate to confirm that the mutation is correctly rejected or accepted.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} expectedOutcome
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} mutationDescription
 * @param {ActionParam.PrimitiveType<"string">} mutationId
 * @param {ActionParam.PrimitiveType<"string">} targetRuleId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyMutation extends ActionDefinition<verifyMutation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyMutation';
    description: 'Runs the mutation test suite against the grammar gate to confirm that the mutation is correctly rejected or accepted.';
    displayName: 'Verify Mutation';
    modifiedEntities: {
      MutationTest: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyMutation.ParamsDefinition;
    rid: 'ri.action.verify-mutation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-mutation';

    signatures: verifyMutation.Signatures;
  };
  apiName: 'verifyMutation';
  type: 'action';
  unsanitizedApiName: 'verify-mutation';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyMutation: verifyMutation = {
  apiName: 'verifyMutation',
  type: 'action',
  unsanitizedApiName: 'verify-mutation',
  osdkMetadata: $osdkMetadata,
};
