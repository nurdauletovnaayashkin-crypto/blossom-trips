# BlossomTrips
A web application for managing tours abroad.

**Team:** Rakhymbay Ayazhan, Bazarkul Balnur

## Install and run
Requires Node.js 20 or newer.
```bash
cd server
npm ci
npm run dev
```
Open http://localhost:3000. `npm start` runs without watching; `PORT` changes the port.

## Endpoints
| Method | Path | Request body | Success | Errors |
|---|---|---|---|---|
| GET | /api/tours?search=&limit= | none | 200 | 400, 500 |
| GET | /api/tours/:id | none | 200 | 400, 404, 500 |
| POST | /api/tours | title, country, price, days | 201 | 400, 500 |
| PUT | /api/tours/:id | title, country, price, days | 200 | 400, 404, 500 |
| DELETE | /api/tours/:id | none | 204 | 400, 404, 500 |

## Folder structure
- `src/controllers/` - read the request, call the model, send one response
- `src/routes/` - connect URLs to middleware and controllers
- `src/models/` - the data array and the functions that use it
- `src/middleware/` - logger, id check, validation, 404 and error handlers
- `../client/` - the web page, served with `express.static`

## Example
```bash
curl -X POST http://localhost:3000/api/tours -H "Content-Type: application/json" \
  -d '{"title":"Roman Holiday","country":"Italy","price":1500,"days":6}'
```
Response (`201 Created`):
```json
{"id":3,"title":"Roman Holiday","country":"Italy","price":1500,"days":6}
```
