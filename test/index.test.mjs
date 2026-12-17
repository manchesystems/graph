import test from 'node:test';
import assert from 'node:assert/strict';
import { buildGraph, reverseNeighbors, hasCycle } from '../src/index.mjs';
test('directed graph and reverse neighbors',()=>{const g=buildGraph([{from:'a',to:'b'},{from:'a',to:'b'}]);assert.deepEqual(g,{a:['b'],b:[]});assert.deepEqual(reverseNeighbors(g,'b'),['a'])});
test('cycle detection',()=>{assert.equal(hasCycle(buildGraph([{from:'a',to:'b'},{from:'b',to:'a'}])),true);assert.equal(hasCycle(buildGraph([{from:'a',to:'b'}])),false)});
