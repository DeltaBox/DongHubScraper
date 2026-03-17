import axios from 'axios';
import * as cheerio from 'cheerio';
import { AnimeItem, SeriesDetail, EpisodeDetail, EpisodeItem } from './types.js';

const BASE_URL = 'https://donghub.vip';
const HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
    'Accept-Language': 'en-US,en;q=0.9,id;q=0.8',
    'Referer': BASE_URL,
};

export class DonghubScraper {
    private async fetchHtml(url: string) {
        try {
            const response = await axios.get(url, { headers: HEADERS });
            return response.data;
        } catch (error) {
            console.error(`Error fetching ${url}:`, error);
            throw error;
        }
    }

    async getLatestAnime(page: number = 1): Promise<AnimeItem[]> {
        const url = page === 1 ? `${BASE_URL}/` : `${BASE_URL}/page/${page}/`;
        const html = await this.fetchHtml(url) as string;
        const $ = cheerio.load(html);
        const results: AnimeItem[] = [];

        $('.listupd.normal .bs').each((_, element) => {
            const $el = $(element);
            const title = $el.find('.tt h2').text().trim();
            const url = $el.find('.bsx a').attr('href') || '';
            const slug = url.split('/').filter(Boolean).pop() || '';
            const image = $el.find('img').attr('src') || '';
            const status = $el.find('.epx').text().trim();
            const type = $el.find('.typez').text().trim();
            const sub = $el.find('.sub').length > 0 ? 'Sub' : '';

            results.push({ title, slug, image, status, type, sub, url });
        });

        return results;
    }

    async getSeriesList(page: number = 1): Promise<AnimeItem[]> {
        const url = `${BASE_URL}/anime/?page=${page}&status=&type=&order=update`;
        const html = await this.fetchHtml(url) as string;
        const $ = cheerio.load(html);
        const results: AnimeItem[] = [];

        $('.listupd .bs').each((_, element) => {
            const $el = $(element);
            const title = $el.find('.tt h2').text().trim();
            const url = $el.find('.bsx a').attr('href') || '';
            const slug = url.split('/').filter(Boolean).pop() || '';
            const image = $el.find('img').attr('src') || '';
            const status = $el.find('.epx').text().trim();
            const type = $el.find('.typez').text().trim();
            const sub = $el.find('.sub').length > 0 ? 'Sub' : '';

            results.push({ title, slug, image, status, type, sub, url });
        });

        return results;
    }

    async getSeriesDetail(slug: string): Promise<SeriesDetail> {
        const url = `${BASE_URL}/anime/${slug}/`;
        const html = await this.fetchHtml(url) as string;
        const $ = cheerio.load(html);
        
        const title = $('.entry-title').text().trim();
        const image = $('.thumb img').attr('src') || '';
        const synopsis = $('.entry-content').text().trim();
        const genres: string[] = [];
        $('.genxed a').each((_, el) => {
            genres.push($(el).text().trim());
        });

        const info = $('.spe');
        const status = info.find('span:contains("Status")').text().replace('Status:', '').trim();
        const type = info.find('span:contains("Type")').text().replace('Type:', '').trim();
        const released = info.find('span:contains("Released")').text().replace('Released:', '').trim();
        const author = info.find('span:contains("Author")').text().replace('Author:', '').trim();

        const episodes: EpisodeItem[] = [];
        $('.eplister ul li').each((_, el) => {
            const $el = $(el);
            const epTitle = $el.find('.epl-title').text().trim();
            const epUrl = $el.find('a').attr('href') || '';
            const epSlug = epUrl.split('/').filter(Boolean).pop() || '';
            const epDate = $el.find('.epl-date').text().trim();
            episodes.push({ title: epTitle, slug: epSlug, url: epUrl, date: epDate });
        });

        return { title, image, synopsis, genres, status, type, released, author, episodes };
    }

    async getEpisodeDetail(slug: string): Promise<EpisodeDetail> {
        const url = `${BASE_URL}/${slug}/`;
        const html = await this.fetchHtml(url) as string;
        const $ = cheerio.load(html);

        const title = $('.entry-title').text().trim();
        const servers: { name: string; type: 'embed'; embedUrl: string }[] = [];

        $('select.mirror option').each((_, el) => {
            const $el = $(el);
            const name = $el.text().trim();
            const value = $el.attr('value');
            if (value) {
                try {
                    const decoded = Buffer.from(value, 'base64').toString('utf-8');
                    const iframeMatch = decoded.match(/src="([^"]+)"/);
                    if (iframeMatch) {
                        servers.push({ name, type: 'embed', embedUrl: iframeMatch[1] });
                    }
                } catch (e) {
                    // Ignore decoding errors for non-base64 placeholders
                }
            }
        });

        const prevEpisode = $('.naveps .nvs:contains("Prev") a').attr('href')?.split('/').filter(Boolean).pop();
        const nextEpisode = $('.naveps .nvs:contains("Next") a').attr('href')?.split('/').filter(Boolean).pop();
        const allEpisodes = $('.naveps .nvs:contains("All") a').attr('href')?.split('/').filter(Boolean).pop();

        return { title, servers, prevEpisode, nextEpisode, allEpisodes };
    }

    async search(query: string): Promise<AnimeItem[]> {
        const url = `${BASE_URL}/?s=${encodeURIComponent(query)}`;
        const html = await this.fetchHtml(url) as string;
        const $ = cheerio.load(html);
        const results: AnimeItem[] = [];

        $('.listupd .bs').each((_, element) => {
            const $el = $(element);
            const title = $el.find('.tt h2').text().trim();
            const url = $el.find('.bsx a').attr('href') || '';
            const slug = url.split('/').filter(Boolean).pop() || '';
            const image = $el.find('img').attr('src') || '';
            const status = $el.find('.epx').text().trim();
            const type = $el.find('.typez').text().trim();
            const sub = $el.find('.sub').length > 0 ? 'Sub' : '';

            results.push({ title, slug, image, status, type, sub, url });
        });

        return results;
    }
}
