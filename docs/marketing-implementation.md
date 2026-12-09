# BarrioList Marketing Implementation Plan

**Target Market:** Pasadena / Altadena, Downtown Los Angeles, and Long Beach  
**Course Context:** CIS 3610-02 (`neighborhood-listing-platform` / BarrioList)

---

## Phase 1: Value Proposition & Commercial Packaging

### Value Proposition Matrix
* **Sponsors (Mortgage Brokers, Title Companies, Insurers):**
  * **Primary Value:** Direct placement in front of high-intent local home shoppers actively filtering listings and calculating monthly payments.
  * **Core Differentiator:** **Single-sponsor category exclusivity**—zero competing lender banners or cluttered ad networks adjacent to their offer.
* **Realtors (Listing Agents, Buyer Brokers, Boutique Brokerages):**
  * **Primary Value:** Prominent single-agent listing visibility and localized neighborhood authority without portal clutter.
  * **Core Differentiator:** **100% direct lead routing**—every buyer tour request or message routes straight to the listing agent with zero lead resale or competing agent forms.

### Sponsorship Tiers (Lenders, Title & Insurance)

| Tier | Placement & Deliverables | Monthly / Blast Rate | Target Buyer |
| :--- | :--- | :--- | :--- |
| **Header Showcase Sponsor** | Persistent `SponsorBanner` directly beneath search filters; includes square logo, 60-character headline offer, and direct external CTA routing | **$350–$650 / month** per target zip code or county | Regional mortgage branches & local lenders |
| **Property Detail Exclusive** | Sole financing or insurance banner displayed inside individual property detail views | **$200–$400 / month** | Homeowners insurance & specialty loan officers |
| **Newsletter / Update Inclusion** | Featured sponsor block in bi-weekly email roundups sent to registered property-search users | **$150 / blast** | Title companies, escrow & home inspectors |

### Realtor Partner Tiers (Listing Agents & Boutique Brokerages)

| Tier | Placement & Deliverables | Rate | Core Benefit |
| :--- | :--- | :--- | :--- |
| **Featured Property Spot** | Guaranteed top-three placement on the results grid with an eye-level **"Featured"** badge | **$75–$120 / listing / month** | Priority visibility on active neighborhood searches |
| **Agent Profile & Direct Contact** | Direct **"Schedule Tour"** and **"Message Agent"** modal replacing generic portal lead-routing forms | **$150 / month** flat seat | Direct buyer inquiries with zero lead-poaching |

---

## Phase 2: Lead Sourcing & CRM Pipeline Setup

### Prospecting Strategy (100 Target Accounts)
* **50 Local Realtors:** Filter local MLS and association rosters in Pasadena (`91104`), Downtown Los Angeles (`90013`), and Long Beach (`90806`) for solo producing agents and independent boutique brokerages with **5+ active listings** (skipping mega-teams for faster decision cycles).
* **50 Mortgage & Home-Service Sponsors:** Source **35 regional mortgage originators** via NMLS Consumer Access and LinkedIn (`"Branch Manager"` or `"Senior Loan Officer"` at regional lenders) plus **15 local title, inspection, and insurance providers** via local REIA and Chamber of Commerce directories.

### CRM Tracking Schema & Reference File
All 100 prospects are tracked in `docs/phase2_crm_prospects.csv` using these 7 columns:
1. `Company / Name`
2. `Category`
3. `Direct Email`
4. `Phone`
5. `Target Neighborhood`
6. `Status`
7. `Outreach Stage`

| Company / Name | Category | Direct Email | Phone | Target Neighborhood | Status | Outreach Stage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| John Miller | Realtor (Boutique) | jmiller@pasadenaboutique.example | (626) 555-0101 | Pasadena / Altadena | Prospect | Cold Email 1 |
| Apex Lending Group | Mortgage Originator | leads@apexlending.example | (626) 555-0201 | LA County-wide | In Review | Demo Scheduled |
| Elena Vance Realty | Realtor (Solo Producer) | elena@vancerealty.example | (213) 555-0102 | Downtown Los Angeles | Prospect | Cold Email 1 |
| Harbor Coast Title & Escrow | Title & Escrow | partners@harborcoasttitle.example | (562) 555-0236 | Long Beach | Prospect | Cold Email 1 |

---

## Phase 3: Outbound Outreach Sequences

### Sequence A: Local Mortgage Brokers & Sponsors

* **Touch 1: Cold Email (Day 1)**
  * **Subject:** Sponsorship opening on Pasadena & LA real estate listings
  * **Body:**  
    Hi [First Name],  
    We recently launched BarrioList, a clean, high-speed property search site focused specifically on buyers in Pasadena, Los Angeles, and Long Beach.  
    Unlike large national portals that pack pages with distracting banner networks, we feature only **one exclusive sponsor** per category. When active buyers run search filters for local properties, our `SponsorBanner` puts your custom lending rates or approval offer directly in front of them.  
    We have 2 founding partner spots available for next month. Do you have 5 minutes this Thursday afternoon to see the placement live?  
    Best,  
    Gabriela Avila  
    [Link to live preview / demo]

* **Touch 2: Value Demonstration (Day 4)**
  * **Subject:** Re: Sponsorship opening on Pasadena & LA listings
  * **Body:**  
    Hi [First Name],  
    Following up on this with a quick look: I created a mock preview of how [Company Name]'s pre-approval callout looks directly underneath the active search filters for Pasadena (`91104`): [Link to demo preview].  
    Let me know if you’d like to claim this territory before we open it to other lenders in Los Angeles County.

* **Touch 3: Final Break-Up Call (Day 8)**
  * **Subject:** Closing partner allocations for Pasadena & LA
  * **Body:**  
    Hi [First Name],  
    Closing out our founding sponsor roster for the month by end of day Friday. If you're open to securing exclusive placement for your loan officers, let me know today. If not, no worries at all—I'll keep you posted down the line.

### Sequence B: Listing Realtors

* **Touch 1: Direct Recognition (Day 1)**
  * **Subject:** Featuring your listing at 1428 Elm Avenue
  * **Body:**  
    Hi [First Name],  
    Saw your active listing at 1428 Elm Avenue in Pasadena—clean presentation on that property.  
    We run BarrioList, a dedicated property engine for Los Angeles County buyers. We are offering verified local agents a featured card in our primary results grid for 30 days at no cost.  
    Key difference from Zillow/Redfin: every inquiry on your card routes **directly to your cell/email**, with zero lead-poaching or competing agent forms.  
    Can I add 1428 Elm Avenue to this week’s featured row? Just reply "yes" and I’ll have it live this afternoon.

* **Touch 2: Analytics / Proof (Day 5)**
  * **Subject:** Traffic update for 1428 Elm Avenue
  * **Body:**  
    Hi [First Name],  
    Quick update: your listing card is currently live and receiving direct buyer clicks here: [Link to Live Listing Grid].  
    I’d love to walk you through our monthly agent partner profile so all your future listings get automatic priority sorting and 100% direct lead routing. Free for a brief call tomorrow at 10 AM?

---

## Phase 4: Pitching, Demonstration & Onboarding

### 10-Minute Screen-Share Playbook
1. **Minutes 1–2 (Acknowledge the Problem):** Contrast slow, ad-cluttered aggregators full of layout shifts and third-party lead resale against a buyer-focused search interface.
2. **Minutes 3–5 (Show the Live Platform):** Demonstrate sub-second search filter speeds, high-contrast mobile property cards, and `SponsorBanner` visibility directly beneath search controls.
3. **Minutes 6–8 (Deliver the Exclusivity Offer):** Explain the hard category cap per zip code/county so sponsor viewability and click-through rates are never diluted by competitors.
4. **Minutes 9–10 (Lock in the Start Date):** Close with a low-risk founding offer (**50% discount on Month 1** with no long-term lock-in) and confirm launch date.

### Partner Onboarding Checklist
1. **Billing Setup:** Send an auto-renewing monthly **Stripe Payment Link**.
2. **Asset Collection:** Collect square SVG/PNG logo (minimum `200×200px`), headline copy (max 60–65 characters), CTA button label, and UTM-tagged destination URL (`?utm_source=barriolist&utm_medium=header_banner&utm_campaign=founding_sponsor`).
3. **Database Provisioning:** Record the verified partner details in `server/db/init.sql` (`id`, `business_name`, `headline`, `cta_text`, `target_url`, `logo_url`, `logo_alt`) or via the internal admin endpoint.
4. **Launch Confirmation:** Email the partner a live placement screenshot and direct URL link verifying their active banner or featured listing.

---

## Phase 5: Retention, Reporting & Referral Flywheel

### Monthly & Quarterly Retention Cadence
1. **Automated First-of-Month Analytics Report:**
   * Total page impressions on views rendering their `SponsorBanner` or `PropertyCard`.
   * Total unique outbound link clicks tracked via UTM parameters.
   * Calculated **Effective Cost Per Click** ($\text{eCPC} = \frac{\text{Monthly Spend}}{\text{Unique Outbound Clicks}}$) benchmarked against standard Google/Facebook real estate ad CPCs (**$2.50–$4.50 CPC**).
2. **Quarterly Strategy Review Call:**
   * Review 90-day conversion trends and refresh seasonal banner copy (e.g., rotating from *"Spring Rate Locks"* to *"Fall Refinance Specials"*).
3. **Realtor-to-Lender Referral Flywheel:**
   * Ask active realtor partners: *"Which preferred lender do you trust most for fast closes?"*
   * Send warm outreach to the referred loan officer: *"[Realtor Name] suggested we reach out about featuring your mortgage team alongside their active listings on BarrioList."*
