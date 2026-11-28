const DHAKA_OFFSET_HOURS = 6;
const INPUT_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

export function dhakaInputToIso(value) {
  if (!INPUT_PATTERN.test(value)) return null;
  const iso = `${value}:00+06:00`;
  return Number.isNaN(new Date(iso).getTime()) ? null : iso;
}

export function isoToDhakaInput(iso) {
  if (!iso) return "";
  const shifted = new Date(new Date(iso).getTime() + DHAKA_OFFSET_HOURS * 60 * 60 * 1000);
  return shifted.toISOString().slice(0, 16);
}
