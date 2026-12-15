import { ReservationRepository } from "./reservation.repository";
import {
  ReservationType,
  TimeSlotAvailability,
} from "../../types/reservation.types";

export class ReservationService {
  constructor(private readonly reservationRepository: ReservationRepository) {}
  public async getAllReservation(): Promise<ReservationType[]> {
    const reservations = await this.reservationRepository.findAll();
    if (!reservations) {
      return [];
    } else {
      return reservations;
    }
  }
  public async createReservation(
    reservation: ReservationType,
  ): Promise<ReservationType> {
    const newReservation = await this.reservationRepository.create(reservation);
    return newReservation;
  }
  public async getAvailableReservations(): Promise<TimeSlotAvailability[]> {
    const availableReservations =
      await this.reservationRepository.findAvailableToday();
    return availableReservations;
  }
}
