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

export const objDogakaActor = defineObject({
  apiName: "DogakaActor",
  displayName: "Dogaka Actor",
  pluralDisplayName: "Dogaka Actors",
  description: "A DID-identified actor (e.g. did:web:dogaka.etzhayyim.com) that publishes or subscribes to dogaka repositories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    displayName: str(),
    capabilities: str(),
    subscribeRepos: str(),
    charterCertified: bool(),
    registeredAt: ts(),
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

export const objDogakaShot = defineObject({
  apiName: "DogakaShot",
  displayName: "Dogaka Shot",
  pluralDisplayName: "Dogaka Shots",
  description: "A 3D or live-action shot atom — the fundamental unit of dogaka video content, backed by a USD scene graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shotUri: str(),
    usdScenePath: str(),
    durationSeconds: dbl(),
    resolutionWidth: int(),
    resolutionHeight: int(),
    renderedAt: ts(),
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

export const objDogakaArtifact = defineObject({
  apiName: "DogakaArtifact",
  displayName: "Dogaka Artifact",
  pluralDisplayName: "Dogaka Artifacts",
  description: "A versioned artifact produced by the dogaka pipeline — encompasses shots, composites, and derived media.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    contentDigest: str(),
    producedAt: ts(),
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

export const objEdgeProxyRoute = defineObject({
  apiName: "EdgeProxyRoute",
  displayName: "Edge Proxy Route",
  pluralDisplayName: "Edge Proxy Routes",
  description: "A Cloudflare Worker route definition that proxies XRPC requests from the edge to the dispatcher.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routePattern: str(),
    workerId: str(),
    serviceBindingName: str(),
    provisionedAt: ts(),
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

export const objKamiCinePipelineStage = defineObject({
  apiName: "KamiCinePipelineStage",
  displayName: "Kami-Cine Pipeline Stage",
  pluralDisplayName: "Kami-Cine Pipeline Stages",
  description: "One of the 8 stages in the kami-cine rendering pipeline executed on K8s LangServer pods.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stageIndex: int(),
    stageName: str(),
    podNamespace: str(),
    isCompleted: bool(),
    completedAt: ts(),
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

export const objDogakaMigrationRecord = defineObject({
  apiName: "DogakaMigrationRecord",
  displayName: "Dogaka Migration Record",
  pluralDisplayName: "Dogaka Migration Records",
  description: "A record of the standalone artifact extraction from etzhayyim/root into this repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepo: str(),
    sourcePath: str(),
    extractionDigest: str(),
    extractedAt: ts(),
    isVerified: bool(),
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

export const linkDogakaActorProducesShot = defineLink({
  apiName: "dogakaActorProducesShot",
  one: {
    object: objDogakaActor,
    metadata: {
      apiName: "producedShots",
      displayName: "producedShots",
      pluralDisplayName: "producedShots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDogakaShot,
    metadata: {
      apiName: "producingActor",
      displayName: "producingActor",
      pluralDisplayName: "producingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDogakaShotComposesArtifact = defineLink({
  apiName: "dogakaShotComposesArtifact",
  one: {
    object: objDogakaShot,
    metadata: {
      apiName: "composedArtifacts",
      displayName: "composedArtifacts",
      pluralDisplayName: "composedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDogakaArtifact,
    metadata: {
      apiName: "composingShot",
      displayName: "composingShot",
      pluralDisplayName: "composingShot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeProxyRouteServesActor = defineLink({
  apiName: "edgeProxyRouteServesActor",
  one: {
    object: objEdgeProxyRoute,
    metadata: {
      apiName: "servedActors",
      displayName: "servedActors",
      pluralDisplayName: "servedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDogakaActor,
    metadata: {
      apiName: "servingRoute",
      displayName: "servingRoute",
      pluralDisplayName: "servingRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKamiCineStageProcessesArtifact = defineLink({
  apiName: "kamiCineStageProcessesArtifact",
  one: {
    object: objKamiCinePipelineStage,
    metadata: {
      apiName: "processedArtifacts",
      displayName: "processedArtifacts",
      pluralDisplayName: "processedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDogakaArtifact,
    metadata: {
      apiName: "processingStage",
      displayName: "processingStage",
      pluralDisplayName: "processingStage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDogakaMigrationRecordYieldsArtifact = defineLink({
  apiName: "dogakaMigrationRecordYieldsArtifact",
  one: {
    object: objDogakaMigrationRecord,
    metadata: {
      apiName: "yieldedArtifacts",
      displayName: "yieldedArtifacts",
      pluralDisplayName: "yieldedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDogakaArtifact,
    metadata: {
      apiName: "yieldingMigrationRecord",
      displayName: "yieldingMigrationRecord",
      pluralDisplayName: "yieldingMigrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "dogakaVideoEdgeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "dogakaVideoEdgeGovernedRecords",
      displayName: "dogakaVideoEdgeGovernedRecords",
      pluralDisplayName: "dogakaVideoEdgeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDogakaActor,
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
  apiName: "dogakaVideoEdgeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "dogakaVideoEdgeDomainItems",
      displayName: "dogakaVideoEdgeDomainItems",
      pluralDisplayName: "dogakaVideoEdgeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDogakaActor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterDogakaShot = defineCreateObjectAction({
  objectType: objDogakaShot,
  apiName: "register-dogaka-shot",
  displayName: "Register Dogaka Shot",
  description: "Register a new 3D or live-action shot atom with its USD scene graph reference and resolution metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shotUri: reqStr(),
    usdScenePath: reqStr(),
    durationSeconds: reqDbl(),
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
  displayName: "Certify Actor Charter",
  description: "Mark a DID actor's charter as certified, enabling XRPC capability delegation and repository subscriptions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    displayName: reqStr(),
    capabilities: reqStr(),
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
  description: "Create or update a Cloudflare Worker edge proxy route with service binding and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routePattern: reqStr(),
    workerId: reqStr(),
    serviceBindingName: reqStr(),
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
  description: "Log the extraction of a standalone artifact from a source repository with content digest verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepo: reqStr(),
    sourcePath: reqStr(),
    extractionDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvancePipelineStage = defineCreateObjectAction({
  objectType: objKamiCinePipelineStage,
  apiName: "advance-pipeline-stage",
  displayName: "Advance Pipeline Stage",
  description: "Mark a kami-cine pipeline stage as completed and advance to the next stage in the 8-stage sequence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stageIndex: reqInt(),
    stageName: reqStr(),
    podNamespace: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
