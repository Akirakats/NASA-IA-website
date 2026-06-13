async function fetchWithTimeout(url) {

    const controller = new AbortController();

    const timeoutId = setTimeout(
        () => controller.abort(),
        CONFIG.TIMEOUT
    );

    try {

        const response = await fetch(url, {
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status}`
            );
        }

        return await response.json();

    } finally {
        clearTimeout(timeoutId);
    }
}

async function retry(fn) {

    let error;

    for (let i = 0; i < CONFIG.RETRIES; i++) {

        try {
            return await fn();
        }
        catch (err) {

            error = err;

            await new Promise(resolve =>
                setTimeout(resolve, 1000)
            );
        }
    }

    throw error;
}

async function searchNASA(
    query,
    mediaType,
    page = 1
) {

    const url =
        `${CONFIG.BASE_URL}/search?q=${encodeURIComponent(query)}&media_type=${mediaType}&page=${page}`;

    return retry(() =>
        fetchWithTimeout(url)
    );
}