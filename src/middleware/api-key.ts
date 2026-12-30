import { createHash, timingSafeEqual } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

const digest = (text: string) => createHash("sha256").update(text).digest();

// Com API_KEY definida, só responde a quem manda a mesma chave no cabeçalho X-API-Key.
export const requireApiKey = (apiKey: string) => {
	const expected = digest(apiKey);

	return (request: Request, response: Response, next: NextFunction) => {
		if (!apiKey || timingSafeEqual(digest(request.get("X-API-Key") ?? ""), expected)) {
			next();
			return;
		}
		response.status(401).json({ error: "Chave de acesso ausente ou inválida" });
	};
};
