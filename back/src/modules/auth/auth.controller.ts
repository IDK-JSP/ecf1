import type { Request, Response } from "express";
import { loginSchema } from "../../schemas/auth.schema";
import { AuthService, InvalidCredentialsError } from "./auth.service";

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
}