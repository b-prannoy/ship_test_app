# Port Terminal Operations Platform 🚢

A high-performance, real-time 3D simulation and dashboard for port terminal operations. Designed for enterprise stakeholders and port authorities to monitor, simulate, and manage yard logistics.

## ✨ Features

- **Interactive 3D Yard Map**: Real-time rendering of storage blocks, RoRo areas, and Break Bulk using `three.js` and `@react-three/fiber`.
- **Live Asset Tracking**: Monitor containers, vehicles, and cargo with dynamic status updates.
- **Mission Control Dashboard**: Heads-up display with KPIs, event logs, and dynamic filtering.
- **Demo Mode Engine**: Automated event simulation mimicking real-world operations (arrivals, departures, inspections).
- **Command Palette**: Quick navigation, search, and system commands via `Cmd+K`.
- **Advanced Theming**: Three distinct enterprise themes (Light Enterprise, Dark Operations, Night Shift) with dynamic CSS variables.
- **Data Export**: Export yard snapshots and asset reports to JSON/CSV.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000)

## 🏗️ Architecture

- **Framework**: Next.js 14 (App Router)
- **State Management**: Zustand (modular stores for UI, Settings, Assets, and Camera)
- **3D Engine**: `@react-three/fiber` & `@react-three/drei`
- **Styling**: Tailwind CSS with procedural CSS variables for theming
- **Animations**: Framer Motion

### Key Services
- `simulationService.ts`: Core engine driving the Demo Mode events.
- `cameraStore.ts`: Manages cinematic camera sweeps, viewpoints, and the initial loading animation.
- `settingsStore.ts`: Persisted user preferences for theming, notifications, and simulation speed.

## ⌨️ Shortcuts

- `Cmd+K` / `Ctrl+K`: Open Command Palette
- `R`: Reset Camera View
- `D`: Toggle Demo Mode
- `N`: Toggle Notifications
- `,`: Open Settings Panel

## 🔒 Performance Optimization

- Heavy 3D calculations are optimized using `THREE.MathUtils.lerp`.
- High-frequency allocations (like `THREE.Vector3` inside `useFrame`) are cached via `useRef` to prevent memory leaks and garbage collection stutters.
- Zustand selectors are used strictly to avoid unnecessary React re-renders on global state changes.
