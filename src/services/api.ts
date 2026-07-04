const BASE_URL = 'http://localhost:4000/api';

/**
 * Generic API helper
 */
async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Request failed with status ${response.status}`);
  }

  return response.json();
}

/**
 * Container APIs
 */
export const containerApi = {
  select: (containerId: string) => 
    fetchApi('/container/select', { method: 'POST', body: JSON.stringify({ containerId }) }),
    
  move: (containerId: string, targetArea: string, targetRow: string, targetCol: string, targetTier: string) => 
    fetchApi('/container/move', { 
      method: 'POST', 
      body: JSON.stringify({ containerId, targetArea, targetRow, targetCol, targetTier }) 
    }),
    
  updateStatus: (containerId: string, status: string) => 
    fetchApi('/container/status', { method: 'POST', body: JSON.stringify({ containerId, status }) }),
};

/**
 * Vehicle APIs
 */
export const vehicleApi = {
  assign: (vehicleId: string, vessel: string) => 
    fetchApi('/vehicle/assign', { method: 'POST', body: JSON.stringify({ vehicleId, vessel }) }),
    
  release: (vehicleId: string) => 
    fetchApi('/vehicle/release', { method: 'POST', body: JSON.stringify({ vehicleId }) }),
    
  updateStatus: (vehicleId: string, status: string) => 
    fetchApi('/vehicle/status', { method: 'POST', body: JSON.stringify({ vehicleId, status }) }),
};

/**
 * Cargo APIs
 */
export const cargoApi = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  add: (payload: any) => 
    fetchApi('/cargo/add', { method: 'POST', body: JSON.stringify(payload) }),
    
  remove: (cargoId: string) => 
    fetchApi('/cargo/remove', { method: 'POST', body: JSON.stringify({ cargoId }) }),
    
  update: (cargoId: string, pieces: number, status: string) => 
    fetchApi('/cargo/update', { method: 'POST', body: JSON.stringify({ cargoId, pieces, status }) }),
};
