import { DonghubScraper } from './scraper.js';

async function test() {
    const scraper = new DonghubScraper();
    
    console.log('Testing getLatestAnime...');
    const latest = await scraper.getLatestAnime(1);
    console.log('Latest Anime:', latest.length, 'items');
    if (latest.length > 0 && latest[0]) {
        console.log('First item:', latest[0].title);
    }

    console.log('\nTesting getSeriesList...');
    const series = await scraper.getSeriesList(1);
    console.log('Series List:', series.length, 'items');
    if (series.length > 0 && series[0]) {
        console.log('First item:', series[0].title);
    }

    if (series.length > 0 && series[0]) {
        const slug = series[0].slug;
        console.log(`\nTesting getSeriesDetail for slug: ${slug}...`);
        const detail = await scraper.getSeriesDetail(slug);
        console.log('Series Detail:', detail.title);
        console.log('Genres:', detail.genres.join(', '));
        console.log('Episodes:', detail.episodes.length);

        if (detail.episodes.length > 0 && detail.episodes[0]) {
            const epSlug = detail.episodes[0].slug;
            console.log(`\nTesting getEpisodeDetail for slug: ${epSlug}...`);
            const epDetail = await scraper.getEpisodeDetail(epSlug);
            console.log('Episode Title:', epDetail.title);
            console.log('Servers:', epDetail.servers.map(s => s.name).join(', '));
        }
    }

    console.log('\nTesting search for "Divine"...');
    const searchResults = await scraper.search('Divine');
    console.log('Search Results:', searchResults.length, 'items');
}

test().catch(console.error);
