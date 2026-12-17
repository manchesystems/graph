export function buildGraph(edges){
 if(!Array.isArray(edges))throw new TypeError('Expected edges');
 const adjacency=new Map();for(const {from,to} of edges){if(typeof from!=='string'||typeof to!=='string'||!from||!to)throw new TypeError('Invalid vertex');if(!adjacency.has(from))adjacency.set(from,new Set());if(!adjacency.has(to))adjacency.set(to,new Set());adjacency.get(from).add(to)}
 return Object.fromEntries([...adjacency.keys()].sort().map(k=>[k,[...adjacency.get(k)].sort()]));
}

export function reverseNeighbors(graph,target){return Object.keys(graph).filter(k=>graph[k].includes(target)).sort()}

export function hasCycle(graph){
 const indegree=new Map(Object.keys(graph).map(k=>[k,0]));for(const v of Object.values(graph))for(const n of v){if(!indegree.has(n))throw new TypeError('Unknown vertex');indegree.set(n,indegree.get(n)+1)}
 const q=[...indegree].filter(([,v])=>v===0).map(([k])=>k);for(let i=0;i<q.length;i++)for(const n of graph[q[i]]){indegree.set(n,indegree.get(n)-1);if(indegree.get(n)===0)q.push(n)}
 return q.length!==indegree.size;
}
