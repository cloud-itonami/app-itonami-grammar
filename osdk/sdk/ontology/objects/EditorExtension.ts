import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GeneratedProjection } from './GeneratedProjection.js';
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

export namespace EditorExtension {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'extensionId'
    | 'extensionName'
    | 'extensionVersion'
    | 'governanceStatus'
    | 'lastPublished'
    | 'projectionId'
    | 'supportsDarkTheme'
    | 'supportsLightTheme'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly generatedProjection: $SingleLinkAccessor<GeneratedProjection>;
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
     *   display name: 'ExtensionId'
     */
    readonly extensionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExtensionName'
     */
    readonly extensionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExtensionVersion'
     */
    readonly extensionVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastPublished'
     */
    readonly lastPublished: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectionId'
     */
    readonly projectionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupportsDarkTheme'
     */
    readonly supportsDarkTheme: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupportsLightTheme'
     */
    readonly supportsLightTheme: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EditorExtension, EditorExtension.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EditorExtension.Props = keyof EditorExtension.Props,
  > = $Osdk.Instance<EditorExtension, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EditorExtension.Props = keyof EditorExtension.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EditorExtension extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EditorExtension';
  primaryKeyApiName: 'extensionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EditorExtension.ObjectSet;
    props: EditorExtension.Props;
    linksType: EditorExtension.Links;
    strictProps: EditorExtension.StrictProps;
    requiredProps: 'extensionId';
    apiName: 'EditorExtension';
    description: 'A VS Code extension artifact that surfaces the Kotoba grammar to editors via syntax highlighting, themes, and language configuration.';
    displayName: 'Editor Extension';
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
      generatedProjection: $ObjectMetadata.Link<GeneratedProjection, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'extensionId';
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
       *   display name: 'ExtensionId'
       */
      extensionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExtensionName'
       */
      extensionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExtensionVersion'
       */
      extensionVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastPublished'
       */
      lastPublished: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectionId'
       */
      projectionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupportsDarkTheme'
       */
      supportsDarkTheme: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupportsLightTheme'
       */
      supportsLightTheme: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.EditorExtension';
    status: 'ACTIVE';
    titleProperty: 'extensionId';
    type: 'object';
    visibility: undefined;
  };
}

export const EditorExtension = {
  type: 'object',
  apiName: 'EditorExtension',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'extensionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EditorExtension',
  },
} satisfies EditorExtension & { internalDoNotUseMetadata: { rid: string } } as EditorExtension;
