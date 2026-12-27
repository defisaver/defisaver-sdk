const AbiCoder = require('web3-eth-abi');
const { assert } = require('chai');
const dfs = require('../../../src');
const { encodeForDsProxyCall, encodeForRecipe } = require('../../_actionUtils');

describe('Action: StrategyExecutionAmountCheckAction', () => {
  const token = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48';
  const currentAmount = '1000000';
  const targetAmount = '5000000';
  const subId = '42';

  it('constructor', () => {
    const action = new dfs.actions.checkers.StrategyExecutionAmountCheckAction(
      token,
      currentAmount,
      targetAmount,
      subId,
    );

    assert.equal(action.name, 'StrategyExecutionAmountCheck');
    assert.deepEqual(action.args, [token, currentAmount, targetAmount, subId]);
    assert.deepEqual(action.mappableArgs, [token, currentAmount, targetAmount, subId]);
  });

  it('encodes the same as the contract Params struct', () => {
    const action = new dfs.actions.checkers.StrategyExecutionAmountCheckAction(
      token,
      currentAmount,
      targetAmount,
      subId,
    );

    assert.equal(
      action._encodeForCall()[0],
      AbiCoder.encodeParameter(
        '(address,uint256,uint256,uint256)',
        [token, currentAmount, targetAmount, subId],
      ),
    );
  });

  it('maps strategy sub slots and return values', () => {
    const action = new dfs.actions.checkers.StrategyExecutionAmountCheckAction(
      '&debtAsset',
      '$1',
      '&targetAmount',
      '%subId',
    );
    const subSlots = { '&debtAsset': { index: 128 }, '&targetAmount': { index: 129 } };

    assert.deepEqual(action.encodeForStrategy(subSlots)[1], [128, 1, 129, 0]);
  });

  it('encodeForDsProxyCall', () => encodeForDsProxyCall(new dfs.actions.checkers.StrategyExecutionAmountCheckAction(token, currentAmount, targetAmount, subId)));
  it('encodeForRecipe', () => encodeForRecipe(new dfs.actions.checkers.StrategyExecutionAmountCheckAction(token, currentAmount, targetAmount, subId)));
});
