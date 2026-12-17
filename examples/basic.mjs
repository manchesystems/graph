import { buildGraph, reverseNeighbors, hasCycle } from '../src/index.mjs';
const graph = buildGraph([{from:'router',to:'vault'},{from:'vault',to:'oracle'}]);
console.log(reverseNeighbors(graph,'oracle'), hasCycle(graph));
