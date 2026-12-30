import axios from "axios"
import {NextFunction, Request, Response} from "express"
import { isNumeric } from "@/utils/validation"
import { GetPricePerMeter } from "@/service/get-price-per-meter"

export class GetMarketValue {
    async handle(
        request: Request,
        response: Response,
        _next: NextFunction
    ) {
        const {lat, lng: rawLng} = request.query

        if(!isNumeric(lat) || !isNumeric(rawLng)) {
            response.status(400).json({error: "Latitude e/ou Longitude não informada"})
            return
        }

        const lng = rawLng.replace(/^(\d{7})(\d+)/, "$1.$2")

        try {
            const res = await axios.get(`https://geo.jundiai.sp.gov.br/geojundiai/getPgv.jsp?lat=${lat}&lng=${lng}`)
            const marketValueInfo = await new GetPricePerMeter().execute(res.data)

            if(marketValueInfo.length > 0) {
                response.status(200).json({marketValueInfo})
            } else {
                response.status(200).json({message: "Não foi possível encontrar valor de mercado na área informada"})
            }
        }catch (err) {
            console.error("Falha no GeoJundiaí", err)
            response.status(502).json({error: "Não foi possível consultar o GeoJundiaí"})
        }
    }
}