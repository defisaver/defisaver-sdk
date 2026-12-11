const AbiCoder = require('web3-eth-abi');
const { assert } = require('chai');
const dfs = require('../../../src');
const { encodeForDsProxyCall, encodeForRecipe } = require('../../_actionUtils');

describe('Action: AaveV3TsiOptimizedRatioCheckAction', () => {
  const IN_BOOST = 0;
  const IN_REPAY = 1;
  const minimumRatio = '1200000000000000000';
  const market = '0x24a42fD28C976A61Df5D00D0599C34c4f90748c8';
  const user = '0x1111111111111111111111111111111111111111';

  it('constructor', () => {
    const action = new dfs.actions.checkers.AaveV3TsiOptimizedRatioCheckAction(
      IN_BOOST,
      minimumRatio,
      market,
      user,
    );

    assert.equal(action.name, 'AaveV3TsiOptimizedRatioCheck');
    assert.deepEqual(action.args, [IN_BOOST, minimumRatio, market, user]);
    assert.deepEqual(action.mappableArgs, [IN_BOOST, minimumRatio, market, user]);
  });

  it('encodes the same as the contract Params struct', () => {
    const action = new dfs.actions.checkers.AaveV3TsiOptimizedRatioCheckAction(
      IN_REPAY,
      minimumRatio,
      market,
      user,
    );

    assert.equal(
      action._encodeForCall()[0],
      AbiCoder.encodeParameter(
        '(uint8,uint256,address,address)',
        [IN_REPAY, minimumRatio, market, user],
      ),
    );
  });

  it('maps strategy sub slots', () => {
    const action = new dfs.actions.checkers.AaveV3TsiOptimizedRatioCheckAction(
      '&ratioState',
      '&minimumRatio',
      '&marketAddr',
      '&user',
    );
    const subSlots = {
      '&ratioState': { index: 128 },
      '&minimumRatio': { index: 129 },
      '&marketAddr': { index: 130 },
      '&user': { index: 131 },
    };

    assert.deepEqual(action.encodeForStrategy(subSlots)[1], [128, 129, 130, 131]);
  });

  it('encodeForDsProxyCall', () => encodeForDsProxyCall(new dfs.actions.checkers.AaveV3TsiOptimizedRatioCheckAction(IN_BOOST, minimumRatio, market, user)));
  it('encodeForRecipe', () => encodeForRecipe(new dfs.actions.checkers.AaveV3TsiOptimizedRatioCheckAction(IN_BOOST, minimumRatio, market, user)));
});
