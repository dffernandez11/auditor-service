export interface EventPayload {
  eventId: string;
  timestamp: string; // formato ISO 8601
  user: string;
  entity: string;
  eventType: string;
  data: Record<string, unknown>;
}
