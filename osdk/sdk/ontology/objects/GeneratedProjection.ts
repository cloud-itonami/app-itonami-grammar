import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GrammarRule } from './GrammarRule.js';
import type { EditorExtension } from './EditorExtension.js';
import type { DependencyFloor } from './DependencyFloor.js';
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

export namespace GeneratedProjection {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'floorId'
    | 'generatedAt'
    | 'generatorTool'
    | 'governanceStatus'
    | 'isEditable'
    | 'outputPath'
    | 'projectionId'
    | 'projectionType'
    | 'ruleId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dependencyFloor: $SingleLinkAccessor<DependencyFloor>;
    readonly editorExtensions: EditorExtension.ObjectSet;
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
     *   display name: 'FloorId'
     */
    readonly floorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratorTool'
     */
    readonly generatorTool: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEditable'
     */
    readonly isEditable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutputPath'
     */
    readonly outputPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectionId'
     */
    readonly projectionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProjectionType'
     */
    readonly projectionType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GeneratedProjection, GeneratedProjection.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GeneratedProjection.Props = keyof GeneratedProjection.Props,
  > = $Osdk.Instance<GeneratedProjection, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GeneratedProjection.Props = keyof GeneratedProjection.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GeneratedProjection extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GeneratedProjection';
  primaryKeyApiName: 'projectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GeneratedProjection.ObjectSet;
    props: GeneratedProjection.Props;
    linksType: GeneratedProjection.Links;
    strictProps: GeneratedProjection.StrictProps;
    requiredProps: 'projectionId';
    apiName: 'GeneratedProjection';
    description: 'A machine-generated artifact derived from the grammar EDN catalog — embedded CLJC, TextMate grammar JSON, or VS Code theme.';
    displayName: 'Generated Projection';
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
      dependencyFloor: $ObjectMetadata.Link<DependencyFloor, false>;
      editorExtensions: $ObjectMetadata.Link<EditorExtension, true>;
      grammarRule: $ObjectMetadata.Link<GrammarRule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'projectionId';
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
       *   display name: 'FloorId'
       */
      floorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratorTool'
       */
      generatorTool: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEditable'
       */
      isEditable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutputPath'
       */
      outputPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectionId'
       */
      projectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectionType'
       */
      projectionType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.GeneratedProjection';
    status: 'ACTIVE';
    titleProperty: 'projectionId';
    type: 'object';
    visibility: undefined;
  };
}

export const GeneratedProjection = {
  type: 'object',
  apiName: 'GeneratedProjection',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'projectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GeneratedProjection',
  },
} satisfies GeneratedProjection & { internalDoNotUseMetadata: { rid: string } } as GeneratedProjection;
