import Groq from 'groq-sdk'

let _groq: Groq | null = null

function getGroq(): Groq {
  if (!_groq) {
    _groq = new Groq({ apiKey: process.env.GROQ_API_KEY })
  }
  return _groq
}

export async function generateColdEmail(
  scrapedContent: string,
  offer: string,
  tone: 'friendly' | 'professional' | 'direct'
): Promise<{ subject: string; body: string }> {
  const client = getGroq()

  const toneGuide = {
    friendly: 'warm, conversational, and approachable',
    professional: 'formal, respectful, and business-like',
    direct: 'concise, straight to the point, no fluff',
  }

  const prompt = `
You are an expert cold email copywriter. Based on the prospect's website 
content below, write a hyper-personalized cold email.

PROSPECT WEBSITE CONTENT:
${scrapedContent}

MY OFFER:
${offer}

TONE: ${toneGuide[tone]}

RULES:
- Reference something SPECIFIC from their website (product, team, recent work, values)
- Subject line: under 8 words, curiosity-driven, no clickbait
- Email body: under 120 words, no fluff
- NO "I hope this finds you well"
- NO generic openers
- End with a soft CTA (not pushy)
- Sound like a human wrote it

Respond ONLY in this exact JSON format, no extra text:
{
  "subject": "your subject line here",
  "body": "your email body here"
}
`

  const chatCompletion = await client.chat.completions.create({
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
    model: 'llama-3.3-70b-versatile',
    // Force a JSON output response
    response_format: { type: 'json_object' },
    temperature: 0.7,
  })

  const text = chatCompletion.choices[0]?.message?.content || '{}'
  return JSON.parse(text.trim())
}
