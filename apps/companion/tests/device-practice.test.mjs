import test from 'node:test';
import assert from 'node:assert/strict';
import {initialPractice,stepPractice,practiceCards} from '../lib/device-practice.mjs';
const send=(s,type,extra={})=>stepPractice(s,{type,...extra});
test('rotary review required; moving cancels preview; payload only selected fixture',()=>{
 let s=initialPractice();s=send(s,'share');assert.equal(s.receipt,null);
 s=send(s,'review');s=send(s,'turn',{delta:1});assert.equal(s.preview,false);
 s=send(send(s,'review'),'share');assert.deepEqual(s.receipt.payload,practiceCards[1]);assert.equal(s.receipt.status,'offered');
 assert.equal(send(s,'turn',{delta:1}).index,1);
});
test('offline queue retries same ID, duplicate blocked, accept and local draft',()=>{
 let s=send(send(send(initialPractice(),'connection'),'review'),'share');
 assert.equal(s.receipt.status,'pending');const id=s.receipt.id;
 s=send(s,'retry');assert.equal(s.receipt.status,'pending');
 s=send(send(s,'connection'),'retry');assert.equal(s.receipt.status,'offered');assert.equal(s.receipt.id,id);
 assert.match(send(s,'retry').notice,/Duplicate/);
 s=send(send(send(s,'accept'),'annotate',{value:'Fictional note'}),'draft');assert.equal(s.receipt.status,'draft');assert.equal(s.annotation,'Fictional note');
 s=send(s,'clear');assert.equal(s.receipt,null);assert.equal(s.annotation,'');assert.notEqual(send(send(s,'review'),'share').receipt.id,id);
});
test('decline prevents annotations and draft; no receipt mutation on retry',()=>{
 let s=send(send(send(initialPractice(),'review'),'share'),'decline');s=send(s,'annotate',{value:'blocked'});s=send(s,'draft');
 assert.equal(s.annotation,'');assert.equal(s.receipt.status,'declined');assert.match(send(s,'retry').notice,/Duplicate/);
});
