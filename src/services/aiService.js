import axios from 'axios'

const AI_TOKEN = import.meta.env.VITE_AI_TOKEN

// Smart mock responses when no API key
const MOCK_RESPONSES = [
  "🚀 SpaceScope AI here! I can help you explore the cosmos. Ask me about the ISS, space missions, or the latest news!",
  "🌌 The International Space Station orbits Earth at ~408 km altitude and travels at 7.66 km/s — completing an orbit every 90 minutes!",
  "🪐 Did you know? The James Webb Space Telescope can see galaxies formed just 100 million years after the Big Bang.",
  "⭐ Our solar system is located in the Orion Arm of the Milky Way galaxy, about 26,000 light-years from the galactic center.",
  "🛸 NASA's Artemis program aims to return humans to the Moon by 2026 and use it as a stepping stone for Mars missions.",
  "🔭 The observable universe is approximately 93 billion light-years in diameter, containing over 2 trillion galaxies.",
  "🌠 Neutron stars are incredibly dense — a teaspoon of neutron star material would weigh about 4 billion tonnes on Earth!",
  "💫 Black holes don't actually 'suck' — they warp spacetime so severely that even light cannot escape past the event horizon.",
]

let mockIdx = 0

export async function sendChatMessage(messages) {
  if (!AI_TOKEN) {
    // Return a mock response with a small delay for realism
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 800))
    const response = MOCK_RESPONSES[mockIdx % MOCK_RESPONSES.length]
    mockIdx++
    return response
  }

  // Groq API (OpenAI-compatible)
  const { data } = await axios.post(
    'https://api.groq.com/openai/v1/chat/completions',
    {
      model: 'llama3-8b-8192',
      messages: [
        {
          role: 'system',
          content:
            'You are SpaceScope AI, an expert space assistant. Answer concisely and accurately about space, astronomy, NASA missions, ISS, and related topics. Use emojis to make responses engaging.',
        },
        ...messages,
      ],
      max_tokens: 512,
    },
    {
      headers: {
        Authorization: `Bearer ${AI_TOKEN}`,
        'Content-Type': 'application/json',
      },
    }
  )
  return data.choices[0].message.content
}
