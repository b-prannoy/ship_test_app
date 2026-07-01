// ============================================================
// Terminal Operations Dashboard — Core Type Definitions
// ============================================================

// --- Container Types ---
export type ContainerSize = '20ft' | '40ft' | '45ft';
export type ContainerStatus = 'EMPTY' | 'OCCUPIED' | 'RESERVED' | 'MAINTENANCE';
export type ContainerType = 'dry' | 'reefer' | 'open-top' | 'flat-rack' | 'tank';

export interface Container {
  id: string;
  code: string;
  size: ContainerSize;
  type: ContainerType;
  status: ContainerStatus;
  weight: number; // in tonnes
  owner: string;
  destination: string;
  area: string;
  row: number;
  column: number;
  tier: number;
  arrivalDate: string;
  departureDate: string | null;
  lastUpdated: string;
}

// --- Vehicle Types ---
export type VehicleStatus = 'AVAILABLE' | 'OPERATING' | 'OFFLINE';
export type VehicleType = 'sedan' | 'suv' | 'truck' | 'heavy-machinery' | 'bus';

export interface Vehicle {
  id: string;
  vin: string;
  make: string;
  model: string;
  year: number;
  type: VehicleType;
  status: VehicleStatus;
  color: string;
  slot: string;
  owner: string;
  vessel: string;
  arrivalDate: string;
  departureDate: string | null;
}

// --- Break Bulk Types ---
export type BreakBulkStatus = 'stored' | 'loading' | 'unloading' | 'in-transit' | 'cleared';
export type BreakBulkCategory = 'steel' | 'timber' | 'machinery' | 'project-cargo' | 'wind-blades' | 'general';

export interface BreakBulkItem {
  id: string;
  description: string;
  category: BreakBulkCategory;
  status: BreakBulkStatus;
  weight: number; // in tonnes
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  pieces: number;
  zone: string;
  owner: string;
  vessel: string;
  arrivalDate: string;
  departureDate: string | null;
}

// --- Yard Area Types ---
export type YardAreaType = 'storage' | 'roro' | 'breakbulk' | 'road' | 'berth';

export interface YardArea {
  id: string;
  name: string;
  type: YardAreaType;
  position: { x: number; y: number; z: number };
  dimensions: { width: number; depth: number; height: number };
  color: string;
  occupancy: number; // percentage
  capacity: number;
}

// --- Filter Types ---
export interface FilterState {
  containerStatus: ContainerStatus | 'all';
  containerSize: ContainerSize | 'all';
  containerType: ContainerType | 'all';
  vehicleStatus: VehicleStatus | 'all';
  vehicleType: VehicleType | 'all';
  breakBulkStatus: BreakBulkStatus | 'all';
  breakBulkCategory: BreakBulkCategory | 'all';
  searchQuery: string;
}

// --- Dashboard Stats ---
export interface DashboardStats {
  totalContainers: number;
  emptyContainers: number;
  occupiedContainers: number;
  reservedContainers: number;
  vehiclesAvailable: number;
  vehiclesOperating: number;
  breakBulkCount: number;
}

// --- Selection State (for drawers/panels) ---
export interface SelectionState {
  selectedContainer: Container | null;
  selectedVehicle: Vehicle | null;
  selectedBreakBulk: BreakBulkItem | null;
  drawerOpen: boolean;
}

// --- API Response Wrapper (for future integration) ---
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message: string;
  timestamp: string;
  pagination?: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

// --- Navigation ---
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: number;
}

// --- Theme ---
export interface ThemeColors {
  primary: string;
  accent: string;
  success: string;
  danger: string;
  warning: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
}

// --- Notification Types ---
export type NotificationType = 'container' | 'vehicle' | 'cargo' | 'area' | 'system';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

// --- Search Types ---
export interface SearchResult {
  id: string;
  type: 'container' | 'vehicle' | 'breakbulk' | 'area';
  label: string;
  sublabel: string;
  status?: string;
  area?: string;
}

// --- Area Info (for Inspector) ---
export interface AreaInfo {
  id: string;
  name: string;
  type: 'storage' | 'roro' | 'breakbulk';
  occupancy: number;
  capacity: number;
  activeAssets: number;
  color: string;
}
