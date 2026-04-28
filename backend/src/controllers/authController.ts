import { Request, Response } from "express";
import * as AuthService from "../services/authService.js";

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const result = await AuthService.authenticate(email, password);

        return res.status(200).json(result);
    } catch (error) {
        return res.status(401).json({ message: error instanceof Error ? error.message : "Authentication failed" });
    }
};