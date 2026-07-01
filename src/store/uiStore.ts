import { create } from 'zustand';
import { Container, Vehicle, BreakBulkItem, AreaInfo } from '@/types';

interface PanelPosition {
  x: number;
  y: number;
}

interface UiStore {
  selectedContainer: Container | null;
  selectedVehicle: Vehicle | null;
  selectedBreakBulk: BreakBulkItem | null;
  selectedArea: AreaInfo | null;
  containerDrawerOpen: boolean;
  cargoPanelOpen: boolean;
  vehicleDrawerOpen: boolean;
  areaDrawerOpen: boolean;
  filterPanelOpen: boolean;
  legendCollapsed: boolean;
  searchPaletteOpen: boolean;
  settingsPanelOpen: boolean;
  /** Draggable-ready: optional absolute position for KPI strip */
  kpiStripPosition: PanelPosition | null;

  selectContainer: (container: Container | null) => void;
  selectVehicle: (vehicle: Vehicle | null) => void;
  selectBreakBulk: (item: BreakBulkItem | null) => void;
  selectArea: (area: AreaInfo | null) => void;
  toggleFilterPanel: () => void;
  setFilterPanelOpen: (open: boolean) => void;
  toggleLegendCollapsed: () => void;
  setKpiStripPosition: (position: PanelPosition | null) => void;
  toggleSearchPalette: () => void;
  setSearchPaletteOpen: (open: boolean) => void;
  setSettingsPanelOpen: (open: boolean) => void;
  closeAllPanels: () => void;
}

export const useUiStore = create<UiStore>((set) => ({
  selectedContainer: null,
  selectedVehicle: null,
  selectedBreakBulk: null,
  selectedArea: null,
  containerDrawerOpen: false,
  cargoPanelOpen: false,
  vehicleDrawerOpen: false,
  areaDrawerOpen: false,
  filterPanelOpen: false,
  legendCollapsed: false,
  searchPaletteOpen: false,
  settingsPanelOpen: false,
  kpiStripPosition: null,

  selectContainer: (container) =>
    set({
      selectedContainer: container,
      containerDrawerOpen: !!container,
      cargoPanelOpen: false,
      vehicleDrawerOpen: false,
      areaDrawerOpen: false,
      selectedBreakBulk: null,
      selectedVehicle: null,
      selectedArea: null,
    }),

  selectVehicle: (vehicle) =>
    set({
      selectedVehicle: vehicle,
      vehicleDrawerOpen: !!vehicle,
      containerDrawerOpen: false,
      cargoPanelOpen: false,
      areaDrawerOpen: false,
      selectedContainer: null,
      selectedBreakBulk: null,
      selectedArea: null,
    }),

  selectBreakBulk: (item) =>
    set({
      selectedBreakBulk: item,
      cargoPanelOpen: !!item,
      containerDrawerOpen: false,
      vehicleDrawerOpen: false,
      areaDrawerOpen: false,
      selectedContainer: null,
      selectedVehicle: null,
      selectedArea: null,
    }),

  selectArea: (area) =>
    set({
      selectedArea: area,
      areaDrawerOpen: !!area,
      containerDrawerOpen: false,
      cargoPanelOpen: false,
      vehicleDrawerOpen: false,
      selectedContainer: null,
      selectedVehicle: null,
      selectedBreakBulk: null,
    }),

  toggleFilterPanel: () => set((s) => ({ filterPanelOpen: !s.filterPanelOpen })),
  setFilterPanelOpen: (open) => set({ filterPanelOpen: open }),
  toggleLegendCollapsed: () => set((s) => ({ legendCollapsed: !s.legendCollapsed })),
  setKpiStripPosition: (position) => set({ kpiStripPosition: position }),
  toggleSearchPalette: () => set((s) => ({ searchPaletteOpen: !s.searchPaletteOpen })),
  setSearchPaletteOpen: (open) => set({ searchPaletteOpen: open }),
  setSettingsPanelOpen: (open) => set({ settingsPanelOpen: open }),

  closeAllPanels: () =>
    set({
      containerDrawerOpen: false,
      cargoPanelOpen: false,
      vehicleDrawerOpen: false,
      areaDrawerOpen: false,
      selectedContainer: null,
      selectedBreakBulk: null,
      selectedVehicle: null,
      selectedArea: null,
    }),
}));
