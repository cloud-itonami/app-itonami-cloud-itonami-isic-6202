import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishPolicyContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractVersion: {
      displayName: 'ContractVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateDefinitions: {
      displayName: 'GateDefinitions';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    supersededBy: {
      displayName: 'SupersededBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Publishes a new version of the policy contract, triggering synchronization with the ServiceGovernor and deactivating the previous version.
   */
  export interface Params {
    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly contractVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateDefinitions: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly supersededBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a new version of the policy contract, triggering synchronization with the ServiceGovernor and deactivating the previous version.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishPolicyContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishPolicyContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a new version of the policy contract, triggering synchronization with the ServiceGovernor and deactivating the previous version.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"string">} contractVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateDefinitions
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"string">} [supersededBy]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishPolicyContract extends ActionDefinition<publishPolicyContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishPolicyContract';
    description: 'Publishes a new version of the policy contract, triggering synchronization with the ServiceGovernor and deactivating the previous version.';
    displayName: 'Publish Policy Contract';
    modifiedEntities: {
      PolicyContract: {
        created: true;
        modified: false;
      };
    };
    parameters: publishPolicyContract.ParamsDefinition;
    rid: 'ri.action.publish-policy-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-policy-contract';

    signatures: publishPolicyContract.Signatures;
  };
  apiName: 'publishPolicyContract';
  type: 'action';
  unsanitizedApiName: 'publish-policy-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishPolicyContract: publishPolicyContract = {
  apiName: 'publishPolicyContract',
  type: 'action',
  unsanitizedApiName: 'publish-policy-contract',
  osdkMetadata: $osdkMetadata,
};
