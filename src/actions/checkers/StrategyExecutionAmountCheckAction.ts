import { Action } from '../../Action';
import { getAddr } from '../../addresses';
import { EthAddress, uint256 } from '../../types';

/**
 * StrategyExecutionAmountCheckAction - Tracks the total amount executed across partial executions of a sub
 * in StrategyExecutionAmountStorage and reverts if it exceeds the target amount.
 *
 * @dev Returns the total executed amount, including the current execution.
 *
 * @category Checkers
 */
export class StrategyExecutionAmountCheckAction extends Action {
  /**
   * @param token Token the amounts are expressed in. Always the source token of the strategy's sell action
   * @param currentAmount Amount used in the current execution
   * @param targetAmount Total amount to be executed across all executions of the sub
   * @param subId Id of the subscription in the SubStorage contract
   */
  constructor(
    token: EthAddress,
    currentAmount: uint256,
    targetAmount: uint256,
    subId: uint256,
  ) {
    super(
      'StrategyExecutionAmountCheck',
      getAddr('Empty'),
      ['address', 'uint256', 'uint256', 'uint256'],
      [token, currentAmount, targetAmount, subId],
    );

    this.mappableArgs = [
      this.args[0],
      this.args[1],
      this.args[2],
      this.args[3],
    ];
  }
}
