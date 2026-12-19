import parse from "node-html-parser"

export class GetPricePerMeter {
    async execute(html: string) {
        const pvInfo = []
        const document = await parse(html)
        const tableElements = await document.querySelectorAll("tr")

        for(let i = 2; i < tableElements.length; i++) {
            const tds = tableElements[i].querySelectorAll("td")

            pvInfo.push({
                codAddress: tds[0].text,
                address: tds[1].text,
                vum2t: tds[2].text == "b" ? "-" : tds[2].text,
            })
        }

        return pvInfo
    }
}