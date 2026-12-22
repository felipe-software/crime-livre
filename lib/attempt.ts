export async function attempt(action: () => Promise<void>, onError?: () => void) {
    try {
        await action()
    } catch (error) {
        console.error(error)
        onError?.()
    }
}
