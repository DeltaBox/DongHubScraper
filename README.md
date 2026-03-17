# Donghub API Scraper

A simple TypeScript + Express API that scrapes anime data from `donghub.vip`.

## Features

- Latest anime list
- Full anime/series list
- Series detail (metadata + episodes)
- Episode detail (streaming server embed links)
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

### `GET /latest` and `GET /latest/:page`

Get latest anime updates.

- `page` (optional, default `1`)

### `GET /anime` and `GET /anime/:page`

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
curl "http://localhost:3000/search?q=divine"
curl "http://localhost:3000/series/shrouding-the-heavens"
curl "http://localhost:3000/episode/shrouding-the-heavens-episode-153-subtitle-indonesia"
```

## Example JSON Results

Tested from live responses on 2026-03-18.

### `GET /latest`

```json
[
  {
    "title": "Shrouding the Heavens Episode 153 Subtitle Indonesia",
    "slug": "shrouding-the-heavens-episode-153-subtitle-indonesia",
    "image": "https://donghub.vip/wp-content/uploads/2025/02/Shrounding-the-Heavens.jpg",
    "status": "",
    "type": "",
    "sub": "",
    "url": "https://donghub.vip/shrouding-the-heavens-episode-153-subtitle-indonesia/"
  }
]
```

### `GET /search?q=divine`

```json
[
  {
    "title": "Divine Manifestation",
    "slug": "divine-manifestation",
    "image": "https://donghub.vip/wp-content/uploads/2025/10/Divine-Manifestation.png",
    "status": "Ongoing",
    "type": "ONA",
    "sub": "",
    "url": "https://donghub.vip/divine-manifestation/"
  }
]
```

### `GET /series/shrouding-the-heavens`

```json
{
  "title": "Shrouding The Heavens",
  "image": "https://donghub.vip/wp-content/uploads/2025/02/Shrounding-the-Heavens.jpg",
  "synopsis": "Shrouding The Heavens Eng...",
  "genres": ["Action", "Adventure", "Fantasy"],
  "status": "Ongoing",
  "type": "ONA",
  "released": "Feb 12, 2025Released on: Februari 12, 2025",
  "author": "",
  "episodes": [
    {
      "title": "Shrouding the Heavens Episode 153 Subtitle Indonesia",
      "slug": "shrouding-the-heavens-episode-153-subtitle-indonesia",
      "url": "https://donghub.vip/shrouding-the-heavens-episode-153-subtitle-indonesia/",
      "date": "Maret 17, 2026"
    }
  ]
}
```

### `GET /episode/shrouding-the-heavens-episode-153-subtitle-indonesia`

```json
{
  "title": "Shrouding the Heavens Episode 153 Subtitle Indonesia",
  "servers": [
    {
      "name": "Dailymotion",
      "type": "embed",
      "embedUrl": "https://geo.dailymotion.com/player/xid0t.html?video=k29DqC4qCoeT1BFawAG"
    },
    {
      "name": "Odysee",
      "type": "embed",
      "embedUrl": "https://ok.ru/videoembed/12655712471730"
    },
    {
      "name": "Mega",
      "type": "embed",
      "embedUrl": "https://mega.nz/embed/OjolEZSA#LQIb6gbvh1UEAM8Q_IVcRWbVe4s90XTUbYbD6U4TkL0"
    }
  ],
  "prevEpisode": "shrouding-the-heavens-episode-152-subtitle-indonesia",
  "allEpisodes": "shrouding-the-heavens"
}
```

### `GET /` (root)

```json
{
  "name": "Donghub API",
  "endpoints": [
    "/latest",
    "/latest/:page",
    "/anime",
    "/anime/:page",
    "/series/:slug",
    "/episode/:slug",
    "/search?q=query"
  ]
}
```

## Type Shapes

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
      "type": "embed",
      "embedUrl": "string"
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

## License

MIT
