import { NextFunction, Request, Response } from "express"
import axios from "axios"
import { isNumeric } from "@/utils/validation"

export class GetLocation {
    async handle (
        request: Request,
        response: Response,
        _next: NextFunction
    ) {
        const {lat, lng} = request.query

        try {
            if(isNumeric(lat) && isNumeric(lng)) {
                const res = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${process.env.GOOGLE_MAPS_API_KEY}`)
                response.status(200).json(res.data)
            } else {
                response.status(404).json({error: "Latitude e/ou Longitude não informada"})
            }
        }catch (err) {
            // err traz o endereço da chamada, com a chave do Google: não registrar nem devolver
            console.error("Falha no Google Geocoding", err.response?.status)
            response.status(502).json({error: "Não foi possível consultar o endereço"})
        }
    }
}