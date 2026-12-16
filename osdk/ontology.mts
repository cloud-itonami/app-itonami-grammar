import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGrammarRule = defineObject({
  apiName: "GrammarRule",
  displayName: "Grammar Rule",
  pluralDisplayName: "Grammar Rules",
  description: "A single production rule within the Kotoba guest grammar gate, defining the admissible source surface for a syntactic construct.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleBody: str(),
    tier: str(),
    isAdmissible: bool(),
    lastMutatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceToken = defineObject({
  apiName: "SourceToken",
  displayName: "Source Token",
  pluralDisplayName: "Source Tokens",
  description: "A lexical token produced by the portable source tokenizer, representing a single syntactic unit in Kotoba source.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tokenText: str(),
    scopeName: str(),
    lineNumber: int(),
    columnOffset: int(),
    isKeyword: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeneratedProjection = defineObject({
  apiName: "GeneratedProjection",
  displayName: "Generated Projection",
  pluralDisplayName: "Generated Projections",
  description: "A machine-generated artifact derived from the grammar gate, such as embedded CLJC, TextMate grammar JSON, or VS Code theme files.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectionKind: str(),
    outputPath: str(),
    isEditable: bool(),
    generatedAt: ts(),
    sourceDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditorExtension = defineObject({
  apiName: "EditorExtension",
  displayName: "Editor Extension",
  pluralDisplayName: "Editor Extensions",
  description: "A VS Code extension artifact that consumes generated projections to provide syntax highlighting and language support.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    extensionId: str(),
    version: str(),
    isActive: bool(),
    publishedAt: ts(),
    supportedLanguages: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyFloor = defineObject({
  apiName: "DependencyFloor",
  displayName: "Dependency Floor",
  pluralDisplayName: "Dependency Floors",
  description: "An explicit minimum version pin for a transitive dependency, ensuring deterministic resolution across JVM and nbb runtimes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    groupId: str(),
    pinnedSha: str(),
    isEnforced: bool(),
    declaredAt: ts(),
    rationale: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMutationTest = defineObject({
  apiName: "MutationTest",
  displayName: "Mutation Test",
  pluralDisplayName: "Mutation Tests",
  description: "A test case that mutates a grammar rule and verifies that the mutation is either caught or correctly propagated, ensuring grammar integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mutationKind: str(),
    isDetected: bool(),
    verificationDigest: str(),
    ranAt: ts(),
    passCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGrammarRuleSourceTokens = defineLink({
  apiName: "grammarRuleSourceTokens",
  one: {
    object: objGrammarRule,
    metadata: {
      apiName: "sourceTokens",
      displayName: "sourceTokens",
      pluralDisplayName: "sourceTokens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceToken,
    metadata: {
      apiName: "grammarRule",
      displayName: "grammarRule",
      pluralDisplayName: "grammarRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGrammarRuleProjections = defineLink({
  apiName: "grammarRuleProjections",
  one: {
    object: objGrammarRule,
    metadata: {
      apiName: "projections",
      displayName: "projections",
      pluralDisplayName: "projections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeneratedProjection,
    metadata: {
      apiName: "grammarRule",
      displayName: "grammarRule",
      pluralDisplayName: "grammarRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectionEditorExtensions = defineLink({
  apiName: "projectionEditorExtensions",
  one: {
    object: objGeneratedProjection,
    metadata: {
      apiName: "editorExtensions",
      displayName: "editorExtensions",
      pluralDisplayName: "editorExtensions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEditorExtension,
    metadata: {
      apiName: "projection",
      displayName: "projection",
      pluralDisplayName: "projection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGrammarRuleMutationTests = defineLink({
  apiName: "grammarRuleMutationTests",
  one: {
    object: objGrammarRule,
    metadata: {
      apiName: "mutationTests",
      displayName: "mutationTests",
      pluralDisplayName: "mutationTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMutationTest,
    metadata: {
      apiName: "grammarRule",
      displayName: "grammarRule",
      pluralDisplayName: "grammarRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDependencyFloorProjections = defineLink({
  apiName: "dependencyFloorProjections",
  one: {
    object: objDependencyFloor,
    metadata: {
      apiName: "projections",
      displayName: "projections",
      pluralDisplayName: "projections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeneratedProjection,
    metadata: {
      apiName: "dependencyFloor",
      displayName: "dependencyFloor",
      pluralDisplayName: "dependencyFloor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotobaGrammarGateToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotobaGrammarGateGovernedRecords",
      displayName: "kotobaGrammarGateGovernedRecords",
      pluralDisplayName: "kotobaGrammarGateGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrammarRule,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kotobaGrammarGateToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotobaGrammarGateDomainItems",
      displayName: "kotobaGrammarGateDomainItems",
      pluralDisplayName: "kotobaGrammarGateDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrammarRule,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPromoteGrammarRule = defineCreateObjectAction({
  objectType: objGrammarRule,
  apiName: "promote-grammar-rule",
  displayName: "Promote Grammar Rule",
  description: "Promotes a grammar rule from draft status to the admissible safe-subset surface, requiring all linked mutation tests to pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    ruleBody: reqStr(),
    tier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegenerateProjection = defineCreateObjectAction({
  objectType: objGeneratedProjection,
  apiName: "regenerate-projection",
  displayName: "Regenerate Projection",
  description: "Triggers regeneration of a generated projection from the current grammar gate state, updating the source digest and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectionKind: reqStr(),
    outputPath: reqStr(),
    isEditable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishExtension = defineCreateObjectAction({
  objectType: objEditorExtension,
  apiName: "publish-extension",
  displayName: "Publish Editor Extension",
  description: "Publishes the editor extension to the registry, requiring all linked generated projections to be current.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    extensionId: reqStr(),
    version: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinDependencyFloor = defineCreateObjectAction({
  objectType: objDependencyFloor,
  apiName: "pin-dependency-floor",
  displayName: "Pin Dependency Floor",
  description: "Declares or updates an explicit dependency floor pin, enforcing deterministic resolution across runtimes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    groupId: reqStr(),
    pinnedSha: reqStr(),
    isEnforced: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyMutation = defineCreateObjectAction({
  objectType: objMutationTest,
  apiName: "verify-mutation",
  displayName: "Verify Mutation",
  description: "Executes a mutation test against the grammar gate and records whether the mutation was detected or propagated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mutationKind: reqStr(),
    isDetected: reqBool(),
    verificationDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
