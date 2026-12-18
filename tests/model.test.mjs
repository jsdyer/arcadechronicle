import test from 'node:test';
import assert from 'node:assert/strict';
import {cabinets,controlNames,initial,presets} from '../web/config.mjs';
import {find,pick,relax,encode,decode,choices} from '../web/model.mjs';
const ids = results => results.map(item => item.id);

test('machine IDs, sources and label keys are valid', () => {
  assert.equal(new Set(ids(cabinets)).size,cabinets.length);
  for (const c of cabinets) {
    assert.match(c.id,/^[a-z0-9]+$/);
    assert.ok(c.panel && c.clue && c.name && c.maker);
    assert.ok(c.controls.every(k => Object.hasOwn(controlNames,k)));
    assert.ok(['vertical','horizontal'].includes(c.screen));
    assert.ok(c.players >= 1 && Number.isInteger(c.players) && Number.isInteger(c.year));
    assert.match(c.manual,/^https:\/\/arcarc\.xmission\.com\/PDF_Arcade_.*\.pdf(#page=\d+)?$/);
    assert.match(c.record,/^https:\/\/github\.com\/mamedev\/mame\/blob\/mame\d+\/src\/mame\/.+\.cpp#L\d+$/);
  }
});
test('ambiguous panels remain distinct, with maximum simultaneous player counts',() => {
  assert.deepEqual(ids(find(initial)),['centiped','milliped']);
  assert.deepEqual(ids(find({control:'trackball',screen:'horizontal',players:'2'})),['atarifb','marble']);
  assert.deepEqual(ids(find({players:'3'})),['ssprint']);
  assert.deepEqual(ids(find({era:'1985',players:'4'})),['gauntlet','tmnt']);
  assert.deepEqual(ids(find({control:'stick',screen:'vertical'},'dial')),['tron']);
  assert.equal(find({control:'dial'},'tron').length,1);
  for (const [,preset] of presets) assert.ok(find(preset).length);
});
test('search is local and tolerates spelling separators',() => {
  assert.deepEqual(ids(find({},'PACMAN')),['pacman','mspacman']);
  assert.deepEqual(ids(find({},'Atari ddt')),['milliped']);
  assert.deepEqual(ids(find({},'tank levers')),['bzone']);
  assert.equal(find({screen:'vertical'},'tank levers').length,0);
});
test('only useful relaxations are offered',() => {
  assert.deepEqual(relax({...initial,players:'4'},''),[{key:'players',count:2}]);
  assert.deepEqual(relax(initial,'xxunknown'),[{key:'query',count:2}]);
});
test('a shared pair round trips and rejects foreign IDs and clue keys',() => {
  const pair = pick(find(initial),'milliped','centiped');
  const state = decode(encode(initial,pair));
  assert.deepEqual(ids(pick(find(state.filters),state.a,state.b)),['milliped','centiped']);
  assert.equal(decode('#screen=constructor&a=centiped').invalid,true);
  assert.equal(decode('#players=4&a=centiped').invalid,true);
  assert.deepEqual(decode('').filters,initial);
  assert.deepEqual(decode('#all=1').filters,{});
  assert.equal(pick([]).length,0);
});
test('new machines can add years and player counts',() => {
  const more = [...cabinets,{...cabinets[0],id:'more',year:2004,players:6}];
  assert.ok(choices(more).players['6']);
  assert.ok(choices(more).era['2000']);
  assert.deepEqual(ids(find({era:'2000',players:'6'},'',more)),['more']);
});
