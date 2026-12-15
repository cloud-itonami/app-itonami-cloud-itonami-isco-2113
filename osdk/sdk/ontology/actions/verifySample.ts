import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySample {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectedAt: {
      displayName: 'CollectedAt';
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
    hazardousFlag: {
      displayName: 'HazardousFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleId: {
      displayName: 'SampleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sampleLabel: {
      displayName: 'SampleLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceDescription: {
      displayName: 'SourceDescription';
      multiplicity: false;
      nullable: false;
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a sample record as verified after analytical confirmation.
   */
  export interface Params {
    readonly collectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardousFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleId: ActionParam.PrimitiveType<'string'>;

    readonly sampleLabel: ActionParam.PrimitiveType<'string'>;

    readonly sourceDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a sample record as verified after analytical confirmation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySample.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySample.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a sample record as verified after analytical confirmation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [collectedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hazardousFlag]
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"string">} sampleId
 * @param {ActionParam.PrimitiveType<"string">} sampleLabel
 * @param {ActionParam.PrimitiveType<"string">} sourceDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationStatus
 */
export interface verifySample extends ActionDefinition<verifySample.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySample';
    description: 'Marks a sample record as verified after analytical confirmation.';
    displayName: 'Verify Sample';
    modifiedEntities: {
      SampleRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySample.ParamsDefinition;
    rid: 'ri.action.verify-sample';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-sample';

    signatures: verifySample.Signatures;
  };
  apiName: 'verifySample';
  type: 'action';
  unsanitizedApiName: 'verify-sample';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySample: verifySample = {
  apiName: 'verifySample',
  type: 'action',
  unsanitizedApiName: 'verify-sample',
  osdkMetadata: $osdkMetadata,
};
