# Identificação de Valores de Mercado de Imóveis — Jundiaí

API desenvolvida em equipe no **Hackathon UniAnchieta**, com desafio proposto pela **Prefeitura de Jundiaí**: estimar o valor de mercado de imóveis da cidade a partir de anúncios e da Planta Genérica de Valores do município.

## O que a API faz

| Rota | Entrada | O que retorna |
|------|---------|---------------|
| `POST /search-imoveis` | `{ "street": "nome da rua" }` | Anúncios da rua e análises: preço médio, preço por m² e preço por m² por número de quartos, banheiros e vagas (com remoção de outliers) |
| `POST /find?codImob=...` | código imobiliário | CEP, rua, número e bairro do lote (GeoJundiaí) |
| `POST /location?lat=...&lng=...` | coordenadas | Endereço via Google Geocoding |
| `POST /get-pv?lat=...&lng=...` | coordenadas | Valor do m² da Planta Genérica de Valores (GeoJundiaí) |

## Tecnologias

TypeScript · Node.js · Express · TypeORM · MySQL/MariaDB · Axios · node-html-parser

## Como rodar

```bash
npm install
cp .env.example .env   # preencha banco e chave do Google Maps
npm run dev
```

A API sobe na porta definida em `PORT` (padrão 8080).

### Banco de dados

A estrutura da tabela está em [`src/database/schema.sql`](src/database/schema.sql). Os dados de anúncios usados no hackathon não fazem parte deste repositório; carregue a tabela `imoveis` com seus próprios dados para testar.

## Equipe e créditos

Projeto feito em equipe no Hackathon UniAnchieta. Repositório original: `s4kai/hackaton-api`. Esta cópia remove arquivos de ambiente e credenciais, e lê a chave do Google Maps da variável `GOOGLE_MAPS_API_KEY`.
