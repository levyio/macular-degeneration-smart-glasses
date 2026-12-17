// SPDX-License-Identifier: GPL-3.0-only
// Test the exact script used by the local, offline demo.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, 'demo.html'), 'utf8');
const parts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
assert.equal(parts.length,2);
const els = {};
for (const match of html.matchAll(/id="([\w-]+)"/g)) {
  els[match[1]] = {
    textContent:'original', value:'1', children:[],
    addEventListener(type,fn){this[type]=fn},
    setAttribute(k,v){this[k]=v},
    replaceChildren(){this.children=[]},
    appendChild(n){this.children.push(n)}
  };
}
els.map.options=Array.from({length:4},()=>({textContent:'map'}));
const buttons=['0','6','-6','auto'].map(choice=>({...els.result,dataset:{choice}}));
const document={getElementById:k=>els[k],querySelectorAll:()=>buttons,
  documentElement:{},createElementNS:()=>({...els.result})};
const ctx=vm.createContext({document});
for(const p of parts)vm.runInContext(p[1],ctx,{timeout:1000});
const result=vm.runInContext('JSON.stringify(maps.map(choose))',ctx);
assert.deepEqual(JSON.parse(result),[{offset:6,zoom:3},{offset:-6,zoom:3},{offset:6,zoom:1},null]);
assert.equal(vm.runInContext('spare(maps[2],6,2)',ctx),0);
assert.equal(vm.runInContext('spare(maps[0],6,3)',ctx),.5);
assert.equal(vm.runInContext('spare([[9,10.5,1]],6,3)',ctx),Math.hypot(3,3)-2);
assert.match(els.result.textContent,/Below/);
for (let l=0;l<2;l++) {
  for(let m=0;m<4;m++){
    els.map.value=String(m);els.map.change();
    for(const b of buttons) {
      b.click();
      assert.equal(buttons.filter(btn=>btn['aria-pressed']==='true').length,1);
      assert.equal(els.mask.children.length,m===1?2:1);
      assert.equal(els.copy.display,m===3&&b.dataset.choice==='auto'?'none':'inline');
      assert.ok(els.result.textContent.length>15);
    }
  }
  els.language.click();
  assert.equal(document.documentElement.lang, l===0?'fr':'en');
}
console.log('Four map fixtures, boundary, corner, and 32 control states passed in a simulated DOM.');
