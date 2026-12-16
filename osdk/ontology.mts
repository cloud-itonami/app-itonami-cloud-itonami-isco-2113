import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objLabAdvisor = defineObject({
  apiName: "LabAdvisor",
  displayName: "Lab Advisor",
  pluralDisplayName: "Lab Advisors",
  description: "An autonomous advisor entity that proposes lab operations such as sample analysis, report drafting, and equipment time requests under governor gating.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    advisorName: str(),
    specialization: str(),
    autonomyLevel: str(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLabProposal = defineObject({
  apiName: "LabProposal",
  displayName: "Lab Proposal",
  pluralDisplayName: "Lab Proposals",
  description: "A proposed lab operation submitted by the advisor, including sample analysis, report drafting, hazardous result flagging, or equipment time requests.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposalType: str(),
    title: str(),
    detailText: str(),
    riskLevel: str(),
    submittedAt: ts(),
    advisorId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChemistryGovernor = defineObject({
  apiName: "ChemistryGovernor",
  displayName: "Chemistry Governor",
  pluralDisplayName: "Chemistry Governors",
  description: "An independent governance entity that enforces lab safety and research integrity by approving, rejecting, or escalating proposals. Never dispatches hardware itself.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    enforcementScope: str(),
    escalationThreshold: int(),
    lastReviewAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSampleRecord = defineObject({
  apiName: "SampleRecord",
  displayName: "Sample Record",
  pluralDisplayName: "Sample Records",
  description: "A laboratory sample tracked through analysis pipelines, with verification status and associated analytical results.",
  primaryKeyPropertyApiName: "sampleId",
  titlePropertyApiName: "sampleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sampleId: str(),
    sampleLabel: str(),
    sourceDescription: str(),
    verificationStatus: str(),
    hazardousFlag: bool(),
    collectedAt: ts(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResearchReport = defineObject({
  apiName: "ResearchReport",
  displayName: "Research Report",
  pluralDisplayName: "Research Reports",
  description: "A drafted research report produced by the advisor, subject to governor review for scientific integrity and novel-claim escalation.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportTitle: str(),
    abstractText: str(),
    containsNovelClaim: bool(),
    draftedAt: ts(),
    reviewStatus: str(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentRequest = defineObject({
  apiName: "EquipmentRequest",
  displayName: "Equipment Request",
  pluralDisplayName: "Equipment Requests",
  description: "A request for laboratory equipment time, proposed by the advisor and gated by the governor for scheduling and safety compliance.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    equipmentName: str(),
    requestedDurationMinutes: int(),
    safetyClearanceRequired: bool(),
    requestedAt: ts(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAdvisorProposesProposal = defineLink({
  apiName: "advisorProposesProposal",
  one: {
    object: objLabAdvisor,
    metadata: {
      apiName: "proposedProposals",
      displayName: "proposedProposals",
      pluralDisplayName: "proposedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLabProposal,
    metadata: {
      apiName: "proposingAdvisor",
      displayName: "proposingAdvisor",
      pluralDisplayName: "proposingAdvisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "advisorId",
});

export const linkGovernorReviewsProposal = defineLink({
  apiName: "governorReviewsProposal",
  one: {
    object: objChemistryGovernor,
    metadata: {
      apiName: "reviewedProposals",
      displayName: "reviewedProposals",
      pluralDisplayName: "reviewedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLabProposal,
    metadata: {
      apiName: "reviewingGovernor",
      displayName: "reviewingGovernor",
      pluralDisplayName: "reviewingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkProposalConcernsSample = defineLink({
  apiName: "proposalConcernsSample",
  one: {
    object: objLabProposal,
    metadata: {
      apiName: "concernedSamples",
      displayName: "concernedSamples",
      pluralDisplayName: "concernedSamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSampleRecord,
    metadata: {
      apiName: "concerningProposal",
      displayName: "concerningProposal",
      pluralDisplayName: "concerningProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkProposalYieldsReport = defineLink({
  apiName: "proposalYieldsReport",
  one: {
    object: objLabProposal,
    metadata: {
      apiName: "yieldedReports",
      displayName: "yieldedReports",
      pluralDisplayName: "yieldedReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchReport,
    metadata: {
      apiName: "yieldingProposal",
      displayName: "yieldingProposal",
      pluralDisplayName: "yieldingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkProposalRequestsEquipment = defineLink({
  apiName: "proposalRequestsEquipment",
  one: {
    object: objLabProposal,
    metadata: {
      apiName: "equipmentRequests",
      displayName: "equipmentRequests",
      pluralDisplayName: "equipmentRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentRequest,
    metadata: {
      apiName: "requestingProposal",
      displayName: "requestingProposal",
      pluralDisplayName: "requestingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const actionSubmitLabProposal = defineCreateObjectAction({
  objectType: objLabProposal,
  apiName: "submit-lab-proposal",
  displayName: "Submit Lab Proposal",
  description: "Allows the LabAdvisor to submit a new lab operation proposal for governor review.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposalType: reqStr(),
    title: reqStr(),
    detailText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveProposal = defineCreateObjectAction({
  objectType: objLabProposal,
  apiName: "approve-proposal",
  displayName: "Approve Proposal",
  description: "Allows the ChemistryGovernor to approve a submitted proposal, advancing it to execution.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposalType: reqStr(),
    title: reqStr(),
    detailText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateHazardousFinding = defineCreateObjectAction({
  objectType: objLabProposal,
  apiName: "escalate-hazardous-finding",
  displayName: "Escalate Hazardous Finding",
  description: "Flags a proposal as safety-critical and triggers mandatory human-in-the-loop escalation.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposalType: reqStr(),
    title: reqStr(),
    detailText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySample = defineCreateObjectAction({
  objectType: objSampleRecord,
  apiName: "verify-sample",
  displayName: "Verify Sample",
  description: "Marks a sample record as verified after analytical confirmation.",
  status: "active",
  parameterConfiguration: {
    sampleId: reqStr(),
    sampleLabel: reqStr(),
    sourceDescription: reqStr(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftResearchReport = defineCreateObjectAction({
  objectType: objResearchReport,
  apiName: "draft-research-report",
  displayName: "Draft Research Report",
  description: "Creates a new research report draft from an approved proposal.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportTitle: reqStr(),
    abstractText: reqStr(),
    containsNovelClaim: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectEquipmentRequest = defineCreateObjectAction({
  objectType: objEquipmentRequest,
  apiName: "reject-equipment-request",
  displayName: "Reject Equipment Request",
  description: "Allows the ChemistryGovernor to deny an equipment time request based on scheduling or safety constraints.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    equipmentName: reqStr(),
    requestedDurationMinutes: reqInt(),
    safetyClearanceRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
