import { databaseConfig } from "@/config/database";
import { DataSource } from "typeorm";
export const database = new DataSource({
	type: "mysql",
	host: databaseConfig.host,
	port: databaseConfig.port,
	username: databaseConfig.user,
	password: databaseConfig.password,
	database: databaseConfig.database,

	poolSize: databaseConfig.connectionLimit,
	entities: ["src/models/**/*.ts"],
});
