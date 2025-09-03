async function getRandomSlug() {
    try {

        const url = chrome.runtime.getURL('data/slugs.json');
        const response = await fetch(url);
        const data = await response.json();

        const keys = Object.keys(data);

        if (keys.length === 0) {
            console.warn('JSON is empty');
            return null;
        }
        const randomIndex = Math.floor(Math.random() * keys.length);
        const randomKey = keys[randomIndex];
        return data[randomKey];
    } catch (error) {
        console.error('Key selection error:', error);
        return null;
    }
}

(async () => {
    const randomSlug = await getRandomSlug();
    if (randomSlug) {
        window.location.replace(`https://leetcode.com/problems/${randomSlug}`);
    }
})();