import { cabinets, mame, presets, reviewed, controlNames } from './config.mjs';
import { choices, find, pick, relax, decode, encode, keys, screenNames } from './model.mjs';

import {example as listings} from './pinballyears/collection.mjs';
import {uniqueModels} from './pinballyears/model.mjs';
const designs = uniqueModels(listings);
const el = id => document.getElementById(id);
const node = (tag,text,cls) => {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (cls) n.className = cls;
  return n;
};
const btn = (text,action) => {
  const button = node('button',text);
  button.type = 'button';
  button.onclick = action;
  return button;
};
const options = choices();
const terms = {control:'Controls',screen:'Screen',era:'Year',players:'Players',query:'Search'};
const years = cabinets.map(c => c.year);
el('range').textContent = Math.min(...years)+'–'+Math.max(...years);
el('scope').textContent = cabinets.length+' selected machine profiles · MAME '+mame+' · Reviewed '+reviewed;
let example = true;
let previousPair = [];
let currentResults = [];
const filters = () => Object.fromEntries(keys.map(k => [k,el(k).value]));

function showMachine(container,m,other) {
  const tag = node('p',m.year+'  /  '+m.maker,'edition');
  const heading = node('h3',m.name);
  const props = node('dl');
  const facts = [
    ['Screen',screenNames[m.screen],m.screen !== other?.screen],
    ['At once',m.players+' '+(m.players === 1 ? 'person' : 'people'),m.players !== other?.players],
    ['Controls',m.panel,m.panel !== other?.panel]
  ];
  for (const [name,value,different] of facts) {
    const group = node('div',null,different && other ? 'different' : '');
    group.append(node('dt',name),node('dd',value));
    props.append(group);
  }
  const sources = node('div',null,'refs');
  for (const [label,url] of [['Original PDF',m.manual],['MAME · '+m.id,m.record]]) {
    const link = node('a',label);
    link.href = url;
    link.rel = 'noreferrer';
    link.target = '_blank';
    link.setAttribute('aria-label',m.name+' · '+label+' (opens a new tab)');
    sources.append(link);
  }
  container.replaceChildren(tag,heading,props,node('h4','Look for'),node('p',m.clue,'memory'),sources);
  const same = designs.filter(model => model.year === m.year);
  const era = Math.floor(m.year / 10) * 10;
  const nearby = node('div',null,'nearby');
  nearby.append(node('strong',same.length ? 'Pinball in '+m.year : 'No pinball listings for '+m.year));
  if (same.length) nearby.append(node('span',same.map(model => model.title+' ('+model.maker+')').join(' · ')));
  const more = node('a',same.length ? 'Explore '+m.year+' pinball →' : 'Try the '+era+'s instead →');
  more.href = './pinballyears/#'+(same.length ? 'q='+m.year : 'era='+era);
  nearby.append(more);
  container.append(nearby);
  // Only selected, matching titles have reviewed comparisons across platforms.
  const pair = {
    dkong: ['Arcade vs NES',11943,1466],
    pacman: ['NES vs Game Boy',1491,719]
  }[m.id];
  if (pair) {
    const [systems,a,b] = pair;
    const link = node('a',m.name+' achievements · '+systems+' →');
    link.href = './achievementatlas/#'+new URLSearchParams({a,b});
    nearby.append(link);
  }
}

function choose(index,id,fromList=false) {
  const ids = previousPair.map(c => c.id);
  if (id === ids[1-index]) ids.reverse();
  else ids[index] = id;
  render(ids);
  if (fromList) el('matches').focus();
}

function render(ids=previousPair.map(c => c.id)) {
  const f = filters(), text = el('query').value.trim();
  const results = find(f,text);
  const pair = pick(results,...ids);
  const n = results.length;
  const pairChanged = results.length !== currentResults.length || results.some((r,i) => r !== currentResults[i]);
  currentResults = results;
  previousPair = pair;
  el('feedback').textContent = '';
  el('hint').textContent = example ? 'Typing starts a new search across all machines.' : 'Search narrows the selected clues. Players count only those playing together.';
  [...el('examples').querySelectorAll('button')].forEach((button,i) => {
    button.setAttribute('aria-pressed',!text && keys.every(k => (presets[i][1][k] || '') === f[k]));
  });
  el('count').textContent = n+' match'+(n===1?'':'es')+' of '+cabinets.length;
  el('jump').textContent = n ? 'See '+n+' ↓' : 'Try alternatives ↓';
  const why = keys.filter(k => f[k]).map(k => options[k][f[k]]);
  if (text) why.push('text search');
  let note = why.length ? why.join(' · ')+'. ' : '';
  if (n>2) note += 'Choose any two below or browse all matches.';
  if (n===2) note += 'Compare the controls and what happened on screen.';
  if (n===1) note += 'One candidate in this selection. Check the original panel.';
  if (n===0) note += 'No machine here fits all the clues.';
  el('why').textContent = note;
  el('empty').hidden = !!n;
  el('pair').hidden = el('tools').hidden = !n;
  el('roster').hidden = n<=2;
  if (!n) {
    const actions = relax(f,text).map(r => btn('Clear '+terms[r.key].toLowerCase()+' · '+r.count,() => {
      el(r.key).value = '';
      render();
      el('matches').focus();
    }));
    el('recovery').replaceChildren(...actions,btn('Show all',() => start({})));
    return;
  }
  const panels = [...el('pair').children];
  panels[1].hidden = n<2;
  el('pair').classList.toggle('single',n===1);
  pair.forEach((c,i) => {
    const sel = el(i ? 'b':'a');
    if (pairChanged || !sel.length) sel.replaceChildren(...results.map(m => new Option(m.name,m.id)));
    sel.value = c.id;
    sel.hidden = sel.labels[0].hidden = n<=2;
    showMachine(el(i ? 'right' : 'left'),c,pair[1-i]);
  });
  el('copy').textContent = n === 1 ? 'Copy machine link' : 'Copy comparison link';
  el('bookmark').href = encode(f,pair);
  if (n>2) {
    el('list').replaceChildren(...results.map(c => {
      const row = node('div',null,'row');
      const title = node('div');
      title.append(node('strong',c.name),node('small',c.year+' · '+c.controls.map(k => controlNames[k]).join(' + ')));
      row.append(title);
      for (const [i,key] of ['A','B'].entries()) {
        const button = btn(key,() => choose(i,c.id,true));
        button.setAttribute('aria-label','Show '+c.name+' in slot '+key);
        button.setAttribute('aria-pressed',pair[i]===c);
        row.append(button);
      }
      return row;
    }));
  }
}

function start(f,isExample=false,ids=[],invalid=false) {
  el('warning').hidden = !invalid;
  example = isExample;
  for (const k of keys) el(k).value = f[k] || '';
  el('query').value = '';
  render(ids);
}
for (const k of keys) {
  el(k).append(new Option('Any',''),...Object.entries(options[k]).map(([val,label]) => new Option(label,val)));
  el(k).onchange = () => { example = false; el('warning').hidden = true; render(); };
}
for (const [name,exampleFilters] of presets) el('examples').append(btn(name,() => start(exampleFilters,true)));
el('a').onchange = () => choose(0,el('a').value);
el('b').onchange = () => choose(1,el('b').value);
el('query').oninput = () => {
  if (example) for (const k of keys) el(k).value = '';
  example = false;
  el('warning').hidden = true;
  render();
};
el('reset').onclick = () => start({});
el('print').onclick = () => window.print();
el('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(el('bookmark').href);
    el('feedback').textContent = 'Copied. Search words excluded.';
  } catch {
    el('feedback').textContent = 'Copy the address of “Open link” instead.';
  }
};
function openLink() {
  const state = decode(location.hash);
  start(state.filters,!location.hash.includes('='),[state.a,state.b],state.invalid);
}
el('bookmark').onclick = () => {
  if (location.hash === el('bookmark').hash) openLink();
};
window.addEventListener('hashchange',() => {
  if (!location.hash || location.hash.includes('=')) openLink();
});
openLink();
