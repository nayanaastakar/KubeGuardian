const storage = {};
if (typeof globalThis.localStorage === 'undefined' || !globalThis.localStorage.setItem) {
    globalThis.localStorage = {
        getItem: (key) => storage[key] ?? null,
        setItem: (key, value) => { storage[key] = String(value); },
        removeItem: (key) => { delete storage[key]; },
        clear: () => {
            for (const k in storage)
                delete storage[k];
        },
        length: Object.keys(storage).length,
        key: (i) => Object.keys(storage)[i] || null
    };
}
