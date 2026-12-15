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
  description: "Common governed interface for cloud-itonami/app-itonami-dogaka under ADR-2608130100 and ADR-0093.",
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

export const objDogakaShot = defineObject({
  apiName: "DogakaShot",
  displayName: "Dogaka Shot",
  pluralDisplayName: "Dogaka Shots",
  description: "A 3D or live-action shot atom — the fundamental record unit of the dogaka video domain, backed by a USD scene graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shotLabel: str(),
    usdSceneGraphUri: str(),
    pipelineStage: int(),
    isRenderable: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgeProxyRoute = defineObject({
  apiName: "EdgeProxyRoute",
  displayName: "Edge Proxy Route",
  pluralDisplayName: "Edge Proxy Routes",
  description: "A route definition within the Cloudflare Worker edge proxy that maps XRPC endpoints to dispatcher service bindings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routePath: str(),
    serviceBindingName: str(),
    isActive: bool(),
    proxyTimeoutMs: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKamiCinePipelineStage = defineObject({
  apiName: "KamiCinePipelineStage",
  displayName: "Kami-Cine Pipeline Stage",
  pluralDisplayName: "Kami-Cine Pipeline Stages",
  description: "One of the 8 rendering stages in the kami-cine pipeline executed on K8s LangServer pods.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stageIndex: int(),
    stageLabel: str(),
    podResourceLimit: dbl(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDogakaActor = defineObject({
  apiName: "DogakaActor",
  displayName: "Dogaka Actor",
  pluralDisplayName: "Dogaka Actors",
  description: "The DID-identified actor record (did:web:dogaka.etzhayyim.com) with capabilities and subscribeRepos subscriptions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    capabilitySet: str(),
    subscribeReposCount: int(),
    isCharterCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDogakaMigrationRecord = defineObject({
  apiName: "DogakaMigrationRecord",
  displayName: "Dogaka Migration Record",
  pluralDisplayName: "Dogaka Migration Records",
  description: "A record tracking the extraction of dogaka from etzhayyim/root, including source revision and file manifest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepo: str(),
    sourcePath: str(),
    sourceRevision: str(),
    fileCount: int(),
    totalBytes: int(),
    extractedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDogakaArtifact = defineObject({
  apiName: "DogakaArtifact",
  displayName: "Dogaka Standalone Artifact",
  pluralDisplayName: "Dogaka Standalone Artifacts",
  description: "The top-level standalone app artifact classification — a Cloudflare Worker edge proxy extracted from etzhayyim/root.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactKind: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    workerLineCount: int(),
    licenseIdentifier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkShotBelongsToPipeline = defineLink({
  apiName: "shotBelongsToPipeline",
  one: {
    object: objDogakaShot,
    metadata: {
      apiName: "pipelineStages",
      displayName: "pipelineStages",
      pluralDisplayName: "pipelineStages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiCinePipelineStage,
    metadata: {
      apiName: "shotsAtStage",
      displayName: "shotsAtStage",
      pluralDisplayName: "shotsAtStage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactContainsRoute = defineLink({
  apiName: "artifactContainsRoute",
  one: {
    object: objDogakaArtifact,
    metadata: {
      apiName: "proxyRoutes",
      displayName: "proxyRoutes",
      pluralDisplayName: "proxyRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeProxyRoute,
    metadata: {
      apiName: "containingArtifact",
      displayName: "containingArtifact",
      pluralDisplayName: "containingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorPublishesShot = defineLink({
  apiName: "actorPublishesShot",
  one: {
    object: objDogakaActor,
    metadata: {
      apiName: "publishedShots",
      displayName: "publishedShots",
      pluralDisplayName: "publishedShots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDogakaShot,
    metadata: {
      apiName: "publishingActor",
      displayName: "publishingActor",
      pluralDisplayName: "publishingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactDerivedFromMigration = defineLink({
  apiName: "artifactDerivedFromMigration",
  one: {
    object: objDogakaArtifact,
    metadata: {
      apiName: "migrationRecords",
      displayName: "migrationRecords",
      pluralDisplayName: "migrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDogakaMigrationRecord,
    metadata: {
      apiName: "derivedArtifact",
      displayName: "derivedArtifact",
      pluralDisplayName: "derivedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterDogakaShot = defineCreateObjectAction({
  objectType: objDogakaShot,
  apiName: "register-dogaka-shot",
  displayName: "Register Dogaka Shot",
  description: "Register a new shot atom with its USD scene graph reference and initialize pipeline stage tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shotLabel: reqStr(),
    usdSceneGraphUri: reqStr(),
    pipelineStage: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvancePipelineStage = defineCreateObjectAction({
  objectType: objDogakaShot,
  apiName: "advance-pipeline-stage",
  displayName: "Advance Pipeline Stage",
  description: "Advance the shot's pipeline stage index forward, validating that the current stage is non-blocking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shotLabel: reqStr(),
    usdSceneGraphUri: reqStr(),
    pipelineStage: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionEdgeRoute = defineCreateObjectAction({
  objectType: objEdgeProxyRoute,
  apiName: "provision-edge-route",
  displayName: "Provision Edge Route",
  description: "Create or update an XRPC proxy route definition with service binding target and timeout configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routePath: reqStr(),
    serviceBindingName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyActorCharter = defineCreateObjectAction({
  objectType: objDogakaActor,
  apiName: "certify-actor-charter",
  displayName: "Certify Actor Charter Compliance",
  description: "Validate and mark an actor record as charter-compliant against the etzhayyim Charter requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    capabilitySet: reqStr(),
    subscribeReposCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMigrationExtraction = defineCreateObjectAction({
  objectType: objDogakaMigrationRecord,
  apiName: "record-migration-extraction",
  displayName: "Record Migration Extraction",
  description: "Log a migration extraction event capturing source repo, revision, file count, and byte totals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepo: reqStr(),
    sourcePath: reqStr(),
    sourceRevision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
