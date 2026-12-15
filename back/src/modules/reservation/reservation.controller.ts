import { ReservationService } from "./reservation.service";
import type { Request, Response } from "express";

export class ReservationController {
  constructor(private readonly reservationService: ReservationService) {}
  public getAll = async (req: Request, res: Response) => {
    const reservations = await this.reservationService.getAllReservation();
    res.status(200).json(reservations);
    return;
  };
  public create = async (req: Request, res: Response) => {
    const reservation = req.body;
    const newReservation =
      await this.reservationService.createReservation(reservation);
    res.status(201).json(newReservation);
    return;
  };
  public getAvailable = async (req: Request, res: Response) => {
    const reservations =
      await this.reservationService.getAvailableReservations();
    res.status(200).json(reservations);
    return;
  };
}
