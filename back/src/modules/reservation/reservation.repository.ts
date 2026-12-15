import type { PrismaClient } from "../../generated/prisma/client";
import {
  ReservationType,
  TimeSlotAvailability,
} from "../../types/reservation.types";

const WORKING_HOURS = ["10:00", "11:00", "14:00", "15:00", "16:00"] as const;
const MAX_PER_HOUR = 3;

export class ReservationRepository {
  constructor(private readonly prisma: PrismaClient) {}

  public async findAll(): Promise<ReservationType[] | null> {
    return this.prisma.reservation.findMany();
  }
  public async create(data: {
    name: string;
    date_: string;
    time_: string;
  }): Promise<ReservationType> {
    return await this.prisma.reservation.create({ data });
  }

  public async findAvailableToday(): Promise<TimeSlotAvailability[]> {
    const today = new Date().toISOString().split("T")[0];

    const todayReservations = await this.prisma.reservation.findMany({
      where: {
        date_: today,
        time_: { in: [...WORKING_HOURS] },
      },
    });

    const countByTime = new Map<string, number>();
    for (const reservation of todayReservations) {
      countByTime.set(
        reservation.time_,
        (countByTime.get(reservation.time_) ?? 0) + 1,
      );
    }

    return WORKING_HOURS.map((time) => {
      const bookedCount = countByTime.get(time) ?? 0;
      const remainingSpots = Math.max(0, MAX_PER_HOUR - bookedCount);
      return {
        time,
        bookedCount,
        remainingSpots,
        isAvailable: remainingSpots > 0,
      };
    });
  }
}
