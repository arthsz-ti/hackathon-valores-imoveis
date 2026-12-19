import axios from "axios"
import {NextFunction, Request, Response} from "express"
import { GetPricePerMeter } from "@/service/get-price-per-meter"

export class GetMarketValue {
    async handle(
        request: Request,
        response: Response,
        _next: NextFunction
    ) {
        let {lat, lng} = request.query

        const test = "26.578048928997074"

        console.log(test.replace(/^(\d{7})(\d+)/, "$1.$2"))
        lng = lng.toString().replace(/^(\d{7})(\d+)/, "$1.$2")

        console.log(lng)

        try {
            if(lat && lng) {
                const res = await axios.get(`https://geo.jundiai.sp.gov.br/geojundiai/getPgv.jsp?lat=${lat}&lng=${lng}`)
                const marketValueInfo = await new GetPricePerMeter().execute(res.data)
                
                if(marketValueInfo.length > 0) {
                    response.status(200).json({marketValueInfo})
                }else {
                    response.status(200).json({message: "Não foi possível encontrar valor de mercado na área informada"})
                }

                
            } else {
                response.status(404).json({error: "Código imobiliário não informado"})
            }
        }catch (err) {
            response.status(500).json({error: err.message})
        }
    }
}