export const assetUrl = (path) => {
    return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}