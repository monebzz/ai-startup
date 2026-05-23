import * as cheerio from 'cheerio'

/**
 * Ensures URL starts with http:// or https://, defaulting to https://
 */
function cleanAndNormalizeUrl(url: string): string {
  const trimmed = url.trim()
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed
  }
  return `https://${trimmed}`
}

/**
 * Scrapes using Firecrawl (Primary)
 */
async function scrapeWithFirecrawl(url: string): Promise<string> {
  const apiKey = process.env.FIRECRAWL_API_KEY
  if (!apiKey || apiKey === 'fc-YOUR_API_KEY_HERE') {
    throw new Error('Firecrawl API Key is not configured')
  }

  console.log(`[SCRAPER] [Firecrawl] Scraping ${url}...`)
  
  const response = await fetch('https://api.firecrawl.dev/v1/scrape', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      url: url,
      formats: ['markdown'],
    }),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Firecrawl API error (${response.status}): ${errorText}`)
  }

  const data = await response.json()
  if (!data.success || !data.data || !data.data.markdown) {
    throw new Error('Firecrawl returned unsuccessful status or empty markdown')
  }

  console.log(`[SCRAPER] [Firecrawl] Success! Scraped ${data.data.markdown.length} characters.`)
  return data.data.markdown
}

/**
 * Scrapes using Jina Reader (Secondary Fallback)
 */
async function scrapeWithJina(url: string): Promise<string> {
  console.log(`[SCRAPER] [Jina] Scraping ${url}...`)
  
  const jinaUrl = `https://r.jina.ai/${url}`
  const response = await fetch(jinaUrl, {
    headers: { Accept: 'text/plain' },
  })

  if (!response.ok) {
    throw new Error(`Jina Reader failed with status ${response.status}`)
  }

  const text = await response.text()
  if (!text || text.trim().length === 0) {
    throw new Error('Jina Reader returned empty content')
  }

  console.log(`[SCRAPER] [Jina] Success! Scraped ${text.length} characters.`)
  return text
}

/**
 * Scrapes using Cheerio (Last Resort Fallback)
 */
async function scrapeWithCheerio(url: string): Promise<string> {
  console.log(`[SCRAPER] [Cheerio] Scraping ${url}...`)

  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.5',
    },
  })

  if (!response.ok) {
    throw new Error(`Cheerio fetch failed with status ${response.status}`)
  }

  const html = await response.text()
  const $ = cheerio.load(html)

  // Strip useless elements to clean up text content
  $('script, style, nav, footer, iframe, noscript, header, svg, link, form').remove()

  const textContent: string[] = []
  
  // Extract text from main content tags
  $('h1, h2, h3, h4, h5, h6, p, li, td, span').each((_, element) => {
    const text = $(element).text().replace(/\s+/g, ' ').trim()
    if (text && text.length > 5) {
      textContent.push(text)
    }
  })

  const fullText = textContent.join('\n')
  if (!fullText.trim()) {
    throw new Error('Cheerio extracted no meaningful text content')
  }

  console.log(`[SCRAPER] [Cheerio] Success! Scraped ${fullText.length} characters.`)
  return fullText
}

/**
 * Main scrapeWebsite function trying Firecrawl first, then Jina, then Cheerio
 */
export async function scrapeWebsite(url: string): Promise<string> {
  const cleanUrl = cleanAndNormalizeUrl(url)
  const errors: string[] = []

  // 1. Try Firecrawl
  try {
    const firecrawlResult = await scrapeWithFirecrawl(cleanUrl)
    return firecrawlResult.slice(0, 4000)
  } catch (err: any) {
    const errorMsg = err?.message || String(err)
    console.warn(`[SCRAPER] [Firecrawl] Failed: ${errorMsg}`)
    errors.push(`Firecrawl: ${errorMsg}`)
  }

  // 2. Try Jina
  try {
    const jinaResult = await scrapeWithJina(cleanUrl)
    return jinaResult.slice(0, 4000)
  } catch (err: any) {
    const errorMsg = err?.message || String(err)
    console.warn(`[SCRAPER] [Jina] Failed: ${errorMsg}`)
    errors.push(`Jina: ${errorMsg}`)
  }

  // 3. Try Cheerio
  try {
    const cheerioResult = await scrapeWithCheerio(cleanUrl)
    return cheerioResult.slice(0, 4000)
  } catch (err: any) {
    const errorMsg = err?.message || String(err)
    console.error(`[SCRAPER] [Cheerio] Failed: ${errorMsg}`)
    errors.push(`Cheerio: ${errorMsg}`)
  }

  // If all scraper engines failed
  throw new Error(`All scraping methods failed. Details:\n- ${errors.join('\n- ')}`)
}

