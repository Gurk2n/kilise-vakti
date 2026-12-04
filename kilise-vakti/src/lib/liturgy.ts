export type OfficeId = 'lauds' | 'sext' | 'none' | 'vespers' | 'compline';

export const OFFICES: { id: OfficeId; hour: number; minute: number }[] = [
  { id: 'lauds', hour: 6, minute: 0 },
  { id: 'sext', hour: 12, minute: 0 },
  { id: 'none', hour: 15, minute: 0 },
  { id: 'vespers', hour: 18, minute: 0 },
  { id: 'compline', hour: 21, minute: 0 },
];

export type NextOffice = {
  id: OfficeId;
  at: Date;
  remainingMs: number;
};

export function getNextOffice(now = new Date()): NextOffice {
  for (const office of OFFICES) {
    const at = new Date(now);
    at.setHours(office.hour, office.minute, 0, 0);
    if (at.getTime() > now.getTime()) {
      return { id: office.id, at, remainingMs: at.getTime() - now.getTime() };
    }
  }

  const first = OFFICES[0];
  const at = new Date(now);
  at.setDate(at.getDate() + 1);
  at.setHours(first.hour, first.minute, 0, 0);
  return { id: first.id, at, remainingMs: at.getTime() - now.getTime() };
}

export function splitRemaining(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    hours: Math.floor(total / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export function formatClock(hour: number, minute: number) {
  return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
}

export function padTime(value: number) {
  return value.toString().padStart(2, '0');
}
