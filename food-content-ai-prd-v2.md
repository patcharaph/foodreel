# Product Requirement Document: FlavorReel
## AI-Powered Video Reel Platform for Restaurants

**Document Version:** 2.0
**Status:** Draft — Updated from v1.0
**Last Updated:** 2026-06-09
**Major Changes from v1.0:** Product repositioned from B2C image tool → B2B restaurant video reel SaaS with digital menu integration

---

## Changelog v1.0 → v2.0

| Section | Change | Reason |
|---------|--------|--------|
| Target Users | B2C → B2B Restaurant operators | FlavorReel UI shows restaurant branding + "Publish to menu listing" |
| Core Output | Static image → Video reel (5–12 sec) | All 6 screens focus on video; no static image mode exists |
| Scope | Image MVP, video Phase 2 → Video is Day-1 core | Product value prop is "scroll-stopping reel", not image |
| Theme system | Visual filter → Motion preset (6 types) | Screen 2: Sizzle / Steam Rise / Slow Zoom / Drizzle / Parallax / Turntable |
| New Module | Menu Management (onboarding) | Pre-loaded menu items with price + badge required before first reel |
| New Feature | Soundtrack library (4 tracks) | Screen 3: Lo-fi Kitchen / Tasty Beats / Golden Hour / Night Market |
| New Feature | Analytics: projected views + add-to-cart | Screen 6 shows +34% views, +12% add-to-cart |
| Distribution | Social media only → "Publish to menu listing" primary | Screen 5 CTA is "Publish to menu", not "Share to social" |
| Cost target | < 5 THB/generation | Revised to < 12 THB/generation (video cost reality) |
| Monetization | Freemium B2C → B2B subscription per restaurant | Revenue model must match B2B use case |

---

## 1. Executive Summary

**FlavorReel** is a B2B mobile SaaS platform that enables restaurant operators to generate AI-powered short video reels from a single dish photo — in under 60 seconds — and publish them directly to their digital menu listing on platforms like GrabFood, LINE MAN, or Foodpanda. No videography skills, no equipment, no agency required.

### Core Value Loop (6 Steps, ~90 seconds total)

```
Pick Dish → Choose Motion → Describe It → AI Generates → Preview & Edit → Publish to Menu
```

### Why FlavorReel Wins

| Problem | FlavorReel Solution |
|---------|-------------------|
| Static menu photos don't convert | Motion video at top of listing drives +34% projected views |
| Video production costs 10,000+ THB/day | AI reel costs ~10 THB to generate |
| Requires videographer + editor | One restaurant operator, one phone |
| Content takes days | Ready in under 60 seconds |
| Inconsistent brand across menu items | Restaurant branding overlay applied to every reel |

---

## 2. Problem Statement

### 2.1 The Restaurant Content Problem

Digital food delivery platforms (GrabFood, LINE MAN, Foodpanda, Robinhood) are increasingly video-first. Restaurants that have video at the top of their listing see significantly higher click-through and add-to-cart rates. However:

| Pain Point | Scale |
|-----------|-------|
| Professional video production cost | 5,000–30,000 THB per dish |
| Time to produce 1 professional food video | 1–3 days |
| Number of menu items needing video | 10–50+ per restaurant |
| % of SMB restaurants with any video content | < 5% |
| Operator willingness to use a phone-only solution | High (already manage orders via phone) |

### 2.2 Market Opportunity

- **Thailand TAM:** ~200,000 restaurants registered on GrabFood / LINE MAN / Foodpanda
- **Addressable Segment (SMB with 5–50 menu items):** ~80,000 restaurants
- **Willingness to Pay:** 500–1,500 THB/month if proven ROI
- **Revenue Opportunity (10% penetration):** 8,000 restaurants × 800 THB = 6.4M THB MRR

---

## 3. Product Overview

### 3.1 User Journey — All 6 Screens

#### Screen 1 — Pick a dish
User sees their restaurant's pre-loaded menu grid. Each item shows a photo, name, price, and optional badge (BESTSELLER · NEW · HEALTHY). User selects the dish they want to turn into a reel, or uploads a new photo.

**Key UI Elements:**
- 2-column scrollable grid
- Upload tile (custom photo)
- Item badges: BESTSELLER / NEW / HEALTHY
- Selection state: orange border + checkmark
- CTA: "Choose motion ›"

#### Screen 2 — Choose motion
User picks the visual motion style for their reel from 6 AI-powered presets. A live preview of the selected dish in the chosen motion plays as a preview card with the restaurant's branding overlay.

**Motion Presets:**

| Preset | Description | Best for |
|--------|-------------|----------|
| **Sizzle** | Heat shimmer + glowing embers | Grilled meat, BBQ, burgers |
| **Steam Rise** | Slow curling steam upward | Ramen, soup, hot drinks |
| **Slow Zoom** | Gentle push-in with bokeh | Any plated dish |
| **Drizzle** | Sauce / liquid pour-over effect | Desserts, pancakes, pasta |
| **Parallax** | Layered depth scroll | Flat lay / overhead shots |
| **Turntable** | 360° rotation around dish | Signature items, drinks |

Advanced: "Describe motion ›" → leads to Screen 3

#### Screen 3 — Describe it
Advanced mode for operators who want precise control. AI pre-fills motion suggestions based on the selected dish. User can accept, modify, or type a custom description.

**UI Elements:**
- Free-text prompt input ("Steam curling off the top, warm golden light")
- 5 AI-generated suggestion chips (truncated, tapable)
- DURATION: 5s · 8s · 12s
- ASPECT RATIO: 9:16 Reel · 1:1 Feed · 4:5 Post
- SOUNDTRACK: Lo-fi Kitchen · Tasty Beats · Golden Hour · Night Market
- CTA: "Generate reel ✦"

#### Screen 4 — Creating your reel (Loading)
Full-screen loading state showing the dish image + progress bar + step label ("Analysing your dish…"). Multi-step AI pipeline processing happens here.

**UI Elements:**
- Dish image preview (center)
- Progress bar with animated step labels
- Estimated wait time (target: 30–45 seconds)
- Cancel button (important UX: not shown in v1 prototype → must add)

#### Screen 5 — Your reel
Video preview screen with HD badge. Restaurant branding overlay is baked into the video (logo + name + dish name + prep time + price). Post-editing tools available before publishing.

**Actions:**
- Regenerate (re-runs generation with same settings)
- Music (change soundtrack)
- Trim (basic cut)
- Share (to social media — secondary)
- **Publish to menu ›** (primary CTA)

#### Screen 6 — Reel is live
Success confirmation. Reel is now pinned at the top of the restaurant's menu listing on connected platform(s). Shows projected uplift metrics.

**Analytics shown:**
- +34% Projected views
- +12% Add-to-cart
- 18min Avg. prep time
- LIVE REEL badge on menu item thumbnail
- Secondary actions: "New reel" · "Share"

---

## 4. Target Audience

### 4.1 Primary Persona — Restaurant Owner / Manager

**Profile: "Kitchen Nok"**
- **Role:** Owner or manager of an SMB restaurant (dine-in or delivery-only)
- **Team size:** 2–15 people
- **Platforms:** Registered on GrabFood + LINE MAN + own Facebook page
- **Pain:** Menu photos look flat and outdated; competitors with videos rank higher
- **Goal:** Higher orders without spending on marketing agencies
- **Tech comfort:** Uses Grab Merchant app daily; comfortable with mobile-first tools
- **Budget for marketing tools:** 500–1,500 THB/month

### 4.2 Secondary Persona — Ghost Kitchen / Cloud Kitchen Operator

**Profile: "Delivery Chef Arm"**
- **Role:** Operates 3–10 virtual restaurant brands from one kitchen
- **Platforms:** GrabFood, Foodpanda (multi-brand presence)
- **Pain:** Needs fresh content for multiple brands at low per-unit cost
- **Goal:** Drive CTR on each brand listing without a dedicated content team
- **Budget:** Willing to pay more per month for higher volume

### 4.3 Out of Scope (Phase 1)

- Large restaurant chains (>50 branches) — require enterprise custom integration
- Catering businesses (no delivery platform listing)
- Food bloggers / influencers (B2C persona from v1.0)

---

## 5. Feature Specification — MVP

### 5.1 Module: Onboarding & Menu Management

**Purpose:** Set up restaurant profile and menu catalog before first reel.

**Required inputs:**
- Restaurant name + logo (for branding overlay)
- Brand color (used in overlay and UI)
- Menu item: name, price, photo, badge (optional), category

**Menu item CRUD:**
- Add / edit / delete items
- Assign badge: BESTSELLER · NEW · HEALTHY · SEASONAL (custom)
- Reorder items in grid
- Bulk import via CSV (Phase 2)

**Acceptance criteria:**
- Restaurant can onboard with ≥ 1 menu item in < 5 minutes
- Logo renders correctly in branding overlay at all 3 aspect ratios
- Menu grid supports up to 50 items with paginated scroll

### 5.2 Module: Reel Generation

**Full pipeline per generation:**

```
[Photo] → [Vision Analysis] → [Prompt Construction] → [Video Generation] → [Post-Processing] → [Output]
```

**Input options:**
- Select from menu catalog (pre-loaded photo)
- Upload new photo from camera roll or live capture

**Generation settings:**
- Motion preset (6 options) OR custom text prompt
- Duration: 5s / 8s / 12s
- Aspect ratio: 9:16 / 1:1 / 4:5
- Soundtrack: 4 options (licensed royalty-free tracks)

**Output:**
- MP4 video with branding overlay baked in
- Resolution: 1080p minimum
- Audio: selected soundtrack mixed in

### 5.3 Module: Preview & Edit

**Available post-generation:**
- Video playback (loop)
- Regenerate (same settings, new generation)
- Music swap (change soundtrack, re-render)
- Trim (trim in/out point, max 3-second adjustment)
- Share (download + share sheet to social)
- **Publish to menu** (primary action)

**Not in MVP:**
- Custom text overlays
- Color grading
- Multi-clip editing

### 5.4 Module: Publish & Analytics

**Publish to menu:**
- Connect restaurant account to GrabFood / LINE MAN / Foodpanda API (OAuth)
- Reel pins at top of menu item listing
- Status badge: LIVE REEL shown in app

**Analytics (shown post-publish):**
- Projected views uplift (model-based estimate from platform average data)
- Projected add-to-cart uplift (model-based estimate)
- Avg. prep time (pulled from platform order data)
- 7-day actual performance (Phase 2: requires platform data API access)

### 5.5 Feature Priority Matrix

| Feature | Priority | Phase |
|---------|----------|-------|
| Menu management (CRUD) | P0 | MVP |
| Pick dish from menu | P0 | MVP |
| Upload custom photo | P0 | MVP |
| 6 motion presets | P0 | MVP |
| Video generation (8s, 1080p, 9:16) | P0 | MVP |
| Branding overlay | P0 | MVP |
| Soundtrack (4 tracks) | P0 | MVP |
| Preview + Regenerate | P0 | MVP |
| Publish to menu (GrabFood) | P1 | MVP |
| Custom motion prompt ("Describe it") | P1 | MVP |
| Multi-aspect ratio (1:1 / 4:5) | P1 | MVP |
| Analytics (projected) | P1 | MVP |
| Trim editor | P2 | Phase 2 |
| Actual analytics (platform data) | P2 | Phase 2 |
| Bulk generation | P2 | Phase 2 |
| Multi-platform publish (LINE MAN, Foodpanda) | P2 | Phase 2 |
| Caption + hashtag generation | P3 | Phase 2 |
| CSV menu import | P3 | Phase 2 |

---

## 6. AI Architecture & Token Optimization

### 6.1 Pipeline Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│ STEP 1: Vision Analysis (Claude Haiku — cheap, fast)                │
│  Input: dish photo + dish name + motion preset                      │
│  Output: food descriptors (texture, color, steam, sauce) JSON       │
│  Tokens: ~800 input + ~200 output = 1,000 tokens                    │
│  Cost: ~$0.00025 per call (Haiku pricing)                           │
├─────────────────────────────────────────────────────────────────────┤
│ STEP 2: Motion Prompt Construction (Template Engine + LLM optional) │
│  Input: vision output + preset template                             │
│  Output: structured video generation prompt                         │
│  Strategy: Use cached templates 90% of the time; LLM only for       │
│            custom "Describe it" mode                                │
│  Tokens (preset): 0 (template lookup, no LLM call)                 │
│  Tokens (custom): ~500 input + ~300 output = 800 tokens             │
│  Cost (preset): $0 · Cost (custom): ~$0.0002 (Haiku)               │
├─────────────────────────────────────────────────────────────────────┤
│ STEP 3: Video Generation (Kling 3.0 Standard — best cost/quality)   │
│  Input: dish image + motion prompt + duration + aspect ratio        │
│  Output: raw video MP4                                              │
│  Cost: $0.075/sec × 8s = $0.60 → ~21 THB                           │
│  Fallback: Runway Gen-4 Turbo ($0.05/sec × 8s = $0.40 → ~14 THB)  │
├─────────────────────────────────────────────────────────────────────┤
│ STEP 4: Post-Processing (local/server-side, no AI cost)             │
│  - Composite branding overlay (FFmpeg)                              │
│  - Mix soundtrack (FFmpeg audio blend)                              │
│  - Transcode to final format (H.264 MP4)                            │
│  Cost: Server compute only (~$0.01)                                 │
└─────────────────────────────────────────────────────────────────────┘
```

### 6.2 Cost Per Generation (Realistic Breakdown)

| Component | Model | Cost (USD) | Cost (THB) |
|-----------|-------|-----------|-----------|
| Vision analysis | Claude Haiku | $0.00025 | ~0.01 THB |
| Motion prompt (preset mode) | Template cache | $0.00 | 0 THB |
| Motion prompt (custom mode) | Claude Haiku | $0.0002 | ~0.01 THB |
| Video generation (8s, 1080p) | Kling 3.0 Standard | $0.22 | ~8 THB |
| Post-processing (FFmpeg) | Server compute | $0.01 | ~0.35 THB |
| Soundtrack (licensed, flat) | Pre-licensed | $0.00 | 0 THB |
| **TOTAL (preset mode)** | | **~$0.23** | **~8 THB** |
| **TOTAL (custom mode)** | | **~$0.23** | **~8 THB** |

> **Revised cost target: < 12 THB per generation** (vs. v1.0 target of < 5 THB, which is not achievable for video)

### 6.3 Token Optimization Strategies

#### Strategy 1: Motion Prompt Template Cache (saves ~100% LLM cost for preset flows)

Pre-compute and cache 60 motion prompt templates:
6 presets × 10 food categories = 60 templates stored in database.

```python
MOTION_TEMPLATES = {
  ("sizzle", "burger"): "Close-up beef patty on cast-iron griddle, heat shimmer rising from surface, glowing amber ember particles drifting upward, warm directional key light from left, subtle focus rack from bun to patty",
  ("steam_rise", "ramen"): "Overhead pull-back from steaming ramen bowl, wispy white steam curling upward in diffuse backlight, chopsticks resting on rim, shallow depth of field on broth surface",
  # ... 58 more
}

def get_motion_prompt(preset: str, food_category: str, vision_descriptors: dict) -> str:
    template = MOTION_TEMPLATES.get((preset, food_category))
    if template:
        return template  # Zero LLM cost
    else:
        return llm_generate_prompt(preset, vision_descriptors)  # LLM fallback
```

**Savings:** Eliminates LLM call for ~85% of generations (users on preset mode with common food types)

#### Strategy 2: Vision Analysis Caching (saves ~$0.00025 per repeat dish)

Cache vision output per dish photo hash. Same dish photo → reuse descriptors.
Key: `sha256(photo_bytes)` → TTL 30 days.

#### Strategy 3: Use Haiku for All Text Tasks

Claude Haiku vs Sonnet cost ratio: ~20x cheaper for equivalent simple tasks.
All vision analysis and prompt construction should use Haiku — reserve Sonnet only if custom prompt quality is insufficient (A/B test after launch).

#### Strategy 4: Smaller Video for Draft Preview

When user is browsing presets (Screen 2), show a pre-rendered 2-second 480p preview per preset (generated once, cached, served as static asset). Do NOT run a full video generation per preset selection.

Full 1080p generation runs only once user taps "Generate reel" (Screen 3).

#### Strategy 5: Kling Standard Mode (not Pro) for MVP

Standard mode (720p upscaled to 1080p via FFmpeg): ~$0.14 per 5s, ~$0.22 per 8s
Professional mode (native 1080p): ~$0.49 per 5s, ~$0.78 per 8s

**Recommendation:** Ship with Standard mode. Offer Professional mode as premium add-on.

---

## 7. Video Generation Model Evaluation

### 7.1 Comparison Matrix

| Criteria | Runway Gen-4 Turbo | Kling 3.0 Standard | Pika 2.5 |
|----------|-------------------|-------------------|----------|
| **Cost per 8s 1080p** | ~$0.40 (~14 THB) | ~$0.22 (~8 THB) | ~$0.72 (~25 THB) |
| **Food realism** | ⭐⭐⭐⭐⭐ Excellent | ⭐⭐⭐⭐ Very Good | ⭐⭐⭐ Good |
| **Motion physics** | ⭐⭐⭐⭐ Good | ⭐⭐⭐⭐⭐ Excellent | ⭐⭐⭐⭐ Good |
| **Prompt adherence** | ⭐⭐⭐⭐ Good | ⭐⭐⭐⭐ Good | ⭐⭐⭐ Moderate |
| **Latency (p50)** | ~15–25 sec | ~20–40 sec | ~10–20 sec |
| **API availability** | ✅ Stable | ⚠️ Via third-party (EvoLink, fal.ai) | ✅ Stable via fal.ai |
| **Image-to-video** | ✅ Yes | ✅ Yes | ✅ Yes |
| **Thai market reliability** | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Audio support** | ❌ Separate | ✅ Native (2x cost) | ✅ Native |
| **Commercial license** | ✅ Yes | ✅ Yes | ✅ Yes |
| **Min commit / API access** | Low (credit-based) | High (Kling official: $4,200/3mo) | Low (fal.ai pay-as-you-go) |

### 7.2 Recommendation

**Phase 1 (MVP):** Use **Runway Gen-4 Turbo** via official API
- Reason: Best image quality for food, stable API, no large upfront commit, $0.40/generation is acceptable at B2B pricing
- Risk: More expensive than Kling; needs cost validation at scale

**Phase 2 (Scale):** Migrate to **Kling 3.0** via EvoLink or official enterprise API
- Reason: 45% cheaper per generation, excellent motion physics for food effects (drizzle, steam, sizzle)
- Risk: Official API requires $4,200 upfront — validate volume before committing

**Not recommended for MVP:** Pika 2.5 (highest cost, weakest prompt adherence for food realism)

### 7.3 Validation Plan

Before committing to a model for production:
1. Generate 50 test reels per model (10 dishes × 5 motion presets)
2. Blind user rating: restaurant operators score "looks professional enough to post" (1–5)
3. Threshold: > 4.0 average score to qualify
4. Compare side-by-side at same food category

---

## 8. Monetization Strategy (B2B)

### 8.1 Core Pricing Model: Per-Restaurant Subscription

```
┌─────────────────────────────────────────────────────────────────────────┐
│ FREE TRIAL                                                              │
│ 3 reels · 14 days · Full features · Watermark on output                │
│ No credit card required                                                 │
├─────────────────────────────────────────────────────────────────────────┤
│ STARTER  ·  499 THB/month                                               │
│ 10 reels/month · 1 platform connection · Basic analytics                │
│ Best for: Small restaurants testing FlavorReel                          │
├─────────────────────────────────────────────────────────────────────────┤
│ GROWTH  ·  999 THB/month  ← Recommended                                 │
│ 30 reels/month · 3 platform connections · Full analytics                │
│ Priority processing · Custom motion prompt access                       │
│ Best for: Active restaurants updating menu weekly                       │
├─────────────────────────────────────────────────────────────────────────┤
│ PRO  ·  1,999 THB/month                                                 │
│ 100 reels/month · All platforms · Full analytics + actual CTR data      │
│ API access · Multi-brand (up to 5 concepts)                             │
│ Best for: Ghost kitchens / cloud kitchens with multiple brands          │
└─────────────────────────────────────────────────────────────────────────┘
Add-on: Extra reels at 35 THB/reel (any plan)
```

### 8.2 Unit Economics

| Plan | Revenue/restaurant | AI cost (30 reels avg) | Gross Margin |
|------|-------------------|----------------------|--------------|
| Starter | 499 THB | 10 × 8 THB = 80 THB | ~84% |
| Growth | 999 THB | 30 × 8 THB = 240 THB | ~76% |
| Pro | 1,999 THB | 80 × 8 THB = 640 THB | ~68% |

**Target blended margin: > 70%** — achievable even with video generation costs

### 8.3 ROI Story for Customers

Core pitch: **One reel = 1 week of subscription cost recovered**

```
1 reel generates +12% add-to-cart on that dish
Average dish order value: 150 THB
If dish gets 500 views/week: +60 orders × 150 THB = +9,000 THB/week
Cost of Growth plan: 999 THB/month = 250 THB/week
ROI: 36:1 on first reel
```

### 8.4 Go-to-Market Strategy

**Phase 1 — Direct Outreach (Month 1–3):**
- Partner with GrabFood merchant onboarding team
- Offer FlavorReel as a featured tool in Grab for Merchants app
- Target: 100 restaurants on free trial → 30 convert to paid

**Phase 2 — Platform Integration (Month 4–6):**
- Negotiate rev-share with GrabFood / LINE MAN
- FlavorReel appears as "Boost this item" CTA within merchant dashboard
- Target: 500 paying restaurants

**Phase 3 — Self-serve + Referral (Month 7–12):**
- In-app referral: 1 month free for each restaurant referred
- Target: 2,000 paying restaurants

### 8.5 Competitive Landscape

| Competitor | What they do | FlavorReel advantage |
|-----------|-------------|---------------------|
| Canva | Image templates, some video | No food AI, no menu integration |
| CapCut | General video editing | Requires filming skills, no AI generation |
| Adobe Express | Design tools | Expensive, not restaurant-specific |
| GrabFood Studio | Basic photo tools | No video, no AI enhancement |
| **FlavorReel** | AI video from dish photo → menu listing | **Only end-to-end solution** |

---

## 9. Technical Architecture

### 9.1 System Design

```
┌──────────────────────────────────────────────────────────────┐
│                     Mobile App (iOS + Android)               │
│                   React Native / Expo                        │
└────────────────────┬─────────────────────────────────────────┘
                     │ HTTPS / WebSocket
┌────────────────────▼─────────────────────────────────────────┐
│                    API Gateway (FastAPI / Python)            │
│             Auth · Rate Limiting · Request Queue             │
└──────┬──────────────┬───────────────┬────────────────────────┘
       │              │               │
┌──────▼──────┐ ┌─────▼──────┐ ┌─────▼──────────────────────┐
│ Vision API  │ │  Prompt    │ │    Video Generation         │
│ Claude      │ │  Engine    │ │    Runway Gen-4 Turbo       │
│ Haiku       │ │  (Template │ │    (Phase 2: Kling 3.0)     │
│             │ │  + Haiku   │ │                             │
└──────┬──────┘ └─────┬──────┘ └──────────────┬─────────────┘
       │              │                        │
┌──────▼──────────────▼──────────────────────▼─────────────┐
│                    Processing Queue (Celery + Redis)      │
│     Async task execution · Status polling · Retry logic   │
└──────────────────────────────┬────────────────────────────┘
                               │
┌──────────────────────────────▼────────────────────────────┐
│                    Post-Processing (FFmpeg)                │
│    Branding overlay composite · Soundtrack mix · Encode   │
└──────────────────────────────┬────────────────────────────┘
                               │
┌──────────────────────────────▼────────────────────────────┐
│                    Storage                                 │
│   Firebase (user/menu data) · S3 (video assets)           │
│   Redis (prompt cache · vision cache · session)           │
└──────────────────────────────┬────────────────────────────┘
                               │
┌──────────────────────────────▼────────────────────────────┐
│                    Platform Integration                    │
│   GrabFood Merchant API · LINE MAN API · Foodpanda API    │
│   (OAuth 2.0 · Publish endpoint · Status webhook)         │
└───────────────────────────────────────────────────────────┘
```

### 9.2 Tech Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Mobile | React Native (Expo) | iOS + Android from one codebase; large ecosystem |
| Backend | Python FastAPI | Async-native; great ML/AI library support |
| Task Queue | Celery + Redis | Reliable async video job management |
| Vision AI | Claude Haiku | Cheapest capable vision model; Thai context |
| Video Gen | Runway Gen-4 Turbo | Best food quality, stable API (MVP) |
| Video Editing | FFmpeg | Battle-tested; overlay + audio mixing |
| Storage | AWS S3 + CloudFront | CDN for fast video delivery |
| DB | Firebase Firestore | Real-time; low ops; restaurant data |
| Cache | Redis | Prompt cache, vision cache, job status |
| Auth | Firebase Auth | Phone number + Google sign-in |
| Monitoring | Datadog / Sentry | Error tracking + cost monitoring |

### 9.3 Branding Overlay Spec

The branding overlay is composed client-side via FFmpeg on the server after video generation. It must be responsive to all 3 aspect ratios.

```
9:16 (Reel) overlay:
┌──────────────────┐
│ [F] Fuego Kitchen│  ← logo + restaurant name (top left, 12px padding)
│                  │
│  [video content] │
│                  │
│ Smashburger      │  ← dish name (bottom overlay, 30% height)
│ Deluxe           │
│ Order in 2 taps  │  ← tagline / prep time
│ $14   [Order] ▶  │  ← price + CTA button graphic
└──────────────────┘
```

Font: System default (renders correctly on all devices)
Colors: Restaurant brand color for CTA button; white text on semi-transparent dark gradient

---

## 10. Monitoring & Observability

### 10.1 Pipeline Logging (per generation run)

Every generation has a unique `run_id`. All pipeline steps log to a centralized system:

```json
{
  "run_id": "flr_20260609_abc123",
  "restaurant_id": "rest_fuego_001",
  "dish_id": "item_smashburger",
  "steps": [
    {
      "step": "vision_analysis",
      "model": "claude-haiku-4",
      "input_tokens": 823,
      "output_tokens": 187,
      "cache_hit": false,
      "latency_ms": 1240,
      "cost_usd": 0.00024
    },
    {
      "step": "prompt_construction",
      "method": "template_cache",
      "template_key": "sizzle|burger",
      "latency_ms": 12,
      "cost_usd": 0.00000
    },
    {
      "step": "video_generation",
      "provider": "runway",
      "model": "gen4_turbo",
      "duration_sec": 8,
      "aspect_ratio": "9:16",
      "latency_ms": 23400,
      "cost_usd": 0.40,
      "status": "success"
    },
    {
      "step": "post_processing",
      "overlay": "branding_v2",
      "soundtrack": "lofi_kitchen",
      "latency_ms": 3200,
      "cost_usd": 0.01
    }
  ],
  "total_latency_ms": 27856,
  "total_cost_usd": 0.41024,
  "output_url": "s3://flavorreel/runs/flr_20260609_abc123/output.mp4",
  "status": "success"
}
```

### 10.2 Alerts

| Alert | Threshold | Action |
|-------|-----------|--------|
| Video gen error rate | > 5% in 5 min | Page on-call + fallback to secondary provider |
| Generation latency P95 | > 90 sec | Alert team; display longer wait message in app |
| Daily AI cost | > budget threshold | Alert finance; throttle free tier |
| Vision cache hit rate | < 70% | Investigate cache invalidation issue |
| Runway API down | 3 consecutive failures | Auto-switch to backup provider |

### 10.3 Cost Dashboard (required for sustainability)

Real-time dashboard showing:
- Cost per generation today / this week / this month
- Cost by plan tier (are Pro users profitable?)
- Template cache hit rate (measures optimization effectiveness)
- Video generation provider breakdown
- Budget burn rate vs. monthly target

---

## 11. Key Assumptions to Validate

| # | Assumption | Validation Method | Priority |
|---|-----------|------------------|----------|
| 1 | Restaurants will pay 499–999 THB/month for reel tool | 20-restaurant pricing interview | 🔴 Critical |
| 2 | GrabFood / LINE MAN will allow third-party reel publish via API | Platform partnership discussion | 🔴 Critical |
| 3 | Video quality at Kling Standard / Runway Turbo > 4.0/5.0 user rating for food | A/B quality test with 50 reels × 3 models | 🔴 Critical |
| 4 | Generation time < 45 sec is acceptable to restaurant operators | Usability test: show loading screen, measure drop-off | 🟡 High |
| 5 | Template prompt cache covers > 85% of preset generations | Log cache hits in first 1,000 generations | 🟡 High |
| 6 | Soundtrack licensing can be obtained for 4 tracks at flat rate | Legal + music licensing research | 🟡 High |
| 7 | Branding overlay renders correctly across all 3 aspect ratios | QA test: 10 restaurant logos × 3 ratios | 🟡 High |
| 8 | +12% add-to-cart projection is realistic (not misleading) | Validate against GrabFood case studies | 🟠 Medium |

---

## 12. Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| GrabFood/LINE MAN don't open publish API | High | Critical | Build manual "download + upload" flow as fallback |
| Video gen cost rises (provider repricing) | Medium | High | Multi-provider architecture; renegotiate at volume |
| AI video quality inconsistent | Medium | High | Human QA filter + regenerate option in UX |
| Restaurant operators abandon during 45s wait | Medium | Medium | Animated loading with step labels + estimated time |
| Music licensing cost unexpectedly high | Low | Medium | Commission original tracks; use royalty-free library |
| Competitor (Canva, CapCut) launches food-specific video | Medium | High | Defensibility = platform integration + Thai market focus |

---

## 13. Success Metrics

### 13.1 Business Metrics (6-month targets)

| Metric | Target |
|--------|--------|
| Free trial signups | 500 restaurants |
| Trial-to-paid conversion | > 25% |
| Paying restaurants | 125 |
| MRR | 100,000 THB |
| Churn (monthly) | < 8% |
| Net Revenue Retention | > 105% |

### 13.2 Product Metrics

| Metric | Target |
|--------|--------|
| Reels generated per restaurant per month | > 8 |
| Generation success rate | > 95% |
| Average generation latency (P50) | < 45 sec |
| User rating of output quality | > 4.0 / 5.0 |
| "Publish to menu" rate (vs. just download) | > 60% |
| Regeneration rate (proxy for quality dissatisfaction) | < 20% |

### 13.3 AI Cost Metrics

| Metric | Target |
|--------|--------|
| Cost per generation | < 12 THB |
| Template cache hit rate | > 85% |
| Monthly AI cost / MRR | < 15% |
| Gross margin (blended) | > 70% |

---

## 14. Phase Roadmap

### Phase 1 — MVP (Month 1–4)
- Menu management (CRUD, logo, badge)
- Reel generation: 6 presets, 8s, 9:16, 4 soundtracks
- Branding overlay (logo + name + price)
- Preview + Regenerate + Download
- GrabFood publish integration (or manual fallback)
- Projected analytics (model-based)
- iOS app only
- 1 video provider (Runway Gen-4 Turbo)

### Phase 2 — Growth (Month 5–9)
- Android app
- Custom motion prompt ("Describe it")
- Multi-aspect ratio (1:1 / 4:5)
- LINE MAN + Foodpanda publish integration
- Actual analytics (platform data API)
- Trim editor
- 12s reel support
- Caption + hashtag generation (Thai)
- Bulk generation (multiple dishes at once)

### Phase 3 — Scale (Month 10–18)
- Multi-brand support (ghost kitchens)
- API for enterprise (white-label)
- Kling 3.0 as primary provider (cost optimization)
- AI-generated menu photography (image enhancement)
- Seasonal / promotional reel templates
- Restaurant analytics dashboard

---

## 15. Open Decisions

| Decision | Options | Recommendation | Owner |
|----------|---------|---------------|-------|
| Platform API partnership | Negotiate with GrabFood / LINE MAN / Foodpanda | Start with GrabFood (largest market share) | Founder |
| Video gen provider for MVP | Runway vs Kling vs Pika | Runway Gen-4 Turbo (quality first) | AI Engineer |
| Music licensing | License per-track vs. royalty-free library vs. original commission | Royalty-free library (easiest) | Legal |
| iOS vs Android priority | iOS first vs. both | iOS first (higher revenue per user in TH) | Engineering |
| Analytics method | Model-based projection vs. actual platform data | Model-based for MVP; actual in Phase 2 | Product |
| Pricing in THB | 499 / 999 / 1,999 THB | Validate with 20 interviews first | Founder |

---

## Appendix A: Motion Prompt Template Library (Starter Set)

```python
# 6 presets × 5 food categories = 30 starter templates
# Expand to 60 (10 categories) before launch

MOTION_TEMPLATES = {
  # SIZZLE
  ("sizzle", "burger"):    "Extreme close-up on beef patty in cast-iron pan, realistic heat shimmer distortion above surface, glowing ember particles drifting upward, caramelized crust visible, warm amber key light",
  ("sizzle", "steak"):     "Medium shot of ribeye steak on grill grate, fat rendering and sizzling, smoke wisps rising, crosshatch char marks, dramatic side lighting from warm tungsten source",
  ("sizzle", "bbq"):       "BBQ rack of ribs with glaze bubbling and caramelizing under broiler, steam and smoke interplay, deep mahogany color, foreground garnish of fresh herbs",
  ("sizzle", "seafood"):   "Prawns on skillet with garlic butter, vigorous bubbling and sizzle, moisture evaporating, bright highlights on shells, lemon half in background",
  ("sizzle", "pizza"):     "Pizza slice pull revealing cheese stretch and steam release, melted mozzarella with golden spots, tomato sauce visible, crust edge bubbling",

  # STEAM RISE
  ("steam_rise", "ramen"): "Overhead view of ramen bowl, delicate white steam spirals rising in diffuse backlight, chopsticks resting on rim, surface detail on broth",
  ("steam_rise", "soup"):  "Side angle bowl of soup, multiple steam columns rising and curling, spoon entering frame from right, warm golden light hitting steam",
  ("steam_rise", "rice"):  "Freshly steamed rice in clay pot with lid lifting, dramatic steam billow, overhead pullback, each grain visible",
  ("steam_rise", "coffee"):"Espresso shot pulling into cup, steam rising in warm cafe lighting, crema swirling, macro lens detail on bubbles",
  ("steam_rise", "dimsum"):"Bamboo steamer basket opening reveal, rush of steam, dim sum pieces glistening with moisture, dark background for drama",

  # SLOW ZOOM
  ("slow_zoom", "salad"):  "Gentle dolly push-in from wide to tight on salad bowl, ingredients crisp and vibrant, rack focus from dressing to leaves, natural window light",
  ("slow_zoom", "pasta"):  "Slow push-in on pasta plate from 45-degree angle, fork twisting in foreground, bokeh background of restaurant interior, warm rim light",
  ("slow_zoom", "cake"):   "Slow push toward layered cake slice, cross-section detail, frosting texture, decorative elements, soft diffused overhead light",
  ("slow_zoom", "sushi"):  "Gentle dolly in on sushi platter, glistening fish detail, wasabi and ginger in soft focus background, clean white plate",
  ("slow_zoom", "steak"):  "Cinematic slow push-in on resting steak, pink juicy interior at cut edge, herbs and compound butter melting, dark wooden board",

  # DRIZZLE
  ("drizzle", "dessert"):  "Chocolate sauce drizzle poured from height onto ice cream scoop, liquid thread catching light, splashing softly on white plate, slow motion feel",
  ("drizzle", "pancakes"): "Maple syrup pour over pancake stack, syrup flowing over edges and pooling, butter pat melting, steam rising from fresh pancakes",
  ("drizzle", "salad"):    "Dressing drizzle in arc over salad, olive oil and vinegar catching backlight, leaves glistening as dressing lands",
  ("drizzle", "bowl"):     "Tahini or sauce drizzle in spiral pattern on grain bowl, sauce thickening as it hits ingredients, sesame seed garnish finish",
  ("drizzle", "pizza"):    "Chili oil drizzle over pizza slice, red oil pooling and spreading, fresh basil added mid-drizzle",

  # PARALLAX
  ("parallax", "flatlay"): "Multi-layer depth scroll on overhead food flatlay, foreground props shift faster than background, middle dish stays centered, filmic grade",
  ("parallax", "spread"):  "Overhead charcuterie board with depth illusion as camera subtly moves left, near cheeses and meats shift more than distant elements",
  ("parallax", "bento"):   "Japanese bento box flatlay with camera drift revealing different compartments at different parallax speeds, compartments move at own depth planes",
  ("parallax", "brunch"):  "Brunch table spread with parallax: coffee cup in front shifts most, plates in middle moderately, flowers in back barely move",
  ("parallax", "dessert"): "Pastry display case parallax pull, near croissants shift while background macarons drift slowly, shop interior visible in far depth",

  # TURNTABLE
  ("turntable", "burger"): "360-degree slow turntable rotation of assembled gourmet burger on wooden board, full orbit reveals toppings from all angles, consistent studio lighting",
  ("turntable", "cake"):   "Whole decorated cake rotating slowly on turntable, frosting detail visible throughout full 360, spotlit from above with secondary rim light",
  ("turntable", "drink"):  "Craft cocktail glass on slow turntable, ice visible, garnish rotating, condensation drops on glass surface, dark moody bar background",
  ("turntable", "sushi"):  "Premium sushi piece rotating on turntable, gleaming fish surface, rice texture visible, wasabi smear detail throughout orbit",
  ("turntable", "plated"): "Chef's plated dish on slow turntable, microgreen garnish, sauce swoosh, protein center, full 360-degree restaurant presentation reveal",
}
```

---

## Appendix B: Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-04-29 | AI Engineer | Initial PRD (B2C image tool concept) |
| 2.0 | 2026-06-09 | AI Engineer | Full rewrite: B2B video SaaS, 6-screen flow, video model eval, motion prompt architecture, monetization |

---

**Document Status:** 🟡 **DRAFT v2** — Ready for team review and assumption validation

**Immediate Next Steps:**
1. Validate platform API access with GrabFood / LINE MAN (blocking assumption)
2. Run 50-reel quality test: Runway Gen-4 Turbo vs Kling 3.0 Standard
3. Conduct 20 restaurant pricing interviews: will they pay 499–999 THB/month?
4. Obtain royalty-free music license for 4 starter tracks
5. Build Screen 1–4 prototype for usability testing
