import type { Church, ChurchId, MassSchedule } from '../types';
import { supabase } from './supabase';

const DAY_ALIASES: Record<string, number> = {
  sun: 0,
  sunday: 0,
  pazar: 0,
  mon: 1,
  monday: 1,
  pazartesi: 1,
  tue: 2,
  tuesday: 2,
  sali: 2,
  salı: 2,
  wed: 3,
  wednesday: 3,
  carsamba: 3,
  çarşamba: 3,
  thu: 4,
  thursday: 4,
  persembe: 4,
  perşembe: 4,
  fri: 5,
  friday: 5,
  cuma: 5,
  sat: 6,
  saturday: 6,
  cumartesi: 6,
};

function asRecord(value: unknown): Record<string, unknown> | null {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return null;
}

function pick(row: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    const value = row[key];
    if (value != null && value !== '') return value;
  }
  return null;
}

function asText(value: unknown) {
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return '';
}

function asCoordinate(value: unknown) {
  const number = typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : NaN;
  return Number.isFinite(number) ? number : null;
}

function asId(value: unknown): ChurchId | null {
  if (typeof value === 'string' && value.trim()) return value;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  return null;
}

function parseDay(value: unknown): { dayOfWeek: number | null; dayRaw: string } {
  if (typeof value === 'number' && value >= 0 && value <= 6) {
    return { dayOfWeek: value, dayRaw: String(value) };
  }
  const text = asText(value);
  if (!text) return { dayOfWeek: null, dayRaw: '' };
  const numeric = Number(text);
  if (Number.isInteger(numeric) && numeric >= 0 && numeric <= 6) {
    return { dayOfWeek: numeric, dayRaw: text };
  }
  const alias = DAY_ALIASES[text.toLocaleLowerCase('tr-TR')];
  return { dayOfWeek: alias ?? null, dayRaw: text };
}

function parseTime(value: unknown) {
  const text = asText(value);
  const match = text.match(/(\d{1,2}):(\d{2})/);
  if (!match) return text;
  return `${match[1].padStart(2, '0')}:${match[2]}`;
}

function normalizeChurch(value: unknown): Church | null {
  const row = asRecord(value);
  if (!row) return null;
  const id = asId(pick(row, ['id']));
  const name = asText(pick(row, ['name', 'title', 'church_name']));
  if (id == null || !name) return null;
  const latitude = asCoordinate(pick(row, ['latitude', 'lat']));
  const longitude = asCoordinate(pick(row, ['longitude', 'lng', 'lon', 'long']));
  return {
    id,
    name,
    address: asText(pick(row, ['address', 'full_address', 'location'])),
    denomination: asText(pick(row, ['denomination', 'rite', 'tradition', 'mezhep'])),
    latitude,
    longitude,
    distanceKm: null,
  };
}

function normalizeSchedule(value: unknown): MassSchedule | null {
  const row = asRecord(value);
  if (!row) return null;
  const id = asId(pick(row, ['id'])) ?? `${asText(pick(row, ['church_id']))}-${asText(pick(row, ['time']))}`;
  const day = parseDay(pick(row, ['day_of_week', 'day', 'weekday', 'week_day', 'mass_day']));
  const time = parseTime(pick(row, ['time', 'mass_time', 'start_time', 'hour', 'schedule_time']));
  if (!time && day.dayOfWeek == null && !day.dayRaw) return null;
  return {
    id: String(id),
    dayOfWeek: day.dayOfWeek,
    dayRaw: day.dayRaw,
    time,
  };
}

export async function fetchChurches() {
  if (!supabase) {
    throw new Error('SUPABASE_URL_MISSING');
  }
  const { data, error } = await supabase.from('churches').select('*');
  if (error) throw new Error(error.message);
  return (data ?? []).flatMap((row) => {
    const church = normalizeChurch(row);
    return church ? [church] : [];
  });
}

export async function fetchMassSchedules(churchId: ChurchId) {
  if (!supabase) {
    throw new Error('SUPABASE_URL_MISSING');
  }
  const { data, error } = await supabase
    .from('mass_schedules')
    .select('*')
    .eq('church_id', churchId);
  if (error) throw new Error(error.message);
  return (data ?? [])
    .flatMap((row) => {
      const schedule = normalizeSchedule(row);
      return schedule ? [schedule] : [];
    })
    .sort((left, right) => {
      const dayDelta = (left.dayOfWeek ?? 7) - (right.dayOfWeek ?? 7);
      if (dayDelta !== 0) return dayDelta;
      return left.time.localeCompare(right.time);
    });
}

export async function addMassSchedule(input: {
  churchId: ChurchId;
  dayOfWeek: number;
  time: string;
}) {
  if (!supabase) {
    throw new Error('SUPABASE_URL_MISSING');
  }
  const { error } = await supabase.from('mass_schedules').insert({
    church_id: input.churchId,
    day_of_week: input.dayOfWeek,
    time: input.time,
  });
  if (error) throw new Error(error.message);
}
