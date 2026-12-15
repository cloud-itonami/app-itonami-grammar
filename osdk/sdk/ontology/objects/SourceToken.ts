import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GrammarRule } from './GrammarRule.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SourceToken {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ruleId'
    | 'tokenEndOffset'
    | 'tokenId'
    | 'tokenLine'
    | 'tokenScope'
    | 'tokenStartOffset'
    | 'tokenText'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly grammarRule: $SingleLinkAccessor<GrammarRule>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TokenEndOffset'
     */
    readonly tokenEndOffset: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TokenId'
     */
    readonly tokenId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TokenLine'
     */
    readonly tokenLine: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TokenScope'
     */
    readonly tokenScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TokenStartOffset'
     */
    readonly tokenStartOffset: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TokenText'
     */
    readonly tokenText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SourceToken, SourceToken.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceToken.Props = keyof SourceToken.Props,
  > = $Osdk.Instance<SourceToken, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceToken.Props = keyof SourceToken.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SourceToken extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SourceToken';
  primaryKeyApiName: 'tokenId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SourceToken.ObjectSet;
    props: SourceToken.Props;
    linksType: SourceToken.Links;
    strictProps: SourceToken.StrictProps;
    requiredProps: 'tokenId';
    apiName: 'SourceToken';
    description: 'A token produced by the portable source tokenizer (kotoba.grammar.highlight) representing a lexical unit of Kotoba source.';
    displayName: 'Source Token';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      grammarRule: $ObjectMetadata.Link<GrammarRule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tokenId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenEndOffset'
       */
      tokenEndOffset: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenId'
       */
      tokenId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenLine'
       */
      tokenLine: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenScope'
       */
      tokenScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenStartOffset'
       */
      tokenStartOffset: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenText'
       */
      tokenText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SourceToken';
    status: 'ACTIVE';
    titleProperty: 'tokenId';
    type: 'object';
    visibility: undefined;
  };
}

export const SourceToken = {
  type: 'object',
  apiName: 'SourceToken',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tokenId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SourceToken',
  },
} satisfies SourceToken & { internalDoNotUseMetadata: { rid: string } } as SourceToken;
