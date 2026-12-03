
function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function toTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

const SLOT_MINUTES = 30;

export function generateSlots(open: string, close: string): string[] {
  const slots: string[] = [];
  const start = toMinutes(open);
  const end = toMinutes(close);

  for(let time = start; time + SLOT_MINUTES <= end; time += SLOT_MINUTES) {
    slots.push(toTime(time));
  }

  return slots;
}

export function filterFreeSlots(
  slots: string[],
  appointments: { date: Date; durationMin: number }[],
  durationMin: number,
  close: string
): string[] {
  const busy = appointments.map((a) => {
    const start = toMinutes(
      a.date.toLocaleTimeString("sv-SE", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Europe/Athens",
      })
    );
    return { start, end: start + a.durationMin };
  });

  return slots.filter((slot) => {
    const start = toMinutes(slot);
    const end = start + durationMin;

    if (end > toMinutes(close)) return false;

    return !busy.some((b) => start < b.end && end > b.start);
  });
}