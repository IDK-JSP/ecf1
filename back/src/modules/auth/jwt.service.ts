import jwt, { type SignOptions } from "jsonwebtoken";

export interface JwtPayload {
    id: string;
    role: string;
}

export class JwtService {
    private readonly secret: string;

    constructor(
        secret = process.env.JWT_SECRET,
        expiresIn: SignOptions["expiresIn"] = "1h",
    ) {
        if (!secret) {
            throw new Error("JWT_SECRET manquant dans la configuration.");
        }
        this.secret = secret;
    }

    public sign(payload: JwtPayload): string {
        return jwt.sign(payload, this.secret);
    }

    public verify(token: string): JwtPayload {
        const decoded  = jwt.verify(token, this.secret);
        if (
            typeof decoded === "string" ||
            typeof decoded.id !== "string" ||
            typeof decoded.role !== "string"
        ) {
            throw new Error("Payload JWT invalide.");
        }
        return { id: decoded.id, role: decoded.role };
    }
}
