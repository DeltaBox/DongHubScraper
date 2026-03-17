import express, { Request, Response } from 'express';
import { DonghubScraper } from './scraper.js';

const app = express();
const port = process.env.PORT || 3000;
const scraper = new DonghubScraper();

app.get('/', (req: Request, res: Response) => {
    res.json({
        name: 'Donghub API',
        endpoints: [
            '/latest',
            '/latest/:page',
            '/anime',
            '/anime/:page',
            '/series/:slug',
            '/episode/:slug',
            '/search?q=query'
        ]
    });
});

async function handleLatest(req: Request, res: Response) {
    try {
        const pageStr = req.params.page as string;
        const page = parseInt(pageStr) || 1;
        const data = await scraper.getLatestAnime(page);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch latest anime' });
    }
}

async function handleAnime(req: Request, res: Response) {
    try {
        const pageStr = req.params.page as string;
        const page = parseInt(pageStr) || 1;
        const data = await scraper.getSeriesList(page);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch series list' });
    }
}

app.get('/latest', handleLatest);
app.get('/latest/:page', handleLatest);
app.get('/anime', handleAnime);
app.get('/anime/:page', handleAnime);

app.get('/series/:slug', async (req: Request, res: Response) => {
    try {
        const slug = req.params.slug as string;
        const data = await scraper.getSeriesDetail(slug);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch series detail' });
    }
});

app.get('/episode/:slug', async (req: Request, res: Response) => {
    try {
        const slug = req.params.slug as string;
        const data = await scraper.getEpisodeDetail(slug);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch episode detail' });
    }
});

app.get('/search', async (req: Request, res: Response) => {
    try {
        const query = req.query.q as string;
        if (!query) {
            return res.status(400).json({ error: 'Query parameter q is required' });
        }
        const data = await scraper.search(query);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to perform search' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
