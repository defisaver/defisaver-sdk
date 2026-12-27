import { Action } from '../../Action';
import { getAddr } from '../../addresses';
import { uint8, uint256, EthAddress } from '../../types';

/**
 * AaveV3TsiOptimizedRatioCheckAction - Checks that the Aave V3 ratio moved in the right direction after strategy execution and reverts if faulty
 *
 * @dev The start ratio has to be stored beforehand with AaveV3StoreRatioAction.
 * @dev In boost the ratio must be lower than the stored one and not below `minimumRatio`. In repay the ratio must be higher than the stored one.
 *
 * @category Checkers
 */
export class AaveV3TsiOptimizedRatioCheckAction extends Action {
  /**
   * @param ratioState State of the ratio. IN_BOOST: 0, IN_REPAY: 1
   * @param minimumRatio Minimum ratio that can't be crossed in boost, because it is too close to liquidation. Scaled by 1e18
   * @param market Address provider for specific market
   * @param user Address of the user (EOA/SW)
   */
  constructor(
    ratioState: uint8,
    minimumRatio: uint256,
    market: EthAddress,
    user: EthAddress,
  ) {
    super(
      'AaveV3TsiOptimizedRatioCheck',
      getAddr('Empty'),
      ['uint8', 'uint256', 'address', 'address'],
      [ratioState, minimumRatio, market, user],
    );

    this.mappableArgs = [
      this.args[0],
      this.args[1],
      this.args[2],
      this.args[3],
    ];
  }
}
