export const states = ['present', 'absent', 'approved', 'missing', 'ineligible'];
export function evaluateAttendance(events) {
  let streak = 0, max = 0, missing = 0, present = 0, absent = 0, approved = 0, ineligible = 0;
  for (const state of events) {
    if (!states.includes(state)) throw new Error('Unknown attendance state');
    if (state === 'absent') { absent++; streak++; max = Math.max(max, streak); }
    else {
      streak = 0;
      if (state === 'missing') missing++;
      if (state === 'present') present++;
      if (state === 'approved') approved++;
      if (state === 'ineligible') ineligible++;
    }
  }
  return { streak, max, missing, present, absent, approved, ineligible,
    level: streak >= 5 ? 'High example flag' : streak >= 3 ? 'Example review flag' : 'No review flag' };
}
export function serviceKey(date, type, group) {
  if (![date,type,group].every(x => typeof x === 'string' && x.trim())) throw new Error('All key fields required');
  return JSON.stringify([date.trim(), type.trim(), group.trim()]);
}
export function nextReference(counters, prefix) {
  if (!Object.hasOwn(counters,prefix)) throw new Error('Unknown record type');
  const current = counters[prefix];
  if (!Number.isSafeInteger(current) || current < 0 || current >= Number.MAX_SAFE_INTEGER) throw new Error('Invalid counter');
  const next = current + 1;
  return { counter: {...counters,[prefix]:next}, reference: prefix+'-'+String(next).padStart(4,'0') };
}
