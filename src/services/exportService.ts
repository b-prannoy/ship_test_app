// ============================================================
// Export Service — Mock export actions with downloadable files
// ============================================================

import { useContainerStore } from '@/store/containerStore';
import { useVehicleStore } from '@/store/vehicleStore';
import { useBreakBulkStore } from '@/store/breakBulkStore';

function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function toCSV(headers: string[], rows: string[][]): string {
  const headerLine = headers.join(',');
  const dataLines = rows.map((row) => row.map((cell) => `"${cell}"`).join(','));
  return [headerLine, ...dataLines].join('\n');
}

function timestamp(): string {
  return new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
}

export const exportService = {
  /**
   * Export a JSON snapshot of the entire yard state.
   */
  exportYardSnapshot(): { success: boolean; filename: string } {
    const containers = useContainerStore.getState().containers;
    const vehicles = useVehicleStore.getState().vehicles;
    const breakBulk = useBreakBulkStore.getState().items;

    const snapshot = {
      exportedAt: new Date().toISOString(),
      terminal: 'Port of Rotterdam — Terminal 7',
      summary: {
        totalContainers: containers.length,
        totalVehicles: vehicles.length,
        totalCargo: breakBulk.length,
      },
      containers,
      vehicles,
      breakBulk,
    };

    const filename = `yard-snapshot-${timestamp()}.json`;
    downloadFile(JSON.stringify(snapshot, null, 2), filename, 'application/json');
    return { success: true, filename };
  },

  /**
   * Export container list as CSV.
   */
  exportContainerList(): { success: boolean; filename: string } {
    const containers = useContainerStore.getState().containers;
    const headers = ['ID', 'Code', 'Status', 'Size', 'Type', 'Area', 'Row', 'Col', 'Tier', 'Weight (t)', 'Owner', 'Destination'];
    const rows = containers.map((c) => [
      c.id, c.code, c.status, c.size, c.type, c.area,
      String(c.row), String(c.column), String(c.tier),
      String(c.weight), c.owner, c.destination,
    ]);

    const filename = `container-list-${timestamp()}.csv`;
    downloadFile(toCSV(headers, rows), filename, 'text/csv');
    return { success: true, filename };
  },

  /**
   * Export vehicle report as CSV.
   */
  exportVehicleReport(): { success: boolean; filename: string } {
    const vehicles = useVehicleStore.getState().vehicles;
    const headers = ['ID', 'VIN', 'Make', 'Model', 'Year', 'Type', 'Status', 'Slot', 'Owner', 'Vessel'];
    const rows = vehicles.map((v) => [
      v.id, v.vin, v.make, v.model, String(v.year), v.type, v.status,
      v.slot, v.owner, v.vessel,
    ]);

    const filename = `vehicle-report-${timestamp()}.csv`;
    downloadFile(toCSV(headers, rows), filename, 'text/csv');
    return { success: true, filename };
  },

  /**
   * Export cargo report as CSV.
   */
  exportCargoReport(): { success: boolean; filename: string } {
    const items = useBreakBulkStore.getState().items;
    const headers = ['ID', 'Description', 'Category', 'Status', 'Weight (t)', 'Pieces', 'Zone', 'Owner', 'Vessel'];
    const rows = items.map((b) => [
      b.id, b.description, b.category, b.status, String(b.weight),
      String(b.pieces), b.zone, b.owner, b.vessel,
    ]);

    const filename = `cargo-report-${timestamp()}.csv`;
    downloadFile(toCSV(headers, rows), filename, 'text/csv');
    return { success: true, filename };
  },
};
