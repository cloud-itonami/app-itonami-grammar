export const REPO_FULL_NAME = "cloud-itonami/app-itonami-grammar" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-grammar-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kotobagrammargate" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGrammar" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba Grammar Gate Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Kotoba safe-subset grammar gate, tracking grammar rules, source tokens, generated projections, editor extensions, dependency floors, and mutation tests that collectively enfo" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kotobaGrammarGateToRepositoryAnchor",
    "fromObject": "GrammarRule",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kotobaGrammarGateToCanonicalParent",
    "fromObject": "GrammarRule",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
export const SDK_PACKAGE_NAME = "@itonami/kotoba-grammar-gate-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GrammarRule": "entityId",
  "SourceToken": "entityId",
  "GeneratedProjection": "entityId",
  "EditorExtension": "entityId",
  "DependencyFloor": "entityId",
  "MutationTest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promote-grammar-rule": {
    "objectType": "GrammarRule",
    "primaryKey": "entityId"
  },
  "regenerate-projection": {
    "objectType": "GeneratedProjection",
    "primaryKey": "entityId"
  },
  "publish-extension": {
    "objectType": "EditorExtension",
    "primaryKey": "entityId"
  },
  "pin-dependency-floor": {
    "objectType": "DependencyFloor",
    "primaryKey": "entityId"
  },
  "verify-mutation": {
    "objectType": "MutationTest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
