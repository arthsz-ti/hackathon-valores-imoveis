import parse from "node-html-parser"

export class GetAddressInfo {
    async execute(html: string) {
        const document = await parse(html)
        const cep = await document.querySelectorAll("td")[7].textContent
        const streetName = await document.querySelectorAll("td")[9].textContent
        const streetNumber = await document.querySelectorAll("td")[11].textContent
        const district = await document.querySelectorAll("td")[15].textContent
        
        return {
            cep: cep,
            streetName: streetName,
            streetNumber: streetNumber,
            district: district
        }
    }
}