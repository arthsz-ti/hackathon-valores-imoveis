import { database } from "@/database";
import { Imovel } from "@/models/imovel";
import { Like } from "typeorm";

export class GetImoveisByStreet {
	async execute(street: string): Promise<Imovel[]> {
		// adicionar tratamento da string street

		const imoveisRepository = database.getRepository(Imovel);

		const imoveis = await imoveisRepository.find({
			where: { address: Like(`%${street}%`) },
		});

		return imoveis;
	}
}
