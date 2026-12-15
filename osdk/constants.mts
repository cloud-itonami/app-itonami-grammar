export const REPO_FULL_NAME = "cloud-itonami/app-itonami-grammar" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-grammar-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kotobagrammargate" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGrammar" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba Grammar Gate" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Kotoba safe-subset grammar gate — the admissible source surface, its tokenization, generated projections, and mutation-verification tooling." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kotoba-grammar-gate-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GrammarRule": "ruleId",
  "SourceToken": "tokenId",
  "GeneratedProjection": "projectionId",
  "MutationTest": "mutationId",
  "EditorExtension": "extensionId",
  "DependencyFloor": "floorId"
} as const;
export const ACTION_BINDINGS = {
  "promote-grammar-rule": {
    "objectType": "GrammarRule",
    "primaryKey": "ruleId"
  },
  "regenerate-projection": {
    "objectType": "GeneratedProjection",
    "primaryKey": "projectionId"
  },
  "verify-mutation": {
    "objectType": "MutationTest",
    "primaryKey": "mutationId"
  },
  "publish-extension": {
    "objectType": "EditorExtension",
    "primaryKey": "extensionId"
  },
  "pin-dependency-floor": {
    "objectType": "DependencyFloor",
    "primaryKey": "floorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
