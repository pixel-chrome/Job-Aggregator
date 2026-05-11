import { Request, Response } from "express";
import * as AuthService from "../services/authService.js";

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const result = await AuthService.authenticate(email, password);

        return res.status(200).json(result);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Authentication failed';
        const statusCode = message.includes('banni') ? 403 : 401;
        return res.status(statusCode).json({ message });
    }
};

export const register = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email et mot de passe requis" });
        }

        const result = await AuthService.register(email, password);

        return res.status(201).json(result);
    } catch (error) {
        return res.status(400).json({ message: error instanceof Error ? error.message : "Registration failed" });
    }
};