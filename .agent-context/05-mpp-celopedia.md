# Machine Payments Protocol (MPP) & Celopedia

## MPP (x402) - Celo
MPP permite cobros en USDC por petición HTTP (402 Payment Required). 
El comprador no paga gas; el Facilitador de Celo asume el costo.

### Implementación Clave para "Trickle of Remittances"
- **Red:** Celo Mainnet (USDC: `0xcebA9300f2b948710d2653dD7B07f33A8B32118C`)
- **SDK:** `mppx` (@hono/node-server, viem).
- **Flujo:** La dApp (Agente) firma credencial EIP-3009 (sin gas) para pagar/enviar la remesa, el facilitador la asienta en cadena.

## Celopedia
Skill nativo para el agente (IA).
- **Comando de instalación:** `npx skills add celo-org/celopedia-skills`
- **Uso:** Le da a la IA (yo) contexto en tiempo real de MiniPay, DeFi, ERC-8004 y x402 sin tener que buscar en la web.
