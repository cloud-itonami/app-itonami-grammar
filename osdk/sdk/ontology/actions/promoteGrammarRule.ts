import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteGrammarRule {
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
    isAdmissible: {
      displayName: 'IsAdmissible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastMutatedAt: {
      displayName: 'LastMutatedAt';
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
    ruleBody: {
      displayName: 'RuleBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleName: {
      displayName: 'RuleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tier: {
      displayName: 'Tier';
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
  };

  /**
   * Promotes a grammar rule from draft status to the admissible safe-subset surface, requiring all linked mutation tests to pass.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAdmissible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastMutatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ruleBody: ActionParam.PrimitiveType<'string'>;

    readonly ruleName: ActionParam.PrimitiveType<'string'>;

    readonly tier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a grammar rule from draft status to the admissible safe-subset surface, requiring all linked mutation tests to pass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteGrammarRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteGrammarRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a grammar rule from draft status to the admissible safe-subset surface, requiring all linked mutation tests to pass.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isAdmissible]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMutatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} ruleBody
 * @param {ActionParam.PrimitiveType<"string">} ruleName
 * @param {ActionParam.PrimitiveType<"string">} tier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteGrammarRule extends ActionDefinition<promoteGrammarRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteGrammarRule';
    description: 'Promotes a grammar rule from draft status to the admissible safe-subset surface, requiring all linked mutation tests to pass.';
    displayName: 'Promote Grammar Rule';
    modifiedEntities: {
      GrammarRule: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteGrammarRule.ParamsDefinition;
    rid: 'ri.action.promote-grammar-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-grammar-rule';

    signatures: promoteGrammarRule.Signatures;
  };
  apiName: 'promoteGrammarRule';
  type: 'action';
  unsanitizedApiName: 'promote-grammar-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteGrammarRule: promoteGrammarRule = {
  apiName: 'promoteGrammarRule',
  type: 'action',
  unsanitizedApiName: 'promote-grammar-rule',
  osdkMetadata: $osdkMetadata,
};
