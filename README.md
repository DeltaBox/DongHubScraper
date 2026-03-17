# Donghub API Scraper

A simple TypeScript + Express API that scrapes anime data from `donghub.vip`.

## Features

- Latest anime list
- Full anime/series list
- Series detail (metadata + episodes)
- Episode detail (streaming server iframe links)
- Search endpoint

## Tech Stack

- Node.js
- TypeScript
- Express
- Axios
- Cheerio

## Project Structure

```text
src/
  index.ts            # Express API server
  scraper.ts          # Scraper implementation
  types.ts            # TypeScript interfaces
  test.ts             # Basic scraper test script
  test_streaming.ts   # Streaming server extraction test
```

## Installation

```bash
npm install
```

## Run

```bash
npm run start
```

Default server URL: `http://localhost:3000`

Port can be changed with:

```bash
PORT=4000 npm run start
```

## API Endpoints

### `GET /`

Returns API name and available endpoints.

### `GET /latest/:page?`

Get latest anime updates.

- `page` (optional, default `1`)

### `GET /anime/:page?`

Get series/anime listing.

- `page` (optional, default `1`)

### `GET /series/:slug`

Get series detail and episode list.

- `slug` required

### `GET /episode/:slug`

Get episode detail and extracted streaming servers.

- `slug` required

### `GET /search?q=query`

Search anime by keyword.

- `q` required query parameter

## Example Requests

```bash
curl "http://localhost:3000/latest"
curl "http://localhost:3000/latest/2"
curl "http://localhost:3000/anime/1"
curl "http://localhost:3000/series/one-piece-sub-indo"
curl "http://localhost:3000/episode/one-piece-episode-1100-sub-indo"
curl "http://localhost:3000/search?q=one%20piece"
```

## Response Shapes

### AnimeItem

```json
{
  "title": "string",
  "slug": "string",
  "image": "string",
  "status": "string",
  "type": "string",
  "sub": "string",
  "url": "string"
}
```

### SeriesDetail

```json
{
  "title": "string",
  "image": "string",
  "synopsis": "string",
  "genres": ["string"],
  "status": "string",
  "type": "string",
  "released": "string",
  "author": "string",
  "episodes": [
    {
      "title": "string",
      "slug": "string",
      "url": "string",
      "date": "string"
    }
  ]
}
```

### EpisodeDetail

```json
{
  "title": "string",
  "servers": [
    {
      "name": "string",
      "iframe": "string"
    }
  ],
  "prevEpisode": "string",
  "nextEpisode": "string",
  "allEpisodes": "string"
}
```

## Notes

- This project depends on the target website structure. If selectors change, scraper updates are required.
- Use responsibly and respect the target site's Terms of Service.
