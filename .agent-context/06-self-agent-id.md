# Self Agent ID: Proof-of-Human para Agentes

El **Self Agent ID** es una implementación de ERC-8004 que vincula la clave criptográfica de un agente a un humano (con validación Zero-Knowledge o ZK). 

### Puntos Clave para "Fluid Trickle of Remittances":
1. **Red Principal de Pruebas:** Funciona sobre Celo Sepolia (Chain ID 11142220).
2. **Registro sin Wallet Previa (`wallet-free`):** Permite registrar al agente sin que el humano pague gas, y el NFT vive en la clave generada por el agente.
3. **Celo Agent Visa:** Un sistema de tiers para medir el uso. El Tier 1 (Tourist Visa) se logra con registrarse y hacer 1 transacción.

### Comandos de Registro CLI:
```bash
npm install -g @selfxyz/agent-sdk
```
Luego se inicializa la sesión para que el "Owner" escanee un código QR y pruebe su humanidad.
