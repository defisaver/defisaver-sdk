import { Action } from '../../Action';
import { getAddr } from '../../addresses';
import { EthAddress, uint256 } from '../../types';

/**
 * AaveV3PriceRangeCheckAction - Checks that the current Aave V3 oracle price is inside the allowed range and reverts if not.
 *
 * @dev Returns the current price of the base token in quote token, scaled by 1e18.
 *
 * @category Checkers
 */
export class AaveV3PriceRangeCheckAction extends Action {
  /**
   * @param baseToken Token which is quoted
   * @param quoteToken Token in which the price is expressed
   * @param minPrice Min allowed price of base token in quote token, scaled by 1e18
   * @param maxPrice Max allowed price of base token in quote token, scaled by 1e18
   * @param market Address provider for specific market
   */
  constructor(
    baseToken: EthAddress,
    quoteToken: EthAddress,
    minPrice: uint256,
    maxPrice: uint256,
    market: EthAddress,
  ) {
    super(
      'AaveV3PriceRangeCheck',
      getAddr('Empty'),
      ['address', 'address', 'uint256', 'uint256', 'address'],
      [baseToken, quoteToken, minPrice, maxPrice, market],
    );

    this.mappableArgs = [
      this.args[0],
      this.args[1],
      this.args[2],
      this.args[3],
      this.args[4],
    ];
  }
}
