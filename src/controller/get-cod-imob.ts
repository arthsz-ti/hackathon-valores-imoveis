import type { NextFunction, Request, Response } from "express"
import axios from "axios"
import { isNumeric } from "@/utils/validation"
import { GetAddressInfo } from "@/service/get-address-info"


export class GetCodImob {
    async handle (
        request: Request,
        response: Response,
        _next: NextFunction
    ) {
        const { codImob } = request.query

        try {
            if(isNumeric(codImob)) {
                const res = await axios.get(`https://geo.jundiai.sp.gov.br/geojundiai/infocfImob.jsp?codlote=${codImob}`)                
                const addressInfo = await new GetAddressInfo().execute(res.data)
                response.status(200).json({addressInfo: {
                    cep: addressInfo.cep.replace("\n", ""),
                    streetName: addressInfo.streetName.replace("\n", ""),
                    streetNumber: addressInfo.streetNumber.replace("\n", ""),
                    district: addressInfo.district.replace("\n", ""),
                }})
            } else {
                response.status(404).json({error: "Código imobiliário não informado"})
            }
        } catch(err) {
            console.error("Falha no GeoJundiaí", err)
            response.status(502).json({error: "Não foi possível consultar o GeoJundiaí"})
        }
    }
}
    