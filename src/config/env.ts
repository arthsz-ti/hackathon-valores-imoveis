import "dotenv/config";

export const envSettings = {
	port: Number(process.env.PORT) || 8080,

	database: {
		HOST: process.env.DB_HOST || "localhost",
		PORT: Number(process.env.DB_PORT) || 3306,
		USER: process.env.DB_USER || "root",
		PASSWORD: process.env.DB_PASSWORD || "",
		DATABASE: process.env.DB_DATABASE || "banco",
		CONNECTION_LIMIT: Number(process.env.DB_CONNECTION_LIMIT) || 10,
	},
};
