export async function scrapeWebsite(url: string): Promise<string> {
  // Ensure URL has https://
  const cleanUrl = url.startsWith('http') ? url : `https://${url}`
  const jinaUrl = `https://r.jina.ai/${cleanUrl}`

  const response = await fetch(jinaUrl, {
    headers: { Accept: 'text/plain' },
  })

  if (!response.ok) throw new Error('Failed to scrape website')

  const text = await response.text()
  // Return first 3000 chars to stay within token limits
  return text.slice(0, 3000)
}
