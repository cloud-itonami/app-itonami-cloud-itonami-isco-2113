import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rejectEquipmentRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    equipmentName: {
      displayName: 'EquipmentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestedAt: {
      displayName: 'RequestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    requestedDurationMinutes: {
      displayName: 'RequestedDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    safetyClearanceRequired: {
      displayName: 'SafetyClearanceRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Allows the ChemistryGovernor to deny an equipment time request based on scheduling or safety constraints.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requestedDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly safetyClearanceRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Allows the ChemistryGovernor to deny an equipment time request based on scheduling or safety constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rejectEquipmentRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rejectEquipmentRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Allows the ChemistryGovernor to deny an equipment time request based on scheduling or safety constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equipmentName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestedAt]
 * @param {ActionParam.PrimitiveType<"integer">} requestedDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"boolean">} safetyClearanceRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rejectEquipmentRequest extends ActionDefinition<rejectEquipmentRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rejectEquipmentRequest';
    description: 'Allows the ChemistryGovernor to deny an equipment time request based on scheduling or safety constraints.';
    displayName: 'Reject Equipment Request';
    modifiedEntities: {
      EquipmentRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: rejectEquipmentRequest.ParamsDefinition;
    rid: 'ri.action.reject-equipment-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reject-equipment-request';

    signatures: rejectEquipmentRequest.Signatures;
  };
  apiName: 'rejectEquipmentRequest';
  type: 'action';
  unsanitizedApiName: 'reject-equipment-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const rejectEquipmentRequest: rejectEquipmentRequest = {
  apiName: 'rejectEquipmentRequest',
  type: 'action',
  unsanitizedApiName: 'reject-equipment-request',
  osdkMetadata: $osdkMetadata,
};
