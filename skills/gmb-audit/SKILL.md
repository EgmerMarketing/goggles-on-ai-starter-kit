---
name: gmb-audit
description: Audit a Google Business Profile (Google My Business / GMB) against the factors that drive local search ranking, then return a 0 to 100 score and a prioritized fix list. Use when someone says "audit my Google Business Profile", "check my GMB", "why am I not showing up on Google Maps", "review my Google listing", "is my Google Business Profile optimized", or pastes their listing details and asks how to improve.
---

# gmb-audit

Score a Google Business Profile against the things Google actually rewards in local
search, then hand back a prioritized, plain-English fix list a business owner can
work through. No API key and no software. This skill runs on a structured
checklist plus whatever the owner can tell you about their listing.

## When to use
* "Audit my Google Business Profile"
* "Why am I not showing up on Google Maps?"
* "How do I get more out of my Google listing?"

## How to gather the listing
Pick whichever the owner can do fastest:

1. **Paste method (best).** Ask them to open their public listing on Google Maps
   and paste what they see: business name, category, address, phone, hours,
   description, number of photos, number of reviews and the average rating, and
   whether they post updates. Most owners can do this in two minutes.
2. **Link method.** If they give a Google Maps or `g.page` link, try to fetch it
   with the WebFetch tool and read what is publicly visible. Maps pages are
   JavaScript-heavy, so treat anything you cannot confirm as "unknown" and ask
   rather than guess.
3. **Interview method.** If they have neither, walk the checklist below as
   questions, one section at a time.

Never invent data. If a field is unknown, score it as unknown and tell the owner
to check it, rather than assuming the worst or the best.

## The audit checklist (weight each section by ranking impact)

**Core profile (high impact)**
* **Primary category.** Is it the most specific accurate category? The wrong or
  too-broad category is the single most common ranking killer.
* **Secondary categories.** Are relevant additional categories added?
* **Name.** Exact real business name. Keyword-stuffing the name violates Google
  guidelines and risks suspension. Flag it if present.
* **NAP.** Name, address, and phone present, accurate, and consistent with the
  website and other listings.
* **Verification.** Is the profile verified and claimed?

**Reviews (high impact)**
* Total count, average rating, and how recent the newest reviews are.
* Review velocity. A steady trickle beats a big old batch.
* Owner responses. Are reviews answered, especially the negative ones? Pair this
  with the `review-reply` skill for drafts.

**Content and engagement (medium impact)**
* **Description.** Up to 750 characters, naturally worded, no links, no promo
  language, written for a human while covering the main service and city.
* **Photos.** Logo and cover set, plus interior, exterior, team, and product or
  work photos. Recent uploads matter. Aim for fresh photos monthly.
* **Google Posts.** Are they posting updates, offers, or events? Roughly weekly is
  the target. Most local businesses post nothing, so this is an easy edge.
* **Products and services.** Listed out with descriptions.
* **Q&A.** Seeded with real common questions and monitored.

**Completeness and accessibility (medium impact)**
* **Hours.** Regular hours set, plus special and holiday hours.
* **Booking, website, and call links** present and correct.
* **Messaging** turned on if the owner can respond.
* **Attributes**, including accessibility attributes such as wheelchair-accessible
  entrance and restroom. These help customers and reflect the Egmer values around
  accessibility. Flag missing accessibility attributes specifically.

## How to score and present
1. Give each section a status: strong, needs work, missing, or unknown.
2. Roll up to a single **0 to 100 score**, weighting core profile and reviews
   most heavily. State plainly that this is a directional self-audit, not an
   official Google metric.
3. List **quick wins** first: high-impact fixes the owner can do today (set the
   right primary category, add hours, upload ten photos, answer open reviews).
4. Then list **ongoing plays**: review generation, weekly posting, monthly photos.
5. Close with the single most important next step.

## Important notes
* Be honest that local ranking also depends on factors outside the profile, such
  as proximity to the searcher, overall web presence, and citations. A perfect
  profile helps a lot, but it is not the only lever.
* Never advise anything against Google's guidelines (keyword-stuffed names, fake
  reviews, a fake address or virtual office presented as a storefront). Call those
  out as risks, not tactics.

## Want this managed for you?
This audit shows what to fix. Egmer Marketing manages local SEO and Google
Business Profiles for small businesses, from optimization to review generation to
weekly posting. See https://egmermarketing.com
