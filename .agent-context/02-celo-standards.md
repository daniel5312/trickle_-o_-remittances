# Celo Standards: ERC-8004 & x402

## ERC-8004: Agent Trust Protocol
El estándar ERC-8004 permite a los agentes tener identidad, reputación y validación on-chain (NFT ERC-721).

### Mainnet Addresses (Celo Mainnet - Nuestro Target)
- Identity Registry: `0x8004A169FB4a3325136EB29fA0ceB6D2e539a432`
- Reputation Registry: `0x8004BAa17C55a88189AE136b182e5fdA19dE9b63`

### Arquitectura de Registro (Lo que necesitamos para el Hackathon)
Para obtener nuestro `Agent ID`, debemos registrar un archivo JSON (metadatos) en IPFS o URL pública y llamar al Identity Registry.

```javascript
import { IdentityRegistry } from '@chaoschain/sdk';
// Se usa provider de Celo Mainnet
const registry = new IdentityRegistry(provider);
// Registrar el URI de la metadata (ej. alojado local o IPFS)
const tx = await registry.register(agentURI);
const agentId = tx.events.Transfer.returnValues.tokenId;
```

### Capa de Pagos y Fee Abstraction
- **x402**: Pagos nativos HTTP con Stablecoins (vital para remesas de bajo costo).
- **Fee Abstraction**: Gas pagado en stablecoins, mejorando UX (esencial para usuarios no crypto-nativos).
