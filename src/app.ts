import express from "express";
import cors from "cors";
import { ImovelController } from "./controller/imovel";
import { GetCodImob } from "./controller/get-cod-imob";
import { GetLocation } from "./controller/get-location";
import { GetMarketValue } from "./controller/get-market-value";
import { envSettings } from "./config/env";
import { requireApiKey } from "./middleware/api-key";

export class Application {
	private app: express.Application;

	constructor() {
		this.app = express();
		this.setup();
		this.routes();
	}

	private setup() {
		this.app.use(cors({ origin: envSettings.corsOrigins }));
		this.app.use(express.json());
	}

	private routes() {
		this.app.get("/", (req, res) => {
			res.send({ message: "Hello, world!" });
		});

		this.app.use(requireApiKey(envSettings.apiKey));

		this.app.post("/search-imoveis", new ImovelController().handle);

		this.app.post("/find", new GetCodImob().handle)

		this.app.post("/location", new GetLocation().handle)

		this.app.post("/get-pv", new GetMarketValue().handle)
	}

	public get appInstance() {
		return this.app;
	}
}
