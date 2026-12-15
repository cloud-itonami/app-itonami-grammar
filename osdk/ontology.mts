import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-grammar under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGrammarRule = defineObject({
  apiName: "GrammarRule",
  displayName: "Grammar Rule",
  pluralDisplayName: "Grammar Rules",
  description: "A single syntactic rule within the guest grammar EDN catalog that defines admissible source surface for the Kotoba safe-subset.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleName: str(),
    ruleCategory: str(),
    isAdmissible: bool(),
    lastModified: ts(),
    mutationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceToken = defineObject({
  apiName: "SourceToken",
  displayName: "Source Token",
  pluralDisplayName: "Source Tokens",
  description: "A token produced by the portable source tokenizer (kotoba.grammar.highlight) representing a lexical unit of Kotoba source.",
  primaryKeyPropertyApiName: "tokenId",
  titlePropertyApiName: "tokenId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tokenId: str(),
    tokenScope: str(),
    tokenText: str(),
    tokenStartOffset: int(),
    tokenEndOffset: int(),
    tokenLine: int(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeneratedProjection = defineObject({
  apiName: "GeneratedProjection",
  displayName: "Generated Projection",
  pluralDisplayName: "Generated Projections",
  description: "A machine-generated artifact derived from the grammar EDN catalog — embedded CLJC, TextMate grammar JSON, or VS Code theme.",
  primaryKeyPropertyApiName: "projectionId",
  titlePropertyApiName: "projectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    projectionId: str(),
    projectionType: str(),
    outputPath: str(),
    generatorTool: str(),
    isEditable: bool(),
    generatedAt: ts(),
    ruleId: str(),
    floorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMutationTest = defineObject({
  apiName: "MutationTest",
  displayName: "Mutation Test",
  pluralDisplayName: "Mutation Tests",
  description: "A mutation testing entry that verifies the grammar gate rejects inadmissible source by mutating a valid grammar and checking for test failures.",
  primaryKeyPropertyApiName: "mutationId",
  titlePropertyApiName: "mutationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    mutationId: str(),
    mutationDescription: str(),
    targetRuleId: str(),
    expectedOutcome: str(),
    isVerified: bool(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditorExtension = defineObject({
  apiName: "EditorExtension",
  displayName: "Editor Extension",
  pluralDisplayName: "Editor Extensions",
  description: "A VS Code extension artifact that surfaces the Kotoba grammar to editors via syntax highlighting, themes, and language configuration.",
  primaryKeyPropertyApiName: "extensionId",
  titlePropertyApiName: "extensionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    extensionId: str(),
    extensionName: str(),
    extensionVersion: str(),
    supportsDarkTheme: bool(),
    supportsLightTheme: bool(),
    lastPublished: ts(),
    projectionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyFloor = defineObject({
  apiName: "DependencyFloor",
  displayName: "Dependency Floor",
  pluralDisplayName: "Dependency Floors",
  description: "An explicit minimum version pin for a transitive dependency, ensuring deterministic resolution across sibling repositories.",
  primaryKeyPropertyApiName: "floorId",
  titlePropertyApiName: "floorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    floorId: str(),
    groupId: str(),
    artifactId: str(),
    pinnedSha: str(),
    isEnforced: bool(),
    pinnedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGrammarRuleHasToken = defineLink({
  apiName: "grammarRuleHasToken",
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
  manyForeignKeyProperty: "ruleId",
});

export const linkGrammarRuleDrivesProjection = defineLink({
  apiName: "grammarRuleDrivesProjection",
  one: {
    object: objGrammarRule,
    metadata: {
      apiName: "generatedProjections",
      displayName: "generatedProjections",
      pluralDisplayName: "generatedProjections",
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
  manyForeignKeyProperty: "ruleId",
});

export const linkMutationTestTargetsRule = defineLink({
  apiName: "mutationTestTargetsRule",
  one: {
    object: objMutationTest,
    metadata: {
      apiName: "mutationTests",
      displayName: "mutationTests",
      pluralDisplayName: "mutationTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrammarRule,
    metadata: {
      apiName: "grammarRule",
      displayName: "grammarRule",
      pluralDisplayName: "grammarRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "mutationId",
});

export const linkGeneratedProjectionFeedsExtension = defineLink({
  apiName: "generatedProjectionFeedsExtension",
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
      apiName: "generatedProjection",
      displayName: "generatedProjection",
      pluralDisplayName: "generatedProjection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "projectionId",
});

export const linkDependencyFloorConstrainsProjection = defineLink({
  apiName: "dependencyFloorConstrainsProjection",
  one: {
    object: objDependencyFloor,
    metadata: {
      apiName: "constrainedProjections",
      displayName: "constrainedProjections",
      pluralDisplayName: "constrainedProjections",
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
  manyForeignKeyProperty: "floorId",
});

export const actionPromoteGrammarRule = defineCreateObjectAction({
  objectType: objGrammarRule,
  apiName: "promote-grammar-rule",
  displayName: "Promote Grammar Rule",
  description: "Marks a grammar rule as admissible within the safe-subset, enabling it to be included in the guest grammar gate.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleName: reqStr(),
    ruleCategory: reqStr(),
    isAdmissible: reqBool(),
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
  description: "Triggers re-generation of a machine projection from the current grammar EDN catalog, updating the embedded CLJC, TextMate JSON, or VS Code theme.",
  status: "active",
  parameterConfiguration: {
    projectionId: reqStr(),
    projectionType: reqStr(),
    outputPath: reqStr(),
    generatorTool: reqStr(),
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
  description: "Runs the mutation test suite against the grammar gate to confirm that the mutation is correctly rejected or accepted.",
  status: "active",
  parameterConfiguration: {
    mutationId: reqStr(),
    mutationDescription: reqStr(),
    targetRuleId: reqStr(),
    expectedOutcome: reqStr(),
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
  description: "Publishes the VS Code extension with the latest generated syntax and theme artifacts.",
  status: "active",
  parameterConfiguration: {
    extensionId: reqStr(),
    extensionName: reqStr(),
    extensionVersion: reqStr(),
    supportsDarkTheme: reqBool(),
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
  description: "Establishes or updates an explicit minimum version pin for a transitive dependency to prevent silent version drift.",
  status: "active",
  parameterConfiguration: {
    floorId: reqStr(),
    groupId: reqStr(),
    artifactId: reqStr(),
    pinnedSha: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
