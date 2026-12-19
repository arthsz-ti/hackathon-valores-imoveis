import { NextFunction, Request, Response } from "express"
import axios from "axios"

export class GetLocation {
    async handle (
        request: Request,
        response: Response,
        _next: NextFunction
    ) {
        const {lat, lng} = request.query

        try {
            if(lat && lng) {
                const res = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${process.env.GOOGLE_MAPS_API_KEY}`)
                response.status(200).json(res.data)
            } else {
                response.status(404).json({error: "Latitude e/ou Longitude não informada"})
            }
        }catch (err) {
            response.status(500).json({error: err.message})
        }
    }
}