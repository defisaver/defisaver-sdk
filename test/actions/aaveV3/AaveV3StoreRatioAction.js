const AbiCoder = require('web3-eth-abi');
const { assert } = require('chai');
const dfs = require('../../../src');
const { encodeForDsProxyCall, encodeForRecipe } = require('../../_actionUtils');

describe('Action: AaveV3StoreRatioAction', () => {
  const market = '0x24a42fD28C976A61Df5D00D0599C34c4f90748c8';
  const user = '0x1111111111111111111111111111111111111111';

  it('constructor', () => {
    const action = new dfs.actions.aaveV3.AaveV3StoreRatioAction(market, user);

    assert.equal(action.name, 'AaveV3StoreRatio');
    assert.deepEqual(action.args, [market, user]);
    assert.deepEqual(action.mappableArgs, [market, user]);
  });

  it('encodes the same as the contract Params struct', () => {
    const action = new dfs.actions.aaveV3.AaveV3StoreRatioAction(market, user);

    assert.equal(
      action._encodeForCall()[0],
      AbiCoder.encodeParameter('(address,address)', [market, user]),
    );
  });

  it('maps strategy sub slots', () => {
    const action = new dfs.actions.aaveV3.AaveV3StoreRatioAction('&marketAddr', '&user');
    const subSlots = { '&marketAddr': { index: 128 }, '&user': { index: 129 } };

    assert.deepEqual(action.encodeForStrategy(subSlots)[1], [128, 129]);
  });

  it('encodeForDsProxyCall', () => encodeForDsProxyCall(new dfs.actions.aaveV3.AaveV3StoreRatioAction(market, user)));
  it('encodeForRecipe', () => encodeForRecipe(new dfs.actions.aaveV3.AaveV3StoreRatioAction(market, user)));
});
