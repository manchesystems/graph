![Manche Graph](assets/banner.svg)

# Manche Graph

Directed dependency exploration for the proposed Manche Dependency Protocol (MDP), designed for interconnected smart contracts. Robinhood Chain integration is planned; the current implementation works with caller-supplied data.

## Implemented baseline

- `buildGraph`
- `reverseNeighbors`
- `hasCycle`

## Quick start

Requires Node.js 22+. No external dependencies.

```sh
git clone https://github.com/manchesystems/graph.git
cd graph
npm test
node examples/basic.mjs
```

```js
import { buildGraph, reverseNeighbors, hasCycle } from './src/index.mjs';
const graph = buildGraph([{from:'router',to:'vault'},{from:'vault',to:'oracle'}]);
console.log(reverseNeighbors(graph,'oracle'), hasCycle(graph));
```

## Structure

- `src/index.mjs`: public functions
- `test/`: deterministic tests
- `examples/`: runnable local example

## Scope and limitations

Local, experimental baseline. Inputs are supplied by the caller and are not independently verified onchain. No live indexing, production service or audited security is claimed. Next: integrate versioned evidence schemas and validate against real provider capabilities.

[Architecture](https://github.com/manchesystems/docs) · [Ecosystem](https://github.com/manchesystems) · [Website](https://manchesystems.pro) · [X](https://x.com/MancheSystemsHQ)

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [License](LICENSE)
