export function memoize<Key, Value>(load: (key: Key) => Promise<Value>, limit = Infinity) {
    const cache = new Map<Key, Promise<Value>>()
    return (key: Key): Promise<Value> => {
        const cached = cache.get(key)
        if (cached) return cached
        const [oldest] = cache.keys()
        if (cache.size >= limit) cache.delete(oldest)
        const pending = load(key)
        cache.set(key, pending)
        pending.catch(() => cache.delete(key))
        return pending
    }
}
