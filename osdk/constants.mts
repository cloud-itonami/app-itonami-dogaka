export const REPO_FULL_NAME = "cloud-itonami/app-itonami-dogaka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-dogaka-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dogakavideoedge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDogaka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dogaka Video Edge Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the dogaka video edge appview — a standalone Cloudflare Worker artifact that proxies XRPC requests to the kami-cine rendering pipeline, managing shot atoms, USD scene graphs, and 8-stage" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dogaka-video-edge-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DogakaShot": "entityId",
  "EdgeProxyRoute": "entityId",
  "KamiCinePipelineStage": "entityId",
  "DogakaActor": "entityId",
  "DogakaMigrationRecord": "entityId",
  "DogakaArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-dogaka-shot": {
    "objectType": "DogakaShot",
    "primaryKey": "entityId"
  },
  "advance-pipeline-stage": {
    "objectType": "DogakaShot",
    "primaryKey": "entityId"
  },
  "provision-edge-route": {
    "objectType": "EdgeProxyRoute",
    "primaryKey": "entityId"
  },
  "certify-actor-charter": {
    "objectType": "DogakaActor",
    "primaryKey": "entityId"
  },
  "record-migration-extraction": {
    "objectType": "DogakaMigrationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
