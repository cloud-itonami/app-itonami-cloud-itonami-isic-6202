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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6202 under ADR-2608130100 and ADR-0093.",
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

export const objSupportCase = defineObject({
  apiName: "SupportCase",
  displayName: "Support Case",
  pluralDisplayName: "Support Cases",
  description: "A customer support case that moves through a governed lifecycle and is checked against the account's paying subscription tier before any state transition commits.",
  primaryKeyPropertyApiName: "caseId",
  titlePropertyApiName: "caseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    caseId: str(),
    title: str(),
    status: str(),
    priority: str(),
    slaDeadline: ts(),
    isOpen: bool(),
    governorId: str(),
    entryId: str(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceAccount = defineObject({
  apiName: "ServiceAccount",
  displayName: "Service Account",
  pluralDisplayName: "Service Accounts",
  description: "A CRM-managed customer account that holds subscription tier information used for SLA entitlement gating.",
  primaryKeyPropertyApiName: "accountId",
  titlePropertyApiName: "accountId",
  implementsInterfaces: interfaceMapping,
  properties: {
    accountId: str(),
    accountName: str(),
    subscriptionTier: str(),
    slaResponseHours: int(),
    isActive: bool(),
    contractStart: ts(),
    contractEnd: ts(),
    caseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceGovernor = defineObject({
  apiName: "ServiceGovernor",
  displayName: "Service Governor",
  pluralDisplayName: "Service Governors",
  description: "The independent governance actor that enforces SLA-tier gates, case-status sequence gates, double-close gates, and source-provenance gates before any case transition commits.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    policyVersion: str(),
    enforcementEnabled: bool(),
    lastPolicySync: ts(),
    totalGatesEvaluated: int(),
    totalGatesRejected: int(),
    contractId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record in the audit ledger capturing every governed state transition, gate evaluation, and policy decision.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    targetEntityId: str(),
    gateResult: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorSession = defineObject({
  apiName: "AdvisorSession",
  displayName: "Advisor Session",
  pluralDisplayName: "Advisor Sessions",
  description: "A sealed LLM advisor session that provides recommendations wrapped by the ServiceGovernor, ensuring no un-governed advice reaches the operator.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    modelId: str(),
    isSealed: bool(),
    governorApproval: bool(),
    startedAt: ts(),
    completedAt: ts(),
    tokenCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyContract = defineObject({
  apiName: "PolicyContract",
  displayName: "Policy Contract",
  pluralDisplayName: "Policy Contracts",
  description: "A versioned, machine-readable policy contract defining the gates, invariants, and constraints that the ServiceGovernor enforces.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    contractVersion: str(),
    gateDefinitions: str(),
    isActive: bool(),
    publishedAt: ts(),
    supersededBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseBelongsToAccount = defineLink({
  apiName: "caseBelongsToAccount",
  one: {
    object: objSupportCase,
    metadata: {
      apiName: "openCases",
      displayName: "openCases",
      pluralDisplayName: "openCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceAccount,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const linkGovernorOverseesCase = defineLink({
  apiName: "governorOverseesCase",
  one: {
    object: objServiceGovernor,
    metadata: {
      apiName: "governedCases",
      displayName: "governedCases",
      pluralDisplayName: "governedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupportCase,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkLedgerRecordsAction = defineLink({
  apiName: "ledgerRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupportCase,
    metadata: {
      apiName: "recordedCase",
      displayName: "recordedCase",
      pluralDisplayName: "recordedCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkAdvisorSessionAdvisesCase = defineLink({
  apiName: "advisorSessionAdvisesCase",
  one: {
    object: objAdvisorSession,
    metadata: {
      apiName: "advisedCases",
      displayName: "advisedCases",
      pluralDisplayName: "advisedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupportCase,
    metadata: {
      apiName: "advisingSession",
      displayName: "advisingSession",
      pluralDisplayName: "advisingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkContractGovernsGovernor = defineLink({
  apiName: "contractGovernsGovernor",
  one: {
    object: objPolicyContract,
    metadata: {
      apiName: "activeContracts",
      displayName: "activeContracts",
      pluralDisplayName: "activeContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceGovernor,
    metadata: {
      apiName: "governedGovernor",
      displayName: "governedGovernor",
      pluralDisplayName: "governedGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contractId",
});

export const actionOpenSupportCase = defineCreateObjectAction({
  objectType: objSupportCase,
  apiName: "open-support-case",
  displayName: "Open Support Case",
  description: "Creates a new support case, validates the linked account's subscription tier, and sets the initial SLA deadline accordingly.",
  status: "active",
  parameterConfiguration: {
    caseId: reqStr(),
    title: reqStr(),
    status: reqStr(),
    priority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionCaseStatus = defineCreateObjectAction({
  objectType: objSupportCase,
  apiName: "transition-case-status",
  displayName: "Transition Case Status",
  description: "Moves a support case to a new lifecycle status, enforcing the case-status-sequence gate and double-close gate via the ServiceGovernor before committing.",
  status: "active",
  parameterConfiguration: {
    caseId: reqStr(),
    title: reqStr(),
    status: reqStr(),
    priority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAdvisorSession = defineCreateObjectAction({
  objectType: objAdvisorSession,
  apiName: "seal-advisor-session",
  displayName: "Seal Advisor Session",
  description: "Seals an LLM advisor session output and routes it through the ServiceGovernor for independent governance review before release.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    modelId: reqStr(),
    isSealed: reqBool(),
    governorApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishPolicyContract = defineCreateObjectAction({
  objectType: objPolicyContract,
  apiName: "publish-policy-contract",
  displayName: "Publish Policy Contract",
  description: "Publishes a new version of the policy contract, triggering synchronization with the ServiceGovernor and deactivating the previous version.",
  status: "active",
  parameterConfiguration: {
    contractId: reqStr(),
    contractVersion: reqStr(),
    gateDefinitions: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger recording a governed action, gate evaluation, or policy decision.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    targetEntityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
