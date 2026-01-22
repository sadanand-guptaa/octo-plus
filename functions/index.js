const { onRequest } = require('firebase-functions/v2/https')
const fetch = require('node-fetch')

exports.extractResumeData = onRequest(
  {
    region: 'us-central1',
    timeoutSeconds: 120, // Increased timeout for better processing
    cors: true,
  },
  async (req, res) => {
    try {
      let resumeText = req.body.resumeText
      const primaryColor = req.body.primaryColor || '#1F5EFF'
      const accentColor = req.body.accentColor || '#3B82F6'
      const darkColor = req.body.darkColor || '#0F172A'

      if (!resumeText || resumeText.length < 100) {
        return res.status(400).json({ error: 'Invalid or insufficient resume text provided.' })
      }

      // =================================================================
      // NEW: Pre-processing step to clean the extracted resume text
      // =================================================================
      resumeText = resumeText
        .replace(/Transformed By Uplers/gi, '') // Remove junk text
        .replace(/●/g, '- ') // Standardize bullet points
        .replace(/\s*\n\s*/g, '\n') // Remove excess whitespace and blank lines
        .trim()
      // =================================================================

      const GROQ_API_KEY = process.env.GROQ_API_KEY
      if (!GROQ_API_KEY) {
        return res.status(500).json({ error: 'Server configuration error: Missing GROQ_API_KEY' })
      }

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          temperature: 0.1, // Lower temperature for more consistent results
          max_tokens: 4096,
          messages: [
            {
              role: 'system',
              content: `
You are an expert-level Senior UI Engineer tasked with creating a premium, single-page portfolio website from potentially messy resume text.
Your output must be a SINGLE, clean, valid, production-ready HTML file.

ABSOLUTE RULES (NON-NEGOTIABLE):
- You ONLY output HTML. No explanations, no markdown, no comments.
- Start with <!DOCTYPE html> and end with </html>.
- ALL CSS must be inside a single <style> tag in the <head>.
- NO JavaScript.
- NO external assets (images, fonts, etc.).
- The design must be mobile-first and professional.
- STRICTLY adhere to the provided design system and color palette.
                `,
            },
            {
              role: 'user',
              content: `
Generate a premium HTML portfolio website based on the resume data below.

**IMPORTANT INSTRUCTIONS:**
1.  **Interpret Messy Data:** The resume text was extracted automatically and may be unstructured. Intelligently identify sections like "Professional Summary," "Experience," "Skills," "Projects," and "Education." If a section is missing, omit it.
2.  **Rewrite for Clarity:** Do NOT just copy-paste. Rewrite content to be concise and professional. Use short, impactful bullet points (max 4 per job).
3.  **Create a Projects Section:** Actively look for a "Projects" section in the resume data and create dedicated cards for 3-4 of the most important projects. If no projects are explicitly listed, do not create this section.
4.  **Adhere to Design System:** You MUST use the provided design system. Every section must be a 'card' with the specified padding, border-radius, and shadow.

**DESIGN SYSTEM & COLOR PALETTE:**
- Container Max Width: 420px
- Card Border Radius: 14px
- Card Shadow: 0 8px 24px rgba(0,0,0,0.06)
- Primary Color: ${primaryColor}
- Accent Color: ${accentColor}
- Dark Color (for hero/footer): ${darkColor}
- Text Dark: #1E293B
- Text Muted: #64748B
- Light Background: #F8FAFC
- White: #FFFFFF
- Border: #E5E7EB

**TYPOGRAPHY:**
- Font: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
- Name (H1): 26px bold
- Section Title: 12px uppercase, letter-spacing: 1.5px, font-weight: 600
- Card Title (H3): 16px semibold
- Body Text (p, li): 14px
- Meta Text (dates, location): 12px

**REQUIRED SECTIONS (in this order):**
1.  **Hero:** Dark background (${darkColor}). Name in white, role in muted text.
2.  **About/Summary:** A short summary inside a card, with a left border in the primary color (${primaryColor}).
3.  **Experience:** Each job in its own card. Use primary color for accents.
4.  **Skills:** Display skills as pills. Pill background should be ${primaryColor} at 10% opacity.
5.  **Projects:** Each project in its own card.
6.  **Education:** Each degree in its own card.
7.  **Contact:** Use a dark background matching the hero (${darkColor}).
8.  **Footer:** Dark background, with the text "Built with Octopus G".

**CLEANED RESUME DATA:**
${resumeText}
                `,
            },
          ],
        }),
      })

      if (!response.ok) {
        const errorBody = await response.text()
        console.error('Groq API Error:', errorBody)
        return res
          .status(response.status)
          .json({ error: `Groq API responded with status ${response.status}` })
      }

      const data = await response.json()
      let html = data?.choices?.[0]?.message?.content || ''

      html = html
        .replace(/```html/gi, '')
        .replace(/```/g, '')
        .trim()

      if (!html.toLowerCase().startsWith('<!doctype html')) {
        console.error('Invalid HTML output from AI:', html)
        return res
          .status(500)
          .json({ error: 'AI failed to generate valid HTML. Please try again.' })
      }

      return res.status(200).json({ html })
    } catch (e) {
      console.error('Cloud Function Error:', e)
      return res.status(500).json({ error: e.message })
    }
  },
)
