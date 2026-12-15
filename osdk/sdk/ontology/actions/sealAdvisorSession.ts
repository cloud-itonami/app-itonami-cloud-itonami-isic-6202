import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealAdvisorSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApproval: {
      displayName: 'GovernorApproval';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    modelId: {
      displayName: 'ModelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tokenCount: {
      displayName: 'TokenCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Seals an LLM advisor session output and routes it through the ServiceGovernor for independent governance review before release.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproval: ActionParam.PrimitiveType<'boolean'>;

    readonly isSealed: ActionParam.PrimitiveType<'boolean'>;

    readonly modelId: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tokenCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Seals an LLM advisor session output and routes it through the ServiceGovernor for independent governance review before release.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealAdvisorSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealAdvisorSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Seals an LLM advisor session output and routes it through the ServiceGovernor for independent governance review before release.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} governorApproval
 * @param {ActionParam.PrimitiveType<"boolean">} isSealed
 * @param {ActionParam.PrimitiveType<"string">} modelId
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [tokenCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealAdvisorSession extends ActionDefinition<sealAdvisorSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealAdvisorSession';
    description: 'Seals an LLM advisor session output and routes it through the ServiceGovernor for independent governance review before release.';
    displayName: 'Seal Advisor Session';
    modifiedEntities: {
      AdvisorSession: {
        created: true;
        modified: false;
      };
    };
    parameters: sealAdvisorSession.ParamsDefinition;
    rid: 'ri.action.seal-advisor-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-advisor-session';

    signatures: sealAdvisorSession.Signatures;
  };
  apiName: 'sealAdvisorSession';
  type: 'action';
  unsanitizedApiName: 'seal-advisor-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealAdvisorSession: sealAdvisorSession = {
  apiName: 'sealAdvisorSession',
  type: 'action',
  unsanitizedApiName: 'seal-advisor-session',
  osdkMetadata: $osdkMetadata,
};
