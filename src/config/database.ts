import { envSettings } from "./env";

const { database } = envSettings;

export const databaseConfig = {
	host: database.HOST,
	port: database.PORT,
	user: database.USER,
	password: database.PASSWORD,
	database: database.DATABASE,

	//Pool de conexões
	connectionLimit: database.CONNECTION_LIMIT,
};
