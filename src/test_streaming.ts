import { DonghubScraper } from './scraper.js';

async function testStreaming() {
    const scraper = new DonghubScraper();
    
    console.log('--- Testing Streaming Link Extraction ---');
    
    // 1. Get latest anime to find a recent episode
    const latest = await scraper.getLatestAnime(1);
    if (latest.length === 0) {
        console.log('No latest anime found.');
        return;
    }

    const firstItem = latest[0];
    const slug = firstItem.slug;
    console.log(`Targeting Episode: ${firstItem.title}`);
    console.log(`Slug: ${slug}`);

    // 2. Get episode detail
    try {
        const epDetail = await scraper.getEpisodeDetail(slug);
        console.log(`\nEpisode Title: ${epDetail.title}`);
        
        if (epDetail.servers.length > 0) {
            console.log('\nFound Streaming Servers:');
            epDetail.servers.forEach((server, index) => {
                console.log(`[${index + 1}] Server: ${server.name}`);
                console.log(`    Type: ${server.type}`);
                console.log(`    Embed URL: ${server.embedUrl}`);
            });
        } else {
            console.log('\nNo streaming servers found. The links might be protected or stored differently for this post.');
        }
    } catch (error) {
        console.error('Error fetching episode detail:', error);
    }
}

testStreaming().catch(console.error);
