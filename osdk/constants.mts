export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6202" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-620-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiservicehubisic6202" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6202" as const;
export const ONTOLOGY_DISPLAY_NAME = "Governed CRM-Integrated Customer-Service Hub" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.4 6202 computer consultancy and facilities management, modelling a CRM/subscription-integrated customer-service-hub SaaS platform with governed case lifecycle, SLA entitlement ch" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-service-hub-isic-6202-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SupportCase": "caseId",
  "ServiceAccount": "accountId",
  "ServiceGovernor": "governorId",
  "AuditLedgerEntry": "entryId",
  "AdvisorSession": "sessionId",
  "PolicyContract": "contractId"
} as const;
export const ACTION_BINDINGS = {
  "open-support-case": {
    "objectType": "SupportCase",
    "primaryKey": "caseId"
  },
  "transition-case-status": {
    "objectType": "SupportCase",
    "primaryKey": "caseId"
  },
  "seal-advisor-session": {
    "objectType": "AdvisorSession",
    "primaryKey": "sessionId"
  },
  "publish-policy-contract": {
    "objectType": "PolicyContract",
    "primaryKey": "contractId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
