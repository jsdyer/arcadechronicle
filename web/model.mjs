import { cabinets, controlNames, initial } from './config.mjs';

export const screenNames = { vertical:'Vertical', horizontal:'Horizontal' };
const bucket = year => 5 * Math.floor(year / 5);
export const keys = ['control','screen','players','era'];

export function choices(list = cabinets) {
  const get = fn => [...new Set(list.flatMap(fn))].sort();
  return {
    control:Object.fromEntries(get(c => c.controls).map(k => [k,controlNames[k]]).sort((a,b) => a[1].localeCompare(b[1]))),
    screen:Object.fromEntries(get(c => c.screen).map(k => [k,screenNames[k]])),
    players:Object.fromEntries(get(c => c.players).map(n => [n,n === 1 ? '1 at a time' : n+' together'])),
    era:Object.fromEntries(get(c => bucket(c.year)).map(n => [n,n+'–'+(n+4)]))
  };
}
const fold = s => s.toLowerCase().normalize('NFKD').replace(/[^0-9a-z]/g,'');
export function find(filters, query = '', list = cabinets) {
  const words = query.split(/\s+/).map(fold).filter(Boolean);
  return list.filter(c => {
    if (filters.control && !c.controls.includes(filters.control)) return false;
    if (filters.screen && filters.screen !== c.screen) return false;
    if (filters.players && +filters.players !== c.players) return false;
    if (filters.era && +filters.era !== bucket(c.year)) return false;
    if (!words.length) return true;
    const corpus = [c.id,c.name,c.maker,c.year,c.panel,c.clue,c.screen,...c.controls.map(k => controlNames[k])]
      .map(s => fold(String(s))).join(' ');
    return words.every(k => corpus.includes(k));
  }).sort((a,b) => a.year - b.year || a.name.localeCompare(b.name));
}

// Prefer an explicit pair, and fill missing positions in catalogue order.
export function pick(results, a, b) {
  const first = results.find(c => c.id === a) ?? results[0];
  if (!first) return [];
  const second = results.find(c => c.id === b && c !== first) ?? results.find(c => c !== first);
  return second ? [first, second] : [first];
}
export function relax(filters, query, list = cabinets) {
  return [...keys,'query'].filter(k => k === 'query' ? query : filters[k]).map(k => ({
    key:k, count:find({...filters,[k]:''}, k === 'query' ? '' : query,list).length
  })).filter(x => x.count);
}
export function decode(hash, list = cabinets) {
  const options = choices(list), params = new URLSearchParams(hash.replace(/^#/,''));
  if (![...keys,'a','b','all'].some(k => params.has(k))) return {filters:{...initial},invalid:false};
  const filters = {};
  let invalid = false;
  for (const k of keys) {
    if (!params.has(k)) continue;
    const v = params.get(k);
    if (Object.hasOwn(options[k],v)) filters[k] = v;
    else invalid = true;
  }
  const results = find(filters,'',list);
  const ids = ['a','b'].map(k => params.get(k));
  if (ids.some(id => id !== null && !results.some(c => c.id === id)) || (ids[0] && ids[0] === ids[1])) invalid = true;
  return {filters, invalid, a:ids[0],b:ids[1]};
}
export function encode(filters, pair) {
  const params = new URLSearchParams();
  for (const k of keys) if (filters[k]) params.set(k,filters[k]);
  if (pair[0]) params.set('a',pair[0].id);
  if (pair[1]) params.set('b',pair[1].id);
  return '#'+(params.toString() || 'all=1');
}
