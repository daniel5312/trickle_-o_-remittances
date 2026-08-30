const { createWalletClient, http, publicActions } = require('viem');
const { privateKeyToAccount } = require('viem/accounts');
const { celo } = require('viem/chains');
require('dotenv').config();

// ABI mínimo para interactuar con el Identity Registry ERC-8004
const IDENTITY_REGISTRY_ABI = [
  {
    "inputs": [{ "internalType": "string", "name": "tokenURI", "type": "string" }],
    "name": "register",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "address", "name": "from", "type": "address" },
      { "indexed": true, "internalType": "address", "name": "to", "type": "address" },
      { "indexed": true, "internalType": "uint256", "name": "tokenId", "type": "uint256" }
    ],
    "name": "Transfer",
    "type": "event"
  }
];

const IDENTITY_REGISTRY_ADDRESS = '0x8004A169FB4a3325136EB29fA0ceB6D2e539a432';

async function main() {
  const pk = process.env.AGENT_OWNER_PRIVATE_KEY;
  if (!pk) throw new Error("Falta AGENT_OWNER_PRIVATE_KEY en el .env");

  const account = privateKeyToAccount(pk.startsWith('0x') ? pk : `0x${pk}`);
  
  const client = createWalletClient({
    account,
    chain: celo,
    transport: http('https://forno.celo.org')
  }).extend(publicActions);

  console.log(`Conectado con la wallet: ${account.address}`);
  console.log("Minteando Agent ID en ERC-8004 (Mainnet)...");

  const tempURI = "https://raw.githubusercontent.com/daniel5312/trickle_-o_-remittances/main/agent.json";

  const { request } = await client.simulateContract({
    address: IDENTITY_REGISTRY_ADDRESS,
    abi: IDENTITY_REGISTRY_ABI,
    functionName: 'register',
    args: [tempURI],
  });

  const hash = await client.writeContract(request);
  console.log(`Tx enviada! Hash: ${hash}`);
  
  const receipt = await client.waitForTransactionReceipt({ hash });
  
  const transferLog = receipt.logs[0]; 
  const agentIdHex = transferLog.topics[3];
  const agentId = BigInt(agentIdHex).toString();

  console.log(`\n🎉 ¡Agente Registrado!`);
  console.log(`Tu ERC-8004 Agent ID es: ${agentId}`);
  console.log(`Tu ERC-8004 URL es: https://8004scan.io/agents/celo/${agentId}`);
  console.log(`\nGuarda ese ID y tu wallet (${account.address}) en el .env`);
}

main().catch(console.error);
