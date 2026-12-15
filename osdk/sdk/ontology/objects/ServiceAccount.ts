import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SupportCase } from './SupportCase.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ServiceAccount {
  export type PropertyKeys =
    | 'accountId'
    | 'accountName'
    | 'caseId'
    | 'contractEnd'
    | 'contractStart'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'slaResponseHours'
    | 'subscriptionTier'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly account: $SingleLinkAccessor<SupportCase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccountId'
     */
    readonly accountId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AccountName'
     */
    readonly accountName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaseId'
     */
    readonly caseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractEnd'
     */
    readonly contractEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractStart'
     */
    readonly contractStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SlaResponseHours'
     */
    readonly slaResponseHours: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubscriptionTier'
     */
    readonly subscriptionTier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ServiceAccount, ServiceAccount.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceAccount.Props = keyof ServiceAccount.Props,
  > = $Osdk.Instance<ServiceAccount, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceAccount.Props = keyof ServiceAccount.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ServiceAccount extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ServiceAccount';
  primaryKeyApiName: 'accountId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ServiceAccount.ObjectSet;
    props: ServiceAccount.Props;
    linksType: ServiceAccount.Links;
    strictProps: ServiceAccount.StrictProps;
    requiredProps: 'accountId';
    apiName: 'ServiceAccount';
    description: 'A CRM-managed customer account that holds subscription tier information used for SLA entitlement gating.';
    displayName: 'Service Account';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      account: $ObjectMetadata.Link<SupportCase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'accountId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccountId'
       */
      accountId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AccountName'
       */
      accountName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseId'
       */
      caseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractEnd'
       */
      contractEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractStart'
       */
      contractStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SlaResponseHours'
       */
      slaResponseHours: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubscriptionTier'
       */
      subscriptionTier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ServiceAccount';
    status: 'ACTIVE';
    titleProperty: 'accountId';
    type: 'object';
    visibility: undefined;
  };
}

export const ServiceAccount = {
  type: 'object',
  apiName: 'ServiceAccount',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'accountId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ServiceAccount',
  },
} satisfies ServiceAccount & { internalDoNotUseMetadata: { rid: string } } as ServiceAccount;
