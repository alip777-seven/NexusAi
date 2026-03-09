export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { prompt, gameType, hasSounds, hasScore, hasMobile } = req.body;

  if (!prompt || !gameType) {
    return res.status(400).json({ error: 'Missing prompt or gameType' });
  }

  const systemPrompt = `You are NEXUS, an expert HTML5 game developer. Create a complete, fully playable browser game using HTML5 Canvas and vanilla JavaScript.

REQUIREMENTS:
- Return ONLY pure HTML code with embedded CSS and JavaScript (no markdown, no explanation)
- Game must be immediately playable in an iframe
- Use canvas element for the game
- Style with dark background (#050810) and neon colors (cyan #00f5ff, pink #ff2d78, purple #7c3aff)
- Pixel/retro aesthetic with glowing effects
- Include: start screen, gameplay loop, game over screen, restart ability
${hasScore ? '- Include visible score display on screen' : ''}
${hasMobile ? '- Add touch/mobile controls (touch buttons or swipe)' : ''}
${hasSounds ? '- Add simple Web Audio API sound effects (beeps/tones)' : ''}
- Make it polished and fun
- Game type: ${gameType}
- The game canvas should fill most of the screen (at least 500px wide, 500px tall)
- Add instructions on the start screen

Return ONLY the complete HTML document. No explanation, no markdown backticks.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 8000,
        system: systemPrompt,
        messages: [{ role: 'user', content: `Create a ${gameType} game: ${prompt}` }],
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      return res.status(response.status).json({ error: err.error?.message || 'API error' });
    }

    const data = await response.json();
    let code = data.content.map(b => b.text || '').join('');

    // Strip markdown fences if present
    code = code.replace(/^```html\n?/i, '').replace(/^```\n?/i, '').replace(/\n?```$/i, '').trim();

    return res.status(200).json({ code });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
}
