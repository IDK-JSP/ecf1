import type { Request, Response } from "express";
import { loginSchema, registerSchema } from "../../schemas/auth.schema";
import { AuthService, InvalidCredentialsError, UserAlreadyExistsError } from "./auth.service";

export class AuthController {
    constructor(private readonly authService: AuthService) {}

    public login = async (req: Request, res: Response): Promise<void> => {
        const parsed = loginSchema.safeParse(req.body);
        if (!parsed.success) {
            res.status(400).json({ errors: parsed.error.issues });
            return;
        }

        try {
            const { name, password } = parsed.data;
            const result = await this.authService.login(name, password);
            res.status(200).json(result);
        } catch (error) {
            if (error instanceof InvalidCredentialsError) {
                res.status(401).json({ message: error.message });
                return;
            }
            console.error("Erreur lors du login :", error);
            res.status(500).json({ message: "Erreur interne du serveur" });
        }
    };
    public register = async (req: Request, res: Response): Promise<void> => {
        const parsed = registerSchema.safeParse(req.body);
        if (!parsed.success) {
            res.status(400).json({ errors: parsed.error.issues });
            return;
        }

        try {
            const { name, password } = parsed.data;
            const user = await this.authService.register(name, password);
            res.status(201).json(user);
        } catch (error) {
            if (error instanceof UserAlreadyExistsError) {
                res.status(409).json({ message: error.message });
                return;
            }
            console.error("Erreur lors du register :", error);
            res.status(500).json({ message: "Erreur interne du serveur" });
        }
    };
}