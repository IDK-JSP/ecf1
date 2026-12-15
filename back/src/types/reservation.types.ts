export type ReservationType = {
  id: number;
  name: string;
  date_: string;
  time_: string;
};
export type TimeSlotAvailability = {
  time: string;
  bookedCount: number;
  remainingSpots: number;
  isAvailable: boolean;
};
