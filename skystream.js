(function() {
    // Helper to handle fetch and errors
    async function apiFetch(endpoint) {
        const response = await fetch(`${manifest.baseUrl}${endpoint}`);
        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        return await response.json();
    }

    // 1. getHome: Returns categories for the dashboard
    async function getHome(cb) {
        try {
            const data = await apiFetch('/latest');
            const items = data.map(item => ({
                title: item.title,
                url: item.slug,
                image: item.image,
                type: 'tv'
            }));
            
            cb({ 
                success: true, 
                data: { "Latest Updates": items } 
            });
        } catch (error) {
            cb({ success: false, error: error.message });
        }
    }

    // 2. search: Handles user queries
    async function search(query, cb) {
        try {
            const data = await apiFetch(`/search?q=${encodeURIComponent(query)}`);
            const items = data.map(item => ({
                title: item.title,
                url: item.slug,
                image: item.image,
                type: 'tv'
            }));
            
            cb({ success: true, data: items });
        } catch (error) {
            cb({ success: false, error: error.message });
        }
    }

    // 3. load: Fetches full details for a specific item (Series)
    async function load(slug, cb) {
        try {
            const data = await apiFetch(`/series/${slug}`);
            
            cb({ 
                success: true, 
                data: {
                    title: data.title,
                    image: data.image,
                    description: data.synopsis,
                    episodes: data.episodes.map(ep => ({
                        title: ep.title,
                        url: ep.slug
                    }))
                } 
            });
        } catch (error) {
            cb({ success: false, error: error.message });
        }
    }

    // 4. loadStreams: Provides playable video links (Episode)
    async function loadStreams(slug, cb) {
        try {
            const data = await apiFetch(`/episode/${slug}`);
            
            const streams = data.servers.map(server => ({
                name: server.name,
                url: server.embedUrl,
                type: 'embed'
            }));
            
            cb({ success: true, data: streams });
        } catch (error) {
            cb({ success: false, error: error.message });
        }
    }

    // Export to SkyStream
    globalThis.getHome = getHome;
    globalThis.search = search;
    globalThis.load = load;
    globalThis.loadStreams = loadStreams;
})();
