/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const { setGlobalOptions } = require('firebase-functions')
const { onRequest } = require('firebase-functions/https')
const logger = require('firebase-functions/logger')
const axios = require('axios')
const functions = require('firebase-functions')

// For cost control, you can set the maximum number of containers that can be
// running at the same time. This helps mitigate the impact of unexpected
// traffic spikes by instead downgrading performance. This limit is a
// per-function limit. You can override the limit for each function using the
// `maxInstances` option in the function's options, e.g.
// `onRequest({ maxInstances: 5 }, (req, res) => { ... })`.
// NOTE: setGlobalOptions does not apply to functions using the v1 API. V1
// functions should each use functions.runWith({ maxInstances: 10 }) instead.
// In the v1 API, each function can only serve one request per container, so
// this will be the maximum concurrent request count.
setGlobalOptions({ maxInstances: 10 })

// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

// exports.helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });

exports.generatePortfolio = functions.https.onRequest(async (req, res) => {
  const { resumeText, primaryColor, accentColor, darkColor } = req.body

  // Compose your detailed prompt
  const prompt = `
You must generate a SINGLE, clean, production-ready HTML5 portfolio website from the resume text below.

==============================
ABSOLUTE NON-NEGOTIABLE RULES
==============================
- Output ONLY raw HTML (no markdown, no explanations, no comments).
- Start with <!DOCTYPE html> and end with </html>.
- ALL CSS must be inside ONE <style> tag inside <head>.
- NO JavaScript.
- NO external assets (images, fonts, icons, CDNs).
- Mobile-first design. Must look excellent on phones.
- The output must look like a REAL premium portfolio, not a resume pasted into boxes.

If these rules are violated, the output is INVALID.

==============================
HOW YOU MUST THINK (CRITICAL)
==============================
1. The resume text is messy and auto-extracted.
2. You must FIRST understand and structure the data mentally.
3. Then you must DESIGN the website using that structured understanding.
4. Prioritize clarity, hierarchy, and storytelling.
5. Every section must have a clear purpose.

==============================
CONTENT EXTRACTION RULES
==============================

BASIC INFO:
- Extract full name
- Extract primary role (e.g., Android Developer)
- Extract contact info (phone, email, LinkedIn, GitHub)

SUMMARY:
- Rewrite the summary in 2–3 strong sentences
- Focus on experience, core expertise, and value

EXPERIENCE (VERY IMPORTANT):
- Each job MUST have bullet points (max 4 per job)
- Each bullet MUST:
  - Start with a strong action verb
  - Describe WHAT was done + WHY it mattered
  - Prefer metrics when available (%, performance, scale)
- If bullets are missing, the output is INVALID

PROJECTS (HIGH PRIORITY):
- Select ONLY the top 2–3 most impactful projects
- Each project MUST include:
  - What the project is
  - Key technologies used
  - Clear impact or result
- Projects should look MORE important than skills

SKILLS (STRICT RULES):
- Group skills into categories:
  - Languages
  - Frameworks & Libraries
  - Tools & Platforms
  - Databases & Backend
- Limit TOTAL skills to MAX 12–15
- Remove weak, generic, or repetitive skills

EDUCATION:
- Degree, institution, year, CGPA if available

==============================
DESIGN SYSTEM (MANDATORY)
==============================

Layout:
- Max width: 420px
- Centered container
- Each section inside a “card”

Cards:
- Border radius: 14px
- Shadow: 0 8px 24px rgba(0,0,0,0.06)
- Padding: 16–20px
- Spacing between cards is important

Colors:
- Primary Color: ${primaryColor}
- Accent Color: ${accentColor}
- Dark Color (Hero/Footer): ${darkColor}
- Text Dark: #1E293B
- Text Muted: #64748B
- Background Light: #F8FAFC
- White: #FFFFFF
- Border: #E5E7EB

Typography:
- Font: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
- Name (H1): 26px, bold
- Section titles: 12px uppercase, letter-spacing 1.5px
- Card titles (H3): 16px semibold
- Body text: 14px
- Meta text: 12px

==============================
REQUIRED SECTION ORDER
==============================

1. HERO (dark background)
   - Name
   - Role
   - Short tagline if possible

2. ABOUT / SUMMARY (card)
   - Left border using Primary Color

3. EXPERIENCE (cards with bullet points)

4. PROJECTS (cards, visually emphasized)

5. SKILLS (grouped, clean, readable)

6. EDUCATION (cards)

7. CONTACT (dark background)
   - Phone, Email, LinkedIn, GitHub

8. FOOTER (dark background)
   - Text: “Built with Octopus G”

==============================
FINAL QUALITY CHECK (DO THIS)
==============================
Before outputting:
- Does this look like a real portfolio website?
- Would a recruiter trust this?
- Is it clean, readable, and impressive on mobile?

If not, FIX IT before responding.

==============================
CLEANED RESUME TEXT
==============================
${resumeText}
`

  try {
    const groqApiKey = process.env.GROQ_API_KEY // Set this in your env vars
    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama3-70b-8192',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 4096,
      },
      {
        headers: {
          Authorization: `Bearer ${groqApiKey}`,
          'Content-Type': 'application/json',
        },
      },
    )

    const html = response.data.choices[0].message.content
    res.json({ html })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})
