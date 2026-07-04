// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface EventContract<T = any> {
  eventId: string;
  timestamp: string;
  eventType: string;
  source: string;
  payload: T;
}
