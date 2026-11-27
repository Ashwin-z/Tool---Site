import type { LineItem } from "@/lib/business-docs";

/**
 * Profession invoice templates. Each one is a real, usable starting point:
 * the generator opens pre-filled with the line items and terms below.
 *
 * Rates are illustrative examples in USD so the preview shows realistic
 * totals — every page tells the user to replace them with their own.
 * Keep each entry specific to the trade; generic copy here would repeat the
 * "scaled content" problem the old blog had.
 */
export type InvoiceTemplate = {
  slug: string;
  profession: string;
  /** Who this is for, one line. */
  audience: string;
  intro: string;
  billing: string;
  items: LineItem[];
  terms: string;
  notes: string;
  tips: string[];
  faqs: { q: string; a: string }[];
};

export const INVOICE_TEMPLATES: InvoiceTemplate[] = [
  {
    slug: "freelance-web-developer",
    profession: "Web Developer",
    audience: "Freelance web developers and small dev studios",
    intro:
      "Web projects usually mix a fixed build price with hourly extras and recurring costs like hosting. This template separates them so the client sees exactly what is one-off and what repeats.",
    billing: "Milestones (deposit, launch, handover) for builds; hourly for changes; monthly for maintenance.",
    items: [
      { description: "Website design & development – milestone 2 of 3 (pages built, CMS set up)", quantity: 1, rate: 1500 },
      { description: "Additional feature: booking form integration", quantity: 6, rate: 45 },
      { description: "Monthly maintenance & security updates (December)", quantity: 1, rate: 120 },
    ],
    terms: "Milestone payments are due within 7 days. Source files and admin access are handed over after the final payment.",
    notes: "Change requests outside the agreed scope are billed hourly.",
    tips: [
      "Tie each milestone invoice to something the client can see — a staging link or a launched page — so approval is easy.",
      "Put hosting, domains and plugin licences on their own lines; clients often pay these to a different budget.",
      "State in the terms when you hand over code and credentials. It's the strongest incentive to pay on time.",
    ],
    faqs: [
      {
        q: "Should a web developer charge hourly or per project?",
        a: "Most freelancers quote builds per project (so the client knows the cost up front) and bill changes or maintenance hourly. Invoicing in milestones keeps cash coming in during long projects.",
      },
      {
        q: "How much deposit should I ask for?",
        a: "30–50% before starting is common for new clients. Invoice it as “Milestone 1 – deposit” so it's clearly part of the project total.",
      },
    ],
  },
  {
    slug: "graphic-designer",
    profession: "Graphic Designer",
    audience: "Freelance graphic designers, brand and logo designers",
    intro:
      "Design invoices go wrong when revisions and usage rights aren't written down. This template lists the deliverable, the included revision rounds and any extra rounds as separate lines.",
    billing: "Per project or per deliverable; extra revision rounds billed individually.",
    items: [
      { description: "Logo design – 3 initial concepts, 2 revision rounds", quantity: 1, rate: 450 },
      { description: "Brand style guide (colours, typography, logo usage)", quantity: 1, rate: 250 },
      { description: "Additional revision round", quantity: 1, rate: 60 },
      { description: "Social media kit – profile & cover images (5 platforms)", quantity: 1, rate: 120 },
    ],
    terms: "Payment due within 14 days. Final files (AI, SVG, PNG) and full usage rights transfer on receipt of payment.",
    notes: "Thank you — it was a pleasure designing your brand.",
    tips: [
      "Write how many revision rounds were included. Billing an extra round is much easier when the original scope is on paper.",
      "Say when usage rights transfer. “On full payment” is standard and protects you.",
      "If you used paid fonts or stock images, list them separately so the client knows those licences are theirs.",
    ],
    faqs: [
      {
        q: "Should I send final files before or after payment?",
        a: "Send watermarked or low-resolution previews for approval, then the final source files after payment. Put this in your terms so it doesn't feel personal.",
      },
      {
        q: "How do I bill for a rush job?",
        a: "Add a separate line such as “Rush delivery (48 hours) – 25%”. Keeping it separate makes the premium visible and justifiable.",
      },
    ],
  },
  {
    slug: "photographer",
    profession: "Photography",
    audience: "Wedding, event, portrait and product photographers",
    intro:
      "Photography invoices usually combine a session fee, editing, deliverables and travel. Breaking them out shows the client what they're paying for beyond the hours with a camera.",
    billing: "Package price or session fee plus per-image or per-hour extras; booking deposit up front.",
    items: [
      { description: "Event photography – 6 hours coverage", quantity: 1, rate: 900 },
      { description: "Editing & colour grading – 300 delivered images", quantity: 1, rate: 350 },
      { description: "Second shooter (4 hours)", quantity: 4, rate: 50 },
      { description: "Travel (round trip, 80 miles)", quantity: 80, rate: 0.7 },
    ],
    terms: "The booking deposit is non-refundable. The balance is due 7 days before the event. Online gallery delivered within 3 weeks.",
    notes: "Images are licensed for personal use. Commercial use requires a separate licence.",
    tips: [
      "Show the deposit already paid using “Amount already paid” so the balance due is unmistakable.",
      "State the usage licence (personal vs commercial). Product and brand shoots should be priced higher for commercial rights.",
      "List delivery timing — clients chase photographers when they don't know when to expect the gallery.",
    ],
    faqs: [
      {
        q: "When should a photographer send the final invoice?",
        a: "For weddings and events, the balance is commonly due before the event date. For product shoots, invoice on delivery of the edited images.",
      },
      {
        q: "How do I invoice mileage?",
        a: "Add a line with the miles or kilometres as the quantity and your per-mile rate as the price, as in this template.",
      },
    ],
  },
  {
    slug: "video-editor",
    profession: "Video Editing",
    audience: "Freelance video editors and YouTube editors",
    intro:
      "Video work is billed per finished minute, per video or per hour — and the extras (motion graphics, colour, captions) are where scope creeps. Put each on its own line.",
    billing: "Per video for recurring YouTube clients; per hour or per finished minute for one-off projects.",
    items: [
      { description: "YouTube video edit – 12 min finished length", quantity: 4, rate: 120 },
      { description: "Custom thumbnail design", quantity: 4, rate: 25 },
      { description: "Burned-in captions / subtitles", quantity: 4, rate: 15 },
      { description: "Motion graphics intro (one-time)", quantity: 1, rate: 150 },
    ],
    terms: "Payment due within 7 days. Two rounds of revisions per video are included; further changes are billed at $35/hour.",
    notes: "Raw project files are archived for 60 days after delivery.",
    tips: [
      "For retainer clients, invoice monthly with one line per video and its title or upload date.",
      "State how many revisions are included per video — the biggest time sink in editing.",
      "Say how long you keep raw files, so a request six months later isn't free work.",
    ],
    faqs: [
      {
        q: "How do video editors usually charge?",
        a: "Per finished video for regular creators, per hour for complex or unpredictable work, and sometimes per finished minute for long-form content.",
      },
      {
        q: "Should I charge for music licences?",
        a: "If you buy a track for the client, add it as its own line at cost or with a small handling fee.",
      },
    ],
  },
  {
    slug: "freelance-writer",
    profession: "Freelance Writer",
    audience: "Copywriters, content writers and ghostwriters",
    intro:
      "Writing is usually billed per word or per piece. Listing each article with its title and word count makes approval quick and avoids “which article was this?” emails.",
    billing: "Per word or per article; monthly invoice for retainer clients.",
    items: [
      { description: "Blog article: “How to choose a CRM” – 1,500 words", quantity: 1500, rate: 0.1 },
      { description: "Blog article: “Email marketing checklist” – 1,200 words", quantity: 1200, rate: 0.1 },
      { description: "SEO meta titles & descriptions (10 pages)", quantity: 10, rate: 8 },
    ],
    terms: "Payment due within 14 days. Copyright transfers to the client on full payment.",
    notes: "One round of edits is included per piece.",
    tips: [
      "Put the word count in the quantity column and your per-word rate in the price column — totals calculate themselves.",
      "Include the article title in each line so the client's accounts team can match it.",
      "State when copyright transfers. For ghostwriting this matters even more.",
    ],
    faqs: [
      {
        q: "Should I charge per word or per article?",
        a: "Per word is transparent for variable lengths; per article works when the client wants a fixed budget. Many writers move to per-article pricing as they get faster.",
      },
      {
        q: "Do I invoice for research time?",
        a: "Build it into your rate for normal articles. For heavy research or interviews, add a separate line so the client sees the extra effort.",
      },
    ],
  },
  {
    slug: "social-media-manager",
    profession: "Social Media Manager",
    audience: "Freelance social media managers and small agencies",
    intro:
      "Social media management is a monthly retainer with add-ons. This template shows the retainer, ad spend handled separately, and one-off extras so the client never confuses your fee with their ad budget.",
    billing: "Monthly retainer in advance; ad spend passed through or paid directly by the client.",
    items: [
      { description: "Social media management – January (3 platforms, 12 posts each)", quantity: 1, rate: 600 },
      { description: "Short-form video creation (Reels / TikTok)", quantity: 4, rate: 40 },
      { description: "Paid ads management fee (15% of $1,000 ad spend)", quantity: 1, rate: 150 },
    ],
    terms: "Retainer is invoiced in advance and due on the 1st of each month. Ad spend is charged directly to the client's ad account.",
    notes: "Monthly performance report attached separately.",
    tips: [
      "Invoice the retainer at the start of the month, not the end — it's the industry norm and protects your cash flow.",
      "Never mix ad spend with your fee on one line. Show your management fee separately.",
      "Name the month and platforms in the line description for clean bookkeeping on the client side.",
    ],
    faqs: [
      {
        q: "Should social media managers bill in advance?",
        a: "Yes, retainers are normally billed in advance for the coming month, with a notice period (often 30 days) for cancellation.",
      },
      {
        q: "How do I charge for ad management?",
        a: "Commonly as a percentage of ad spend or a flat monthly fee, invoiced separately from the ad spend itself.",
      },
    ],
  },
  {
    slug: "consultant",
    profession: "Consulting",
    audience: "Independent consultants and advisors",
    intro:
      "Consulting invoices need to show time, deliverables and expenses clearly enough that a finance team approves them without questions. Each line here names the work stream and the period.",
    billing: "Day rate or hourly; fixed fee for defined deliverables; expenses at cost.",
    items: [
      { description: "Strategy consulting – workshop facilitation (day rate)", quantity: 2, rate: 1200 },
      { description: "Market analysis report – deliverable", quantity: 1, rate: 2500 },
      { description: "Follow-up advisory calls (hours)", quantity: 3, rate: 175 },
      { description: "Travel expenses at cost (receipts attached)", quantity: 1, rate: 340 },
    ],
    terms: "Payment due within 30 days. Please quote the invoice number and PO number with payment.",
    notes: "Thank you for the opportunity to support this project.",
    tips: [
      "Ask the client for a PO number before you start and put it in the Reference field — big companies won't pay without it.",
      "List expenses “at cost” and attach receipts. It avoids a round of questions from accounts payable.",
      "Use 30-day terms for corporate clients; they rarely pay faster anyway, and it sets realistic expectations.",
    ],
    faqs: [
      {
        q: "Should a consultant charge a day rate or hourly?",
        a: "Day rates suit workshops and on-site work; hourly suits ad-hoc advice. Fixed fees for defined deliverables often earn more because they reward your experience, not your time.",
      },
      {
        q: "How do I bill expenses?",
        a: "Add them as separate lines at cost, or with an agreed admin percentage, and attach receipts.",
      },
    ],
  },
  {
    slug: "virtual-assistant",
    profession: "Virtual Assistant",
    audience: "Virtual assistants and remote admin support",
    intro:
      "VAs usually bill blocks of hours or a monthly package. This template shows the package, any hours over it, and the period covered — the three things clients check.",
    billing: "Pre-paid hour packages or monthly retainer; overage billed hourly.",
    items: [
      { description: "VA support package – 20 hours (November)", quantity: 1, rate: 400 },
      { description: "Additional hours above package", quantity: 3.5, rate: 22 },
      { description: "Inbox setup & email templates (one-time project)", quantity: 1, rate: 90 },
    ],
    terms: "Packages are paid in advance. Unused hours roll over for one month only.",
    notes: "Time log available on request.",
    tips: [
      "Quantities don't have to be whole numbers — 3.5 hours is fine.",
      "Say whether unused package hours roll over. It prevents an awkward conversation later.",
      "Offer a time log on request. It builds trust with clients who are new to remote help.",
    ],
    faqs: [
      {
        q: "How do I get paid by overseas clients?",
        a: "Most VAs use Payoneer, Wise or PayPal. Put the exact payment details in the terms box so the client can pay without asking.",
      },
      {
        q: "Should I bill weekly or monthly?",
        a: "Monthly is simpler for both sides once trust is built. For new clients, weekly or pre-paid packages reduce your risk.",
      },
    ],
  },
  {
    slug: "contractor",
    profession: "Contractor",
    audience: "General contractors and building trades",
    intro:
      "Contractor invoices need labour, materials and progress payments clearly separated — clients and lenders both look for them. This template follows that structure.",
    billing: "Progress billing by stage or percentage complete, with labour and materials itemised.",
    items: [
      { description: "Kitchen renovation – stage 2 of 3 (cabinets & countertops installed)", quantity: 1, rate: 6500 },
      { description: "Materials: quartz countertop, 32 sq ft", quantity: 32, rate: 75 },
      { description: "Labour – electrical rough-in (hours)", quantity: 10, rate: 85 },
      { description: "Waste disposal & skip hire", quantity: 1, rate: 350 },
    ],
    terms: "Progress payment due within 7 days of this invoice. Work on the next stage begins once payment is received.",
    notes: "Change orders signed during this stage are included above.",
    tips: [
      "Name the stage and what's complete so the client can check before paying.",
      "Keep materials separate from labour — some clients finance or claim them differently.",
      "Make clear that work on the next stage starts after payment. It's standard and keeps the project funded.",
    ],
    faqs: [
      {
        q: "What is progress billing?",
        a: "Invoicing a share of the total as each stage of the job is completed, instead of one bill at the end. It keeps cash flowing on long jobs.",
      },
      {
        q: "Should I include change orders on the invoice?",
        a: "Yes — list each approved change order as its own line with a reference to the signed change.",
      },
    ],
  },
  {
    slug: "plumber",
    profession: "Plumbing",
    audience: "Plumbers and heating engineers",
    intro:
      "Plumbing jobs are often a call-out fee, labour by the hour and parts. Customers pay faster when they can see each part replaced on its own line.",
    billing: "Call-out or diagnostic fee, hourly labour, and parts at cost plus markup.",
    items: [
      { description: "Call-out fee (weekday)", quantity: 1, rate: 85 },
      { description: "Labour – replace leaking water heater valve (hours)", quantity: 1.5, rate: 95 },
      { description: "Part: temperature & pressure relief valve", quantity: 1, rate: 32 },
      { description: "Part: copper fittings & PTFE tape", quantity: 1, rate: 14 },
    ],
    terms: "Payment due on completion. Parts are covered by the manufacturer's warranty; workmanship is guaranteed for 12 months.",
    notes: "Thank you for choosing us. Save this invoice for your warranty.",
    tips: [
      "List each part separately — it's the first thing customers question on a plumbing bill.",
      "Mention your workmanship guarantee. It's a selling point and reduces disputes.",
      "For emergency call-outs, put the out-of-hours rate on its own line so the premium is clear.",
    ],
    faqs: [
      {
        q: "Should plumbers charge a call-out fee?",
        a: "Most do, especially for diagnostics. Some deduct it from the job if the customer goes ahead — say so on the quote and invoice.",
      },
      {
        q: "Can I use this as a receipt when the customer pays on the spot?",
        a: "Yes — create the invoice, then use “Make receipt for this” to issue a receipt marked PAID with the same lines.",
      },
    ],
  },
  {
    slug: "electrician",
    profession: "Electrician",
    audience: "Electricians and electrical contractors",
    intro:
      "Electrical work needs clear descriptions of what was installed or tested — customers often need the invoice for insurance, landlords or inspections.",
    billing: "Hourly labour plus materials, or fixed price per installation.",
    items: [
      { description: "Install 6 LED recessed downlights (fixed price)", quantity: 6, rate: 65 },
      { description: "Consumer unit / panel inspection & test report", quantity: 1, rate: 150 },
      { description: "Materials: cable, connectors, fire-rated housings", quantity: 1, rate: 88 },
    ],
    terms: "Payment due within 7 days. Inspection certificate issued on receipt of payment.",
    notes: "All work completed to current wiring regulations.",
    tips: [
      "Describe exactly what was installed and where — the invoice often doubles as a record for inspections.",
      "If you issue a certificate, say when it's released (commonly on payment).",
      "Fixed prices per fitting look simpler to customers than hours plus materials.",
    ],
    faqs: [
      {
        q: "Do I need to list materials separately?",
        a: "It's good practice, especially for larger jobs. For small fixed-price jobs, a single line including materials is fine.",
      },
      {
        q: "Can I add my licence number?",
        a: "Yes — put it in the Tax ID / registration field or in the notes so it prints on every invoice.",
      },
    ],
  },
  {
    slug: "cleaning-service",
    profession: "Cleaning Service",
    audience: "House cleaners, office cleaning and end-of-tenancy services",
    intro:
      "Cleaning businesses often bill regular visits plus one-off deep cleans and extras. This template lists each visit date so clients can match the invoice to their calendar.",
    billing: "Per visit or per hour for regular cleans; fixed price for deep and move-out cleans.",
    items: [
      { description: "Regular home clean – 3 hrs (visits: 3, 10, 17, 24 Nov)", quantity: 4, rate: 90 },
      { description: "Inside oven clean (add-on)", quantity: 1, rate: 35 },
      { description: "Interior window cleaning (add-on)", quantity: 1, rate: 40 },
    ],
    terms: "Payment due within 7 days. Cancellations with less than 24 hours' notice are charged at 50%.",
    notes: "Thank you! Your next visit is scheduled for 1 December.",
    tips: [
      "List visit dates in the description — it heads off “did you come on the 10th?” questions.",
      "Put your cancellation policy in the terms. Late cancellations are the biggest leak in cleaning revenue.",
      "Show add-ons separately so clients see the value and are more likely to book them again.",
    ],
    faqs: [
      {
        q: "Should cleaners charge per hour or per job?",
        a: "Per hour for regular cleans where scope is consistent; per job for deep cleans and move-outs so the client knows the cost up front.",
      },
      {
        q: "How often should I invoice regular clients?",
        a: "Weekly or monthly. Monthly invoices with all visit dates listed are easiest for clients to pay.",
      },
    ],
  },
  {
    slug: "landscaping",
    profession: "Landscaping & Lawn Care",
    audience: "Lawn care, gardening and landscaping businesses",
    intro:
      "Lawn care is recurring and seasonal; landscaping is project work with plants and materials. This template covers a month of mowing visits plus a small planting job.",
    billing: "Per visit for maintenance; project price with plants and materials for landscaping.",
    items: [
      { description: "Lawn mowing & edging – weekly visits (October)", quantity: 4, rate: 45 },
      { description: "Hedge trimming", quantity: 1, rate: 120 },
      { description: "Plants: 10 boxwood shrubs (installed)", quantity: 10, rate: 28 },
      { description: "Mulch – 2 cubic yards, delivered & spread", quantity: 2, rate: 65 },
    ],
    terms: "Payment due within 14 days. Plants are guaranteed for 30 days if watered as advised.",
    notes: "Autumn leaf clean-up is available — reply to book.",
    tips: [
      "Use the notes to upsell the next seasonal service — it's free marketing on every invoice.",
      "Say how long plants are guaranteed and under what conditions.",
      "Quantity × unit price works well for mulch, soil and turf by the yard or square metre.",
    ],
    faqs: [
      {
        q: "Should I bill lawn care monthly?",
        a: "Monthly invoicing with the number of visits listed is the most common and the easiest to collect.",
      },
      {
        q: "How do I handle materials I buy for the job?",
        a: "Add them as separate lines with your markup included, or at cost plus a stated handling fee.",
      },
    ],
  },
  {
    slug: "handyman",
    profession: "Handyman",
    audience: "Handymen and property maintenance services",
    intro:
      "Handyman work is many small jobs in one visit. Listing each task — rather than “labour 4 hours” — shows the customer how much got done.",
    billing: "Hourly or per task, with a minimum charge per visit.",
    items: [
      { description: "Mount TV on wall (customer-supplied bracket)", quantity: 1, rate: 85 },
      { description: "Assemble flat-pack wardrobe", quantity: 1, rate: 110 },
      { description: "Repair & repaint drywall patch", quantity: 1, rate: 75 },
      { description: "Replace door handles & hinges", quantity: 3, rate: 25 },
    ],
    terms: "Payment due on completion by cash, card or bank transfer. Minimum charge per visit: $80.",
    notes: "Thanks! Book your next visit any time.",
    tips: [
      "List every task. Customers happily pay for a list of finished jobs; they question a lump of hours.",
      "State your minimum call-out charge so small jobs stay worth your time.",
      "Use the Receipt Generator when the customer pays on the spot.",
    ],
    faqs: [
      {
        q: "Hourly or per task for handyman work?",
        a: "Per task is easier for customers to accept and often earns more once you're quick at common jobs. Use hourly for unpredictable repairs.",
      },
      {
        q: "Do I need to charge sales tax?",
        a: "It depends on where you work and what you do. Check your local rules; if needed, set the tax rate in the generator.",
      },
    ],
  },
  {
    slug: "painter",
    profession: "Painting",
    audience: "Painting and decorating contractors",
    intro:
      "Painting jobs are priced by room or area, with prep and materials on top. This template itemises rooms, prep and paint so the customer sees the full picture.",
    billing: "Per room or per square foot/metre, plus prep and materials.",
    items: [
      { description: "Living room – walls & ceiling, 2 coats", quantity: 1, rate: 650 },
      { description: "Bedroom – walls, 2 coats", quantity: 2, rate: 380 },
      { description: "Surface prep: filling, sanding, masking", quantity: 1, rate: 180 },
      { description: "Paint & materials (premium washable emulsion)", quantity: 1, rate: 240 },
    ],
    terms: "Balance due on completion. Touch-ups within 14 days are free of charge.",
    notes: "Leftover paint has been labelled and left with you for future touch-ups.",
    tips: [
      "Price by room on the invoice even if you estimated by area — it's easier for customers to check.",
      "Show prep work as its own line. It's skilled work customers don't see in the final result.",
      "Mention the paint brand or grade; it justifies the materials line.",
    ],
    faqs: [
      {
        q: "Should painters take a deposit?",
        a: "Commonly yes, to cover materials — often 20–30%. Show it under “Amount already paid” on the final invoice.",
      },
      {
        q: "How do I price exterior work?",
        a: "Usually by area or by elevation, with access equipment (scaffold, lifts) as a separate line.",
      },
    ],
  },
  {
    slug: "tutor",
    profession: "Tutoring",
    audience: "Private tutors, music teachers and online coaches",
    intro:
      "Tutors usually bill per lesson or in packages. Listing the student, subject and lesson dates makes the invoice easy for parents to check and pay.",
    billing: "Per lesson, or a discounted block of lessons paid in advance.",
    items: [
      { description: "Maths tutoring (GCSE) – 1 hr lessons: 4, 11, 18, 25 Nov", quantity: 4, rate: 40 },
      { description: "Mock exam paper marking & feedback", quantity: 1, rate: 25 },
    ],
    terms: "Payment due before the first lesson of the next month. Lessons cancelled with less than 24 hours' notice are charged in full.",
    notes: "Student: Sara A. — great progress on algebra this month!",
    tips: [
      "Put the student's name in the notes when the parent is the one paying.",
      "A short progress note on the invoice keeps parents engaged and makes renewals easy.",
      "Offer a package (e.g. 10 lessons) at a small discount, invoiced in advance.",
    ],
    faqs: [
      {
        q: "Should tutors charge in advance?",
        a: "Many do — either per month in advance or for a block of lessons. It reduces no-shows and late payments.",
      },
      {
        q: "Can I invoice in my local currency?",
        a: "Yes, choose any of 25+ currencies including GBP, PKR, INR, AED and more.",
      },
    ],
  },
  {
    slug: "personal-trainer",
    profession: "Personal Trainer",
    audience: "Personal trainers and fitness coaches",
    intro:
      "Training is sold in sessions and packages, with online programmes on the side. This template shows a session pack and a programme so clients see both.",
    billing: "Session packs paid in advance; monthly fee for online coaching.",
    items: [
      { description: "Personal training – 10-session pack (60 min)", quantity: 1, rate: 550 },
      { description: "Custom 8-week nutrition & training plan", quantity: 1, rate: 120 },
    ],
    terms: "Session packs are paid in advance and valid for 3 months. Sessions cancelled with less than 12 hours' notice are counted as used.",
    notes: "Your next check-in is booked — keep it up!",
    tips: [
      "Write how long a session pack is valid. Unused sessions are a common dispute.",
      "Put your cancellation rule in the terms, not just in conversation.",
      "Selling packs in advance smooths your income — invoice them before the first session.",
    ],
    faqs: [
      {
        q: "How should personal trainers invoice?",
        a: "Most sell packs paid up front. Issue an invoice (or a receipt if they've paid) listing the pack and its validity period.",
      },
      {
        q: "Can I take card payments?",
        a: "Put your payment link (Stripe, PayPal, Square or local options) in the terms box so clients can pay straight from the PDF.",
      },
    ],
  },
  {
    slug: "catering",
    profession: "Catering",
    audience: "Caterers, home bakers and event food businesses",
    intro:
      "Catering is priced per head with staff, equipment and delivery on top. This template uses guest count as the quantity so the total updates if numbers change.",
    billing: "Per guest for food; separate lines for service staff, rentals and delivery; deposit to confirm the date.",
    items: [
      { description: "Buffet menu B – per guest", quantity: 80, rate: 28 },
      { description: "Service staff (4 staff × 5 hours)", quantity: 20, rate: 25 },
      { description: "Equipment hire: chafing dishes, linens", quantity: 1, rate: 180 },
      { description: "Delivery & setup", quantity: 1, rate: 75 },
    ],
    terms: "A 30% deposit confirms the booking. Final guest numbers are due 7 days before the event; the balance is due 3 days before.",
    notes: "Dietary requirements noted: 6 vegetarian, 2 gluten-free.",
    tips: [
      "Put guest count in the quantity column — when numbers change, the invoice updates instantly.",
      "Set a deadline for final numbers in your terms.",
      "Record dietary requirements in the notes so they're confirmed in writing.",
    ],
    faqs: [
      {
        q: "When should a caterer get paid?",
        a: "Typically a deposit at booking and the balance a few days before the event, so food and staff costs are covered.",
      },
      {
        q: "Should I charge tax on catering?",
        a: "In many places catering is taxable. Check your local rules and set the rate in the generator if needed.",
      },
    ],
  },
  {
    slug: "translator",
    profession: "Translation",
    audience: "Freelance translators and interpreters",
    intro:
      "Translation is billed per source word, with minimum fees, rush surcharges and certification as extras. This template lays out a typical document job.",
    billing: "Per source word with a minimum charge; hourly for proofreading and interpreting.",
    items: [
      { description: "Translation EN → AR, legal contract (source words)", quantity: 3200, rate: 0.12 },
      { description: "Certified translation statement", quantity: 1, rate: 25 },
      { description: "Rush delivery surcharge (24h) – 25%", quantity: 1, rate: 96 },
    ],
    terms: "Payment due within 14 days. Minimum charge per job: $40.",
    notes: "Word count based on the source document supplied on 12 Nov.",
    tips: [
      "Say whether the count is source or target words — it changes the total.",
      "Show the rush surcharge as its own line so it's clearly optional.",
      "Note the date of the source file you counted, in case the client sends a revised version.",
    ],
    faqs: [
      {
        q: "Source words or target words?",
        a: "Source words are more common because the price can be fixed before you start. Agree it with the client and write it on the invoice.",
      },
      {
        q: "Can the PDF show Arabic or Urdu text?",
        a: "The PDF uses a standard Latin font, so non-Latin text in item names won't print correctly. Write descriptions in English (as in this template).",
      },
    ],
  },
];

export function getInvoiceTemplate(slug: string): InvoiceTemplate | undefined {
  return INVOICE_TEMPLATES.find((t) => t.slug === slug);
}
