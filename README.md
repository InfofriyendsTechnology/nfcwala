cat > /home/claude/NFCWala_Brand_Guide.md << 'EOF'
# NFCWala — Complete Brand & Prompt Engineering Guide
> Version 1.0 | Created by Yash Babariya | nfcwala.in

---

## 1. WHAT IS NFCWALA?

**NFCWala** is an AI-powered NFC Google Review Card product built by **Yash Babariya** — MERN Stack Developer & Founder, based in **Surat, Gujarat, India**.

| Detail | Info |
|---|---|
| Website | nfcwala.in |
| Phone | +91 94263 30396 |
| LinkedIn | linkedin.com/in/founderyash |
| Instagram | @nfcwala |
| City | Surat, Gujarat, India |

### How It Works:
```
Customer taps NFC card
        ↓
AI generates review automatically
        ↓
Customer copies & posts on Google
        ↓
Business gets 5 star review
```

### Products:
- NFC Google Review Card (physical card)
- Counter Standy (Google Pay style)
- AI Review Generation System
- QR Code Review System

### Tagline:
> **"Tap. Connect. Impress."**

### Key USPs:
- Buy once — use forever
- Unlimited reviews — lifetime
- Zero extra charges
- No typing needed
- AI powered
- Works instantly

---

## 2. NFCWALA BRAND THEME

### Primary Color Palette:

```css
/* Silver Metallic Gradient — MAIN BACKGROUND */
background: linear-gradient(135deg, #ffffff 0%, #e9ecef 30%, #adb5bd 70%, #6c757d 100%);

/* Text Colors */
--text-primary: #0a0a0a;
--text-secondary: #555555;
--text-muted: rgba(0,0,0,0.45);

/* UI Elements */
--bottom-strip: #0a0a0a;
--strip-text: #ffffff;
--pill-border: rgba(0,0,0,0.2);
--divider: rgba(0,0,0,0.1);
--dot-grid: rgba(0,0,0,0.04);

/* Panel/Card */
--panel-bg: rgba(255,255,255,0.7);
--panel-border: rgba(0,0,0,0.08);
```

### Color Values Quick Reference:

| Element | Color |
|---|---|
| Background Start | #ffffff |
| Background Mid | #e9ecef → #adb5bd |
| Background End | #6c757d |
| Primary Text | #0a0a0a |
| Secondary Text | #555555 |
| Bottom Strip | #0a0a0a |
| Strip Text | #ffffff |

### Typography:

| Use | Font | Weight |
|---|---|---|
| Headlines | Syne | ExtraBold 800 |
| Body | Space Grotesk | Regular / Medium |
| Monospace | JetBrains Mono | Regular |
| Bold Display | Bebas Neue | Regular (it's already bold) |

### Design Rules — STRICT:

```
✅ 0px border radius everywhere — sharp corners always
✅ Bottom strip always #0a0a0a — straight top edge — NO curves
✅ Logo: height fixed, width AUTO — never stretch or compress
✅ Silver metallic — NOT grayscale — warm silver tone
✅ Dot grid texture 3-4% opacity always on background
✅ Sharp corners on all elements — pills, panels, strips
✅ Content center aligned by default
✅ NO green accent colors anywhere
✅ Card images always 100% vibrant — NEVER desaturate
✅ NEVER apply dark filter or overlay on card images
✅ No duplicate text elements
✅ No neon effects
✅ No clutter
```

### Logo Files:

| File | Use When |
|---|---|
| LOGO_Black.png | Light / Silver backgrounds |
| LOGO_White.png | Dark backgrounds |
| LOGO_Small.png | Icon only / small size |

### Logo Usage Rules:
- Height: 32px (standard) / 28px (small)
- Width: AUTO — maintain aspect ratio
- Never crop the tagline from logo
- Never add extra tagline text below logo separately

---

## 3. BASE PROMPT — COPY PASTE FOR EVERY POST

```json
{
  "prompt": "Instagram post (1080x1080px). NFCWala [POST TYPE]. Silver metallic theme.\n\nBACKGROUND:\n- Silver metallic gradient: linear-gradient(135deg, #ffffff 0%, #e9ecef 30%, #adb5bd 70%, #6c757d 100%)\n- Subtle dot grid texture rgba(0,0,0,0.04) at 4% opacity\n- Warm silver metallic feel — NOT grayscale\n\nLOGO:\n- LOGO_Black.png — height 32px, width AUTO — never stretch\n- Position: top center OR top left\n- NO extra tagline text below logo separately\n\nTYPOGRAPHY:\n- Headlines: Syne ExtraBold\n- Body: Space Grotesk\n- Labels: uppercase letter-spacing 0.15em\n- Colors: #0a0a0a primary, #555555 secondary\n\nDESIGN RULES:\n- 0px border radius on ALL elements\n- Sharp corners everywhere\n- Center aligned content\n- Clean minimal — no clutter\n\nPILLS:\n- Style A: border 1px solid rgba(0,0,0,0.2), transparent bg, dark text\n- Style B: #0a0a0a solid bg, white text bold\n- Sharp 0px corners always\n\nBOTTOM STRIP:\n- Height: 42px\n- Background: #0a0a0a\n- Top edge: perfectly straight — 0px radius — NO curves\n- Text: white monospace 12px CENTER\n- Content: 'nfcwala.in  •  +91 94263 30396'\n\nnegative_prompt: 'no green colors, no curved bottom strip, no logo stretching, no desaturated card images, no neon effects, no dark full background unless specified, no rounded corners anywhere, no clutter, no duplicate text, no colored gradients outside silver palette'",

  "canvas_size": "1080x1080px",
  "attach_images": ["LOGO_Black.png — always attach"]
}
```

---

## 4. POST TEMPLATES — READY TO USE

### Template 1 — Product Showcase Post

```json
{
  "prompt": "Instagram post 1080x1080px. NFCWala product showcase. Silver theme.\n\nBACKGROUND: linear-gradient(135deg, #ffffff 0%, #e9ecef 30%, #adb5bd 70%, #6c757d 100%). Dot grid 4% opacity.\n\nTOP CENTER: LOGO_Black.png — 32px height AUTO width centered.\n\nHERO VISUAL CENTER:\n- [CARD IMAGE] floating — tilted -12 degrees\n- 100% vibrant colors — DO NOT desaturate\n- Soft drop shadow only\n\nBELOW HERO:\n- Thin 1px separator rgba(0,0,0,0.1)\n- Bold #0a0a0a 36px Syne ExtraBold CENTER: '[HEADLINE]'\n- Gray #555 14px Space Grotesk CENTER: '[SUBTEXT]'\n\nPILLS ROW CENTER:\n- [ PILL 1 ] [ PILL 2 ] [ PILL 3 ]\n- border 1px rgba(0,0,0,0.2) transparent sharp corners\n\nBOTTOM STRIP #0a0a0a 42px straight:\n- white monospace 12px: 'nfcwala.in  •  +91 94263 30396'",

  "fill_in": {
    "CARD_IMAGE": "Front-2.jpg / Front-6.png / Front-7.png",
    "HEADLINE": "Your main message here",
    "SUBTEXT": "Supporting line here",
    "PILLS": ["Feature 1", "Feature 2", "Feature 3"]
  }
}
```

---

### Template 2 — Relatable Meme Post

```json
{
  "prompt": "Instagram post 1080x1080px. NFCWala relatable meme. Silver theme.\n\nBACKGROUND: Silver metallic gradient. Dot grid 4%.\n\nTOP CENTER: LOGO_Black.png 32px AUTO centered.\n\nUPPER LABEL: '[BUSINESS TYPE]' — uppercase dark #333 11px CENTER.\n\nTWO PANEL LAYOUT:\n\nLEFT PANEL (50% width):\n- White rgba(255,255,255,0.7) bg, 1px border rgba(0,0,0,0.08), sharp corners\n- TOP label CENTER uppercase 11px: 'CUSTOMER'\n- CENTER: flat vector illustration — customer happy, shopping\n- BOTTOM CENTER bold 22px: '[Customer action line]'\n\nRIGHT PANEL (50% width):\n- Same panel style\n- TOP label: 'BUSINESS OWNER'\n- CENTER: flat vector — owner checking phone, worried\n- BOTTOM CENTER bold 22px: '[Owner problem line]'\n\nCENTER DIVIDER:\n- 1px dark vertical line\n- Center pill #0a0a0a white 11px: 'MEANWHILE'\n\nBELOW PANELS:\n- Thin 1px separator\n- Bold #0a0a0a 32px CENTER: '[PUNCHLINE]'\n- Gray #555 14px CENTER: '[NFCWala solution — no review word]'\n- CTA pill outlined: '[Call to action]'\n\nBOTTOM STRIP #0a0a0a 42px straight:\n- white monospace: 'nfcwala.in  •  +91 94263 30396'",

  "fill_in": {
    "BUSINESS_TYPE": "BOUTIQUE / CAFE / SALON etc",
    "CUSTOMER_LINE": "What customer did happily",
    "OWNER_LINE": "What owner is missing",
    "PUNCHLINE": "The irony in one line",
    "SOLUTION": "NFCWala connection — no review word"
  }
}
```

---

### Template 3 — Educational / Typographic Post

```json
{
  "prompt": "Instagram post 1080x1080px. NFCWala educational post. Silver theme.\n\nBACKGROUND: Silver metallic gradient. Dot grid 4%.\n\nTOP CENTER: LOGO_Black.png 32px AUTO centered.\n\nUPPER SECTION:\n- Small uppercase #555 11px CENTER tracking: '[TOPIC LABEL]'\n- Thin 1px separator\n\nHERO TEXT CENTER:\n- Bold #0a0a0a 44-52px Syne ExtraBold: '[MAIN POINT]'\n- Gray #555 18px italic: '[SUPPORTING LINE]'\n\nCENTER VISUAL:\n- Minimal flat illustration OR stat boxes\n- Dark charcoal Apple/Linear style\n\nSTAT BOXES (optional — 3 in a row):\n- Each: #0a0a0a bg, white text, sharp corners\n- Number bold 48px + label 12px\n\nNFCWALA CONNECTION:\n- Gray italic 14px CENTER: 'NFCWala — [how it connects]'\n\nBOTTOM STRIP #0a0a0a 42px straight:\n- white monospace: 'nfcwala.in  •  +91 94263 30396'",

  "fill_in": {
    "TOPIC_LABEL": "DID YOU KNOW / THE TRUTH / PRO TIP etc",
    "MAIN_POINT": "Bold statement or statistic",
    "SUPPORTING_LINE": "Explanation or context",
    "NFCWALA_CONNECTION": "How NFCWala solves this"
  }
}
```

---

### Template 4 — Festival / Occasion Post

```json
{
  "prompt": "Instagram post 1080x1080px. NFCWala [FESTIVAL] post. Silver theme.\n\nBACKGROUND: Silver metallic gradient. Dot grid 4%.\n\nTOP LEFT: LOGO_Black.png — 32px height small subtle watermark.\n\nCENTER HERO:\n- [FESTIVAL ILLUSTRATION] — flat vector style\n- Large white circle behind deity/symbol\n- Circular watermark text around circle — subtle\n- Flying birds / clouds — flat simple shapes\n\nTITLE TEXT:\n- '|| [FESTIVAL NAME] ||' — dark charcoal 44px Devanagari\n\nBLESSING TEXT:\n- Centered italic 18px: '[Blessing message]'\n\nBOTTOM:\n- Left: '+91 94263 30396' dark bold\n- Right: 'Surat, Gujarat.' dark bold\n\nSTYLE: Professional Indian festival brand post.",

  "fill_in": {
    "FESTIVAL": "Hanuman Jayanti / Diwali / etc",
    "FESTIVAL_NAME": "हनुमान जयंती etc",
    "BLESSING": "May [deity] bless you with..."
  }
}
```

---

## 5. COPY FRAMEWORK

### Key Messages — Use These:
```
✅ "AI writes it automatically"
✅ "Tap. That's it."
✅ "Business grows while you sleep"
✅ "The smartest thing on your counter"
✅ "Buy once. Benefit forever."
✅ "Unlimited. Lifetime. Zero extra charges."
✅ "One tap. AI does the work."
✅ "No typing needed"
✅ "Works instantly"
✅ "Tap. Connect. Impress."
```

### NEVER Say:
```
❌ "review" word directly in visuals (use sparingly)
❌ "cheap" or "affordable" — use "smart investment"
❌ "free" — use "zero extra charges"
❌ Generic claims without product connection
```

### CTA Options:
```
→ "DM us — nfcwala.in"
→ "Connect Now — nfcwala.in"
→ "nfcwala.in  •  +91 94263 30396"
→ "Tap karo → AI writes → Post karo"
→ "Tap → Review Ready → Post"
```

### Standard Hashtags:
```
#NFCWala #TapConnectImpress #GoogleReviews #SmallBusinessIndia 
#AIReview #NFCCard #BusinessGrowth #Surat #Gujarat #DigitalIndia 
#SmartBusiness #UnlimitedReviews #BuyOnce #NoExtraCharges
```

---

## 6. ILLUSTRATION STYLE GUIDE

### Preferred Style:
- **Apple / Linear / Notion** — abstract geometric figures
- Dark charcoal #1a1a1a on light panels
- NO faces — body language tells story
- Minimal flat — not cartoon, not photorealistic
- Generous whitespace around figures
- Clean lines, simple shapes

### Arrow Style:
- **Curvy handwritten brush pen** — NOT geometric straight
- Dark charcoal color
- Small labels beside arrows — 11-12px Space Grotesk

### When to use Illustration:
- Meme/relatable posts — 2 panel layout
- Educational posts — concept diagrams
- Product showcase — flow diagrams

---

## 7. LINKEDIN BANNER RULES

```
Canvas: 1584x396px horizontal
Left 38%: EMPTY — LinkedIn profile photo zone
All content: Right 62% only
Bottom strip left side: EMPTY
Profile photo area: Pure black/white background — no elements
Divider: 1px subtle vertical line at 38%
Bottom strip: Slogan or links — right side only
```

---

## 8. CARD ASSETS

| File | Description | Use |
|---|---|---|
| Front-2.jpg | Google review card front | Main product shot |
| Back-2.jpg | Google review card back | Secondary / back side |
| Front-6.png | New card design front | Product showcase |
| Front-7.png | New card design front v2 | Product showcase |
| LOGO_Black.png | NFCWala black logo | Light backgrounds |
| LOGO_White.png | NFCWala white logo | Dark backgrounds |
| LOGO_Small.png | NFCWala icon only | Small spaces |

### Card Rules:
```
✅ Always 100% vibrant — original colors
✅ NEVER desaturate or apply dark filter
✅ NEVER add colored overlay on card face
✅ Soft drop shadow — no glow effects
✅ Tilted -12 degrees (front card standard)
✅ Cards are the ONLY colorful element on silver bg
```

---

## 9. TEAM QUICK REFERENCE

### DO ✅
```
✅ Silver metallic gradient always
✅ 0px radius everywhere
✅ Logo AUTO width — never stretch
✅ Bottom strip straight edge #0a0a0a
✅ Cards 100% vibrant
✅ Syne ExtraBold for headlines
✅ Space Grotesk for body
✅ Center aligned content
✅ Dot grid texture subtle
✅ Sharp corners on pills and panels
✅ One text element — no duplicates
```

### DON'T ❌
```
❌ No green colors
❌ No curved bottom strip
❌ No duplicate text elements
❌ No desaturated cards
❌ No neon effects
❌ No rounded corners
❌ No logo tagline duplication
❌ No dark full background (unless dark theme post)
❌ No colored gradients outside silver palette
❌ No clutter
❌ No logo stretching/squishing
```

---

## 10. BRAND IDENTITY CARD

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          NFCWALA — BRAND IDENTITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Brand:      NFCWala
Product:    AI NFC Google Review Card
Founder:    Yash Babariya
Role:       MERN Stack Developer & Founder
City:       Surat, Gujarat, India
Web:        nfcwala.in
Phone:      +91 94263 30396
LinkedIn:   linkedin.com/in/founderyash
Instagram:  @nfcwala
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Tagline:    Tap. Connect. Impress.
Theme:      Silver Metallic Premium
Font H1:    Syne ExtraBold
Font Body:  Space Grotesk
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BG:         #ffffff → #e9ecef → #adb5bd → #6c757d
Text:       #0a0a0a (primary) #555555 (secondary)
Strip:      #0a0a0a background / #ffffff text
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
USP 1:      Buy once. Use forever.
USP 2:      Unlimited reviews. Lifetime.
USP 3:      Zero extra charges.
USP 4:      AI powered. Works instantly.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

*NFCWala Brand Guide v1.0 — Yash Babariya — nfcwala.in*
EOF

echo "File created successfully!"
