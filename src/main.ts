import { Application } from "./app";
import { envSettings } from "./config/env";
import { database } from "./database";

database
	.initialize()
	.then(() => {
		console.log("Conexão com o banco de dados estabelecida");

		const app = new Application();
		const appInstance = app.appInstance;

		if (!envSettings.apiKey) {
			console.warn("API_KEY não definida: qualquer um que alcance a porta pode consultar");
		}

		const port = envSettings.port;

		appInstance.listen(port, () => {
			console.log(`Servidor rodando na porta ${port}`);
		});
	})
	.catch((error) => {
		console.error("Erro ao conectar com o banco de dados", error);
	});

process.on("SIGINT", async () => {
	await database.destroy();

	console.log("Conexão com o banco de dados encerrada");
	process.exit(0);
});
