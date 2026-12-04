export type ChurchId = string | number;

export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type Church = {
  id: ChurchId;
  name: string;
  address: string;
  denomination: string;
  latitude: number | null;
  longitude: number | null;
  distanceKm: number | null;
};

export type MassSchedule = {
  id: string;
  dayOfWeek: number | null;
  dayRaw: string;
  time: string;
};
