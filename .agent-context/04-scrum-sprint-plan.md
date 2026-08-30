# Scrum Team Plan: Remesas ReFi Agent (Celo Hackathon)

## 👥 Equipo y Roles Asignados
*   **Product Owner (Tú / IA):** Define visión comercial, asegura el caso de uso (remesas + donaciones) y aprueba entregables.
*   **Tech Lead / Web3 Architect (IA):** Diseña la arquitectura, aprueba PRs técnicos, asegura cumplimiento de estándares (ERC-8004, Celo Mainnet).
*   **Celo / Solidity Engineer (IA):** Desarrolla los Smart Contracts y la integración con Viem y x402.
*   **Infra / AI Engineer (IA):** Configura nodos RPC (Chainstack) y el LLM / Agentes (Cencori).

---

## 🚀 SPRINT GLOBAL 1: "Onboarding & Fundación ReFi"
**Meta del Sprint:** Registrar oficialmente el proyecto en el Hackathon, obtener el Tag de Atribución (ERC-8021) y desplegar la arquitectura base de Next.js y Viem en Celo Mainnet.
**Duración Estimada:** 1 Semana (Startup Pace).

### 🏃 Sub-Sprint 1.1: Hackathon Registration (Prioridad Crítica)
*   **Objetivo:** Asegurar que nuestras transacciones cuenten en el Leaderboard desde el Día 1.
*   **Tareas:**
    1.  Crear y hacer público el repositorio en GitHub.
    2.  Instalar `celobuilders.xyz` skill vía CLI.
    3.  Registrar nombre, track, Telegram y País.
    4.  Obtener Tag de Atribución (ERC-8021).

### 🏃 Sub-Sprint 1.2: Setup de Arquitectura Base
*   **Objetivo:** Levantar el entorno de desarrollo limpio.
*   **Tareas:**
    1.  Inicializar Next.js 15 (App Router).
    2.  Configurar Tailwind CSS (UI ultra ligera).
    3.  Configurar Viem para Celo Mainnet.
    4.  Definir variables de entorno (RPCs, Priv Keys).

### 🏃 Sub-Sprint 1.3: Identidad del Agente Autónomo
*   **Objetivo:** Crear la wallet controlada por el agente bajo el estándar requerido.
*   **Tareas:**
    1.  Implementar estándar ERC-8004 (Agent Wallet).
    2.  Integrar el Tag (ERC-8021) en la capa de transacciones base.
    3.  Fondear billetera para gas inicial (si no aplicamos Fee Abstraction aún).

### 🏃 Sub-Sprint 1.4: Flujo Core (Remesa + Donación DeFi)
*   **Objetivo:** Programar el "Narrow Concrete Job" que exige el hackathon.
*   **Tareas:**
    1.  Crear UI de envío (UX simplificada, sin jerga crypto).
    2.  Lógica de enrutamiento: % a destinatario, % a donación (ReFi).
    3.  Ejecutar transacción de prueba y verificar tag en el explorador.

---
*Nota: Este documento es vivo y se iterará según avancemos en los Sprints.*
