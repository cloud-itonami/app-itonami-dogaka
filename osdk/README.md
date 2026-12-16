<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-dogaka — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-dogaka-v1`
- **Display Name**: Dogaka Video Edge Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `dogakaVideoEdgeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `dogakaVideoEdgeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DogakaActor` (PK: `entityId`) — A DID-identified actor (e.g. did:web:dogaka.etzhayyim.com) that publishes or subscribes to dogaka repositories.
- `DogakaShot` (PK: `entityId`) — A 3D or live-action shot atom — the fundamental unit of dogaka video content, backed by a USD scene graph.
- `DogakaArtifact` (PK: `entityId`) — A versioned artifact produced by the dogaka pipeline — encompasses shots, composites, and derived media.
- `EdgeProxyRoute` (PK: `entityId`) — A Cloudflare Worker route definition that proxies XRPC requests from the edge to the dispatcher.
- `KamiCinePipelineStage` (PK: `entityId`) — One of the 8 stages in the kami-cine rendering pipeline executed on K8s LangServer pods.
- `DogakaMigrationRecord` (PK: `entityId`) — A record of the standalone artifact extraction from etzhayyim/root into this repository.
