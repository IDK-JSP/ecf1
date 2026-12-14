import bcrypt from "bcryptjs";
import type { UserType } from "../../types/auth.types";
import { AuthRepository } from "./auth.repository";
import { JwtService } from "./jwt.service";

export interface LoginResult {
    token: string;
}

export class InvalidCredentialsError extends Error {
    constructor() {
        super("Identifiants invalides");
        this.name = "InvalidCredentialsError";
    }
}
export class UserAlreadyExistsError extends Error {
    constructor() {
        super("Ce nom d'utilisateur existe déjà");
        this.name = "UserAlreadyExistsError";
    }
}

export class AuthService {
    constructor(
        private readonly authRepository: AuthRepository,
        private readonly jwtService: JwtService,
    ) {}

    public async login(name: string, password: string): Promise<LoginResult> {
        const user: UserType | null = await this.authRepository.findByNom(name);

        if (!user) {
            throw new InvalidCredentialsError();
        }

        const passwordOk = await bcrypt.compare(password, user.password);
        if (!passwordOk) {
            throw new InvalidCredentialsError();
        }

        const token = this.jwtService.sign({
            id: String(user.id),
            role: user.role,
        });
        return { token };
    }
    public async register(
        name: string,
        password: string,
    ): Promise<{ id: string; name: string; role: string }> {
        const hash = await bcrypt.hash(password, 10);
        const DEFAULT_ROLE = "mecano"

        try {
            const user = await this.authRepository.create({
                name,
                password: hash,
                role: DEFAULT_ROLE,
            });
            return { id: String(user.id), name: user.name, role: user.role };
        } catch (error) {
            // P2002 = violation de la contrainte unique Prisma sur `name`
            if ((error as { code?: string }).code === "P2002") {
                throw new UserAlreadyExistsError();
            }
            throw error;
        }
    }
}