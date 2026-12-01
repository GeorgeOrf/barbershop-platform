
export default function isCompleted(appointment: {
  status: string,
  date: Date,
  durationMin: number,
}) : boolean {
    if(appointment.status === "CANCELLED") {
      return false;
    }

    const endTime = appointment.date.getTime() + appointment.durationMin * 60 * 1000;

    return endTime < Date.now();
}