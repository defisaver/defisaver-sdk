const AbiCoder = require('web3-eth-abi');
const { assert } = require('chai');
const dfs = require('../../../src');
const { encodeForDsProxyCall, encodeForRecipe } = require('../../_actionUtils');

describe('Action: AaveV3PriceRangeCheckAction', () => {
  const baseToken = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48';
  const quoteToken = '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2';
  const minPrice = '300000000000000000';
  const maxPrice = '600000000000000000';
  const market = '0x2f39d218133AFaB8F2B819B1066c7E434Ad94E9e';

  it('constructor', () => {
    const action = new dfs.actions.checkers.AaveV3PriceRangeCheckAction(
      baseToken,
      quoteToken,
      minPrice,
      maxPrice,
      market,
    );

    assert.equal(action.name, 'AaveV3PriceRangeCheck');
    assert.deepEqual(action.args, [baseToken, quoteToken, minPrice, maxPrice, market]);
    assert.deepEqual(action.mappableArgs, [baseToken, quoteToken, minPrice, maxPrice, market]);
  });

  it('encodes the same as the contract Params struct', () => {
    const action = new dfs.actions.checkers.AaveV3PriceRangeCheckAction(
      baseToken,
      quoteToken,
      minPrice,
      maxPrice,
      market,
    );

    assert.equal(
      action._encodeForCall()[0],
      AbiCoder.encodeParameter(
        '(address,address,uint256,uint256,address)',
        [baseToken, quoteToken, minPrice, maxPrice, market],
      ),
    );
  });

  it('maps strategy sub slots', () => {
    const action = new dfs.actions.checkers.AaveV3PriceRangeCheckAction(
      '&debtAsset',
      '&collAsset',
      '&minPrice',
      '&maxPrice',
      '&marketAddr',
    );
    const subSlots = {
      '&debtAsset': { index: 128 },
      '&collAsset': { index: 129 },
      '&minPrice': { index: 130 },
      '&maxPrice': { index: 131 },
      '&marketAddr': { index: 132 },
    };

    assert.deepEqual(action.encodeForStrategy(subSlots)[1], [128, 129, 130, 131, 132]);
  });

  it('encodeForDsProxyCall', () => encodeForDsProxyCall(new dfs.actions.checkers.AaveV3PriceRangeCheckAction(baseToken, quoteToken, minPrice, maxPrice, market)));
  it('encodeForRecipe', () => encodeForRecipe(new dfs.actions.checkers.AaveV3PriceRangeCheckAction(baseToken, quoteToken, minPrice, maxPrice, market)));
});
