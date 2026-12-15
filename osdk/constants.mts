export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2113" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-211-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chemlabadvisor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2113" as const;
export const ONTOLOGY_DISPLAY_NAME = "Chemistry Lab Advisor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 2113 (Chemists): an autonomous advisor proposes lab operations under a governor-gated actor, ensuring lab safety, sample verification, and human-in-the-loop escalation fo" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chem-lab-advisor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LabAdvisor": "advisorId",
  "LabProposal": "proposalId",
  "ChemistryGovernor": "governorId",
  "SampleRecord": "sampleId",
  "ResearchReport": "reportId",
  "EquipmentRequest": "requestId"
} as const;
export const ACTION_BINDINGS = {
  "submit-lab-proposal": {
    "objectType": "LabProposal",
    "primaryKey": "proposalId"
  },
  "approve-proposal": {
    "objectType": "LabProposal",
    "primaryKey": "proposalId"
  },
  "escalate-hazardous-finding": {
    "objectType": "LabProposal",
    "primaryKey": "proposalId"
  },
  "verify-sample": {
    "objectType": "SampleRecord",
    "primaryKey": "sampleId"
  },
  "draft-research-report": {
    "objectType": "ResearchReport",
    "primaryKey": "reportId"
  },
  "reject-equipment-request": {
    "objectType": "EquipmentRequest",
    "primaryKey": "requestId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
