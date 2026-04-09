export default function Head() {
    const host = typeof window !== 'undefined' ? window.location.host : 'default'

    const faviconUrl = `/api/favicon?host=${host}&v=1`

    return (
        <>
            <link rel="icon" href={faviconUrl} />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
        </>
    )
}