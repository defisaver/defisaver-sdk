import { Action } from '../../Action';
import { getAddr } from '../../addresses';
import { EthAddress } from '../../types';

/**
 * AaveV3StoreRatioAction - Stores the ratio of the Aave V3 position in transient storage.
 *
 * @dev Used for validating the ratio direction after strategy execution with AaveV3TsiOptimizedRatioCheckAction.
 *
 * @category AaveV3
 */
export class AaveV3StoreRatioAction extends Action {
  /**
   * @param market Address provider for specific market
   * @param user Address of the user (EOA/SW)
   */
  constructor(
    market: EthAddress,
    user: EthAddress,
  ) {
    super(
      'AaveV3StoreRatio',
      getAddr('Empty'),
      ['address', 'address'],
      [market, user],
    );

    this.mappableArgs = [
      this.args[0],
      this.args[1],
    ];
  }
}
