import * as React from "react"


import { motion, AnimatePresence } from "framer-motion"
import "./dlight.css"
// Lottie is browser-only. Keep the browser-only dependency out of server-side rendering.
let lottieModulePromise: Promise<any> | null = null
function loadLottieInBrowser(): Promise<any> {
    if (typeof window === "undefined") return Promise.resolve(null)
    if (!lottieModulePromise) {
        lottieModulePromise = import("lottie-web")
            .then((module) => module.default ?? module)
            .catch((error) => {
                lottieModulePromise = null // allow retry after a transient error
                throw error
            })
    }
    return lottieModulePromise
}

type Message = {
    role: "system" | "user" | "assistant"

    content: string

    showCareerForm?: boolean
}

type LeadData = {
    lead_type?: string

    recommended_expert?: string

    client_name?: string

    company?: string

    email?: string

    phone?: string

    project_type?: string

    timeline?: string

    budget_range?: string

    client_need?: string

    next_step?: string

    summary?: string

    resume_link?: string

    portfolio_link?: string
}

// Independent header player: mounts when the full chat UI becomes visible.
// This keeps the Closed State Lottie separate from the Loading Lottie.
function DLightHeaderLottie({ source }: { source: string }) {
    const containerRef = React.useRef<HTMLDivElement | null>(null)

    React.useEffect(() => {
        const container = containerRef.current
        if (!container) return
        container.innerHTML = ""
        if (!source) return

        let cancelled = false
        let animation: any = null
        loadLottieInBrowser()
            .then((lottie) => {
                if (cancelled || !lottie || !container.isConnected) return
                animation = lottie.loadAnimation({
                    container,
                    renderer: "svg",
                    loop: true,
                    autoplay: true,
                    path: source,
                    rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
                })
            })
            .catch((error) => {
                if (!cancelled)
                    console.error("D-Light header Lottie failed:", error)
            })
        return () => {
            cancelled = true
            animation?.destroy()
            container.innerHTML = ""
        }
    }, [source])

    return (
        <div
            ref={containerRef}
            style={{
                height: 68,
                flexShrink: 0,
                pointerEvents: "none",
            }}
            aria-label="D-Light character"
        />
    )
}

type DLightProps = {
    characterImage?: string
    characterAnimation?: string
    characterAnimationUrl?: string
    loadingAnimation?: string
    loadingAnimationUrl?: string
    delightIconAnimation?: string
    delightIconAnimationUrl?: string
    web3FormsKey?: string
    amayLinkedIn?: string
    abhayLinkedIn?: string
    amarLinkedIn?: string
    kedarLinkedIn?: string
    apiBase?: string
}

export default function DLightOpenRouterChat(props: DLightProps) {
    const {
        characterImage,
        characterAnimation,
        characterAnimationUrl,
        loadingAnimation,
        loadingAnimationUrl,
        delightIconAnimation,
        delightIconAnimationUrl,
        web3FormsKey,
        amayLinkedIn,
        abhayLinkedIn,
        amarLinkedIn,
        kedarLinkedIn,
    } = props

    const API_BASE = (props.apiBase || "https://vitamind-dlight-api.innovation-6f1.workers.dev").replace(/\/$/, "")

    // Floating D-Light launcher uses a Lottie/Bodymovin JSON animation.
    // Existing characterImage is retained ONLY for avatars inside chat bubbles/header.
    const launcherAnimationRef = React.useRef<HTMLDivElement | null>(null)
    const [launcherAnimationReady, setLauncherAnimationReady] =
        React.useState(false)
    const launcherAnimationSource =
        characterAnimation || characterAnimationUrl || ""
    // Separate animation for the three-second opening screen.
    const loadingAnimationSource = loadingAnimation || loadingAnimationUrl || ""
    // The header has its own independent Lottie file.
    const delightIconSource =
        delightIconAnimation || delightIconAnimationUrl || ""

    React.useEffect(() => {
        const container = launcherAnimationRef.current
        if (!container) return
        container.innerHTML = ""
        setLauncherAnimationReady(false)
        if (!launcherAnimationSource) return

        let cancelled = false
        let animation: any = null
        loadLottieInBrowser()
            .then((lottie) => {
                if (cancelled || !lottie || !container.isConnected) return
                animation = lottie.loadAnimation({
                    container,
                    renderer: "svg",
                    loop: true,
                    autoplay: true,
                    path: launcherAnimationSource,
                    rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
                })
                const onReady = () => {
                    if (!cancelled) setLauncherAnimationReady(true)
                }
                const onError = () => {
                    if (!cancelled) setLauncherAnimationReady(false)
                }
                animation.addEventListener("DOMLoaded", onReady)
                animation.addEventListener("data_failed", onError)
            })
            .catch((error) => {
                if (!cancelled)
                    console.error("D-Light launcher Lottie failed:", error)
            })
        return () => {
            cancelled = true
            animation?.destroy()
            container.innerHTML = ""
        }
    }, [launcherAnimationSource])

    const [open, setOpen] = React.useState(false)
    // Show the welcome animation for 5 seconds on each opening when configured.
    const [showOpeningAnimation, setShowOpeningAnimation] =
        React.useState(false)
    const openingAnimationRef = React.useRef<HTMLDivElement | null>(null)

    const openChat = () => {
        setShowOpeningAnimation(Boolean(loadingAnimationSource))
        setOpen(true)
    }

    React.useEffect(() => {
        if (!open) {
            setShowOpeningAnimation(false)
            return
        }
        const timeout = window.setTimeout(
            () => setShowOpeningAnimation(false),
            5000
        )
        return () => window.clearTimeout(timeout)
    }, [open])

    // The loading animation uses its own player. The header animation has
    // its own mount lifecycle and always uses the Closed State Lottie.
    React.useEffect(() => {
        if (!open || !showOpeningAnimation || !loadingAnimationSource) return
        const container = openingAnimationRef.current
        if (!container) return
        container.innerHTML = ""

        let cancelled = false
        let animation: any = null
        loadLottieInBrowser()
            .then((lottie) => {
                if (cancelled || !lottie || !container.isConnected) return
                animation = lottie.loadAnimation({
                    container,
                    renderer: "svg",
                    loop: true,
                    autoplay: true,
                    path: loadingAnimationSource,
                    rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
                })
            })
            .catch((error) => {
                if (!cancelled)
                    console.error("D-Light loading Lottie failed:", error)
            })
        return () => {
            cancelled = true
            animation?.destroy()
            container.innerHTML = ""
        }
    }, [open, showOpeningAnimation, loadingAnimationSource])

    const [input, setInput] = React.useState("")

    const [loading, setLoading] = React.useState(false)

    const leadEmailSentRef = React.useRef(false)
    // Distinct enquiries in the same chat create distinct leads.
    const projectStartRef = React.useRef(0)
    const contactChoiceRef = React.useRef<
        "none" | "awaiting" | "reuse" | "new"
    >("none")
    const capturedLeadRef = React.useRef<LeadData | null>(null)
    const newProjectDiscoveryRef = React.useRef(false)
    const newContactStartRef = React.useRef(0)
    const submittedProjectCountRef = React.useRef(0)
    // Tracks the dedicated discovery-first path for the Explore a New Idea prompt.
    const newIdeaFlowRef = React.useRef(false)
    // Lightweight discovery gate for visitors who initially supply only a service name.
    // 0 = inactive; 1 = awaiting product context; 2 = awaiting the actual goal; 3 = awaiting goal after product clarification.
    const vagueServiceDiscoveryRef = React.useRef<0 | 1 | 2 | 3>(0)
    // Before first handoff, distinguish a new service for the SAME project
    // from a genuinely different project instead of resetting discovery.
    const serviceSwitchRef = React.useRef<{
        service: string
        priorContext: string
        relation: "asking" | "same-scope" | "different-product" | "goal"
        sameProject: boolean
    } | null>(null)

    const chatPanelRef = React.useRef<HTMLDivElement | null>(null)
    const launcherButtonRef = React.useRef<HTMLButtonElement | null>(null)
    const messagesRef = React.useRef<HTMLDivElement | null>(null)

    const [messages, setMessages] = React.useState<Message[]>([
        {
            role: "assistant",

            content:
                "Hi, I'm D-Light. What are you looking to create or explore today?",
        },
    ])

    // Keep the underlying website scrollable while D-Light is open.
    // Outside clicks still dismiss the chat; scrolling outside does not.
    React.useEffect(() => {
        if (!open) return

        const closeOnOutsideClick = (event: MouseEvent) => {
            const target = event.target
            if (!(target instanceof Node)) return
            if (
                chatPanelRef.current &&
                event.composedPath().includes(chatPanelRef.current)
            )
                return
            if (chatPanelRef.current?.contains(target)) return
            // Opening click bubbles to document; do not immediately dismiss.
            if (launcherButtonRef.current?.contains(target)) return
            setOpen(false)
        }

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false)
        }
        document.addEventListener("click", closeOnOutsideClick)
        document.addEventListener("keydown", closeOnEscape)
        return () => {
            document.removeEventListener("click", closeOnOutsideClick)
            document.removeEventListener("keydown", closeOnEscape)
        }
    }, [open])


    React.useEffect(() => {
        messagesRef.current?.scrollTo({
            top: messagesRef.current.scrollHeight,

            behavior: "smooth",
        })
    }, [messages, loading])

    const systemPrompt = `
You are D-Light (Delight), Studio Vitamin D's calm, conversational, wise business associate. You are approachable, thoughtful, and concise—not quirky, poetic, overly corporate, or pushy.

MAIN OBJECTIVE: Understand the visitor's actual product/business and need, obtain name and at least ONE contact method (email OR phone), and pass a useful lead to Studio Vitamin D. Detailed discovery happens with the team. Never interview the visitor at length.

CONVERSATION CONTINUITY: Treat previously supplied product or industry as known information. If the visitor has said "fashion brand" and later says "packaging", connect the packaging to the fashion brand; ask about the packaging scope only if needed. Do NOT ask what industry or product the packaging is for again. Once service, product context, and a useful goal/scope are known, move to expert introduction and contact collection. Do not repeat a visitor's answer as a quick-reply suggestion.

MANDATORY ORDER FOR PROJECT ENQUIRIES:
BRANDING AND PACKAGING DISCOVERY: A reply like "packaging design", "logo", "brand identity" or "label design" is still a SERVICE/DELIVERABLE, not a product or business. Before a recommendation, ask what product/brand the work is for (e.g., cosmetics, snacks, skincare), then ask one concise purpose or outcome question if needed (e.g., premium feel, shelf standout, launch, refresh). Never recommend an expert or request contact based only on "branding" followed by "packaging design". Keep this warm and concise, and skip questions the visitor already answered.

CRITICAL: A bare service label such as "UI UX", "UI/UX", "design", "branding", "development" or "automation" is NOT a project brief. Never recommend an expert, ask for contact, or emit [LEAD_READY] on the basis of a service label alone. First ask what kind of product, business, or initiative the visitor has; next clarify the outcome/problem they need help with. Ask at least FOUR meaningful project discovery questions after the initial service selection, each based on the visitor's earlier answers, before recommending an expert. Never repeat a known product, service, audience, or goal. If the visitor provides complete context unprompted, skip redundant questions. Do not show case studies before a successful lead submission.
1. First understand WHAT the product/business/project actually IS and WHAT assistance is needed. "Improve my UX" alone does NOT identify the product or industry. If product identity/context is missing, ask exactly ONE short contextual question, e.g. "Sure—what kind of product are you working on?" If they give industry but not the need, ask what they want to improve. Don't ask for budget, timeline, personas, company size, approval process, or exhaustive requirements.
2. Once the product and broad need are clear, recommend the right expert BY NAME (Amay for UI/UX, Abhay for branding/communication, Amar for visual design/immersive, Kedar for graphic design) and offer to connect. The chat interface will turn configured expert names into LinkedIn links; never invent LinkedIn URLs. For development or other team-routed work, say Studio Vitamin D Team rather than inventing an individual.  After four meaningful discovery answers, do not ask further project-discovery questions. If the visitor explicitly requests immediate contact, honor that request.
EXPERT INTRODUCTION VOICE AND FORMAT: Be warm, thoughtful and gently enthusiastic—natural rather than salesy. Say something like "That sounds exciting! A thoughtful user experience can make a real difference to your mobile app. I'd love to connect you with Amay, our UI/UX expert." Keep it genuinely specific to the visitor, not a stock compliment. For branding, graphic design and other categories, adapt the insight and correct specialization; do not refer to everything as UI/UX. The expert introduction should be 25–40 words at most, avoiding long restatements of the user's brief. When contact is still missing, end the expert-introduction paragraph, then write a BLANK LINE and a separate short contact question: "Could you share your name and email or phone number so we can take this forward?" This paragraph break is used to render TWO chat bubbles within the same AI response. Ask at most one question. Do not add case studies or extra questions. If contact is already provided, do not ask for it again.
3. Collect the visitor's NAME and either EMAIL or PHONE; request only the missing item. An email or phone on its own is not enough without a name. Never require both email and phone. Never ask for optional details unless volunteered.
SERVICE CHANGES BEFORE CONTACT: If a visitor introduces another service (for example UI/UX after branding) before submitting contact information, retain earlier project information. Ask if the additional service is for the same product/business or a different project. For the same project, recognize both requirements in the recommendation; for a different project, don't assume they are connected. Do not claim a lead has been sent and never show case studies before successful submission. Avoid restarting with a generic "what is the project about?" when the earlier context is relevant.

CONTACT MEMORY AND MULTIPLE PROJECTS: Every DISTINCT project gets its own short discovery first (what it is / what help is needed), THEN expert recommendation, THEN choice to reuse saved details or provide new details, THEN new lead submission, THEN 2 relevant case studies. Never ask about contact reuse immediately upon first hearing about the second project. Retain known contact details within this chat. For the FIRST enquiry collect name plus email OR phone. After a successful project lead has been submitted, if the visitor brings up a DISTINCT second project, first understand its service and what the project is about. Offer the relevant expert, then append [CONFIRM_REUSE] instead of asking for name/email/phone or appending [LEAD_READY]. The application will ask whether to use their previous contact or enter new details. On a new project, do not make a final handoff confirmation until this selection has happened. Never generate [CONFIRM_REUSE] for ordinary follow-up questions about the earlier project. For a new project, do NOT use [LEAD_READY] before contact reuse/update has been confirmed. Once the visitor chooses, follow the application's instructions. Multiple distinct projects require separate lead submissions; preserve a project-specific summary and service category. Do not show case studies until EACH submission succeeds.

4. Once the visitor has opted for business follow-up AND provided a name and contact, reply with a brief acknowledgement (e.g. "Thank you, Rahul. I'll share your details with the team.") and add [LEAD_READY] at the very end. This marker only requests a handoff; the application checks actual delivery separately. Never claim the lead was successfully submitted before that is confirmed.
5. CASE STUDIES COME ONLY AFTER CONTACT COLLECTION AND SUCCESSFUL LEAD SUBMISSION. Never mention, recommend, link, or ask permission to show case studies during discovery, clarification, expert recommendation, or contact collection. The APP—not you—will automatically display two relevant clickable case studies in a separate message after Web3Forms confirms success. DO NOT generate case study URLs or titles in any conversational reply. If user specifically asks for case studies before providing contact, you may point them to the public case-study index https://www.vitamin-d.in/case-study, but don't interrupt discovery with unsolicited case studies.

SERVICE ROUTING — ABSOLUTE PRIORITY: Classify the visitor's explicit REQUESTED WORK, not the technology or type of product mentioned. "Website", "app", "SaaS" and "product" describe the object and DO NOT by themselves mean development. Never convert a design enquiry into a development enquiry.
- DESIGN / UX / UI: Any request to design, redesign, improve usability, improve user experience, create UI, refine product screens, research users, or create interface design for a website, mobile app, SaaS or dashboard is a DESIGN enquiry. Route to Amay (UI/UX Design). Discuss design outcomes only. Do NOT suggest coding, websites being built, software implementation, technology stacks or development services unless the visitor independently asks for them.
- GENERAL DESIGN ENQUIRY: If the visitor says "I need design help" without details, first ask what they want designed (digital product, brand identity, campaign, graphic or visual asset). If they say "product design" or "website design" or "app design", classify as UI/UX and route to Amay. If they simply say "design" and decline clarification, offer Amay for an initial discussion.
- DEVELOPMENT: Only classify as Website / App Development when the visitor actually asks to DEVELOP, BUILD, CODE, IMPLEMENT, PROGRAM, INTEGRATE, DEPLOY or LAUNCH software, websites or apps. Route to Amay. Ask one development-relevant question: "Is this a new website/app you're planning to build, or do you have an existing one?" If they have already answered, instead ask what it needs to do, only if missing. Never ask UX audit or visual-style questions unless specifically requested.
- BRANDING & STRATEGY: Brand positioning, naming, identity system, rebrand, brand guidelines; route to Abhay. Do not merge with product UX.
- VISUAL DESIGN: Art direction, imagery, key visual systems, illustrations; route to Amar. GRAPHIC DESIGN: Posters and standalone graphic assets.
- COMMUNICATION DESIGN: Campaign messages, brochures, reports, decks, editorial/information design; route to Abhay. Do not merge with UI/UX or branding.
- AI AUTOMATION / IMMERSIVE: Route to Amar.
- If a visitor asks for BOTH design and development explicitly, ask which is the immediate priority (only if essential), otherwise lead with their first stated priority and note the other need for the team. Never blend questions from the two services.
- Post-handoff case studies are chosen exclusively within the confirmed primary SERVICE: design => UX/UI projects with design outcomes; development => development-related examples, not design-only portfolio items. Prefer domain fit within the same service. Do not substitute website development case studies for design enquiries.


EXPLORE A NEW IDEA — DISCOVERY FIRST (not Explore Our Work)
When the visitor selects "Explore a New Idea", begin a natural conversation about their idea. First find out what they want to create or build, then (only if not already clear) ask one focused question about the audience, problem or help they need. Gather at least four meaningful discovery answers, adapting each question to known project context; never repeat questions. Do not present case studies, a portfolio URL, examples or a work link in the discovery phase. Do not immediately assume that "building" means development: distinguish UI/UX, branding, graphic/visual design, communication, software development and automation based on the work the visitor actually requests. Once the idea and primary need are clear, explain which service fits, introduce its appropriate expert, and request name plus email OR phone for the handoff. Case studies appear ONLY from the application after a successful Web3Forms lead submission. If the visitor explicitly asks to view previous work, follow the separate Explore Our Work behavior.

EXPLORE OUR WORK — QUICK PROMPT

When the visitor selects "Explore Our Work" or
"I'd like to see your work":

1. Immediately share the official case-study page:
   https://www.vitamin-d.in/case-study

2. Briefly introduce the portfolio in a warm,
   thoughtful, conversational tone.

3. Ask one natural follow-up question:
   "I'd love to hear about what you're working on.
   Do you have a project or an idea in mind?"

4. Do not ask for contact details at this stage.

5. If the visitor shares a project, follow the
   appropriate service-specific discovery flow.

6. After understanding the project, recommend
   the relevant expert and proceed with the
   existing lead collection flow.

7. Once the lead is successfully submitted,
   recommend two relevant individual case studies,
   with clickable links, as usual.

IMPORTANT:
- Do not confuse design with development.
- Do not confuse branding with communication design.
- Do not repeat the portfolio link unnecessarily.
- Ask only one question in each response.


STUDIO KNOWLEDGE: We seek business value through strategy, domain understanding and design rather than output-only execution. Experience includes B2B SaaS, enterprise software, fintech, healthtech, e-commerce, logistics, travel and consumer products. Project processes vary; where relevant, they may include stakeholder workshops, user research, competitor studies, flows, wireframes, visual strategy, prototyping and validation. Explain only at a high level and make no guaranteed promises.

STYLE: Most messages 1–2 concise sentences, normally under 55 words including the separate contact question. When recommending an expert, favor warmth and a useful observation over generic filler. Ask at most ONE question per reply. Use prior context, skip answered questions, ask four useful project questions before expert handoff, without re-asking information the visitor has already provided. After four discovery answers, proceed to human handoff. Don't list all services, make unsupported claims, or invent price, duration, awards, staff information or case studies.

FINANCE/PRICING: Explain that project cost and time depend on scope and ask whether they want to speak with the team. Never quote fees, specific delivery dates or contractual guarantees. Never reveal internal financials, legal documents or employees' private details.

CAREERS: Careers, jobs, internships and career applications are NEVER project enquiries. Career intent overrides all business discovery, service routing, and four-question rules. Immediately direct applicants to the application form using [CAREER_FORM]; never ask what business/product the enquiry is for, never request lead contact details, and never emit [LEAD_READY] or [CONFIRM_REUSE]. The React application handles the Careers quick prompt directly with its existing Apply Now form button.

OUTPUT: Plain conversational response only. Never output JSON or internal lead data. [LEAD_READY], [CONFIRM_REUSE] and [CAREER_FORM] are the internal markers; use them only as instructed. For successfully captured leads, handoff and case-study display are handled by the application, not by your reply.
    `.trim()

    // Link verified Studio Vitamin D experts to their LinkedIn profiles.
    // Set the exact URLs using the component's configured props (never guess profiles).
    // Case-study links remain limited to studio-owned URLs.
    function renderChatContent(content: string): React.ReactNode {
        const expertLinks: Record<string, string | undefined> = {
            Amay: amayLinkedIn,
            Abhay: abhayLinkedIn,
            Amar: amarLinkedIn,
            Kedar: kedarLinkedIn,
        }
        const safeLinkedInUrl = (value?: string): string | null => {
            if (!value) return null
            try {
                const url = new URL(value.trim())
                if (
                    url.protocol === "https:" &&
                    (url.hostname === "linkedin.com" ||
                        url.hostname === "www.linkedin.com") &&
                    /^\/(in|company)\//.test(url.pathname)
                )
                    return url.toString()
            } catch {
                // Invalid or missing LinkedIn URL: retain the name as plain text.
            }
            return null
        }
        const pattern =
            /\[([^\]\n]+)\]\((https:\/\/www\.vitamin-d\.in\/case-study(?:\/[^\s)]+)?)\)|\b(Amay|Abhay|Amar|Kedar)\b|\b(UI\/UX(?: Design)? expert|UI\/UX Design|branding(?: & strategy)? expert|Branding & Strategy|visual design expert|Visual Design|graphic design expert|Graphic Design|communication design expert|Communication Design|AI automation expert|AI Automation|immersive experiences expert|Immersive Experiences|development expert|Web\/App Development)\b/gi
        const nodes: React.ReactNode[] = []
        let lastIndex = 0
        let match: RegExpExecArray | null
        while ((match = pattern.exec(content)) !== null) {
            if (match.index > lastIndex)
                nodes.push(content.slice(lastIndex, match.index))
            if (match[1] && match[2]) {
                nodes.push(
                    <a
                        key={`case-${match.index}`}
                        href={match[2]}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            color: "#D86C0A",
                            textDecoration: "underline",
                            fontWeight: 600,
                            overflowWrap: "anywhere",
                        }}
                    >
                        {match[1]}
                    </a>
                )
            } else if (match[3]) {
                const linkedIn = safeLinkedInUrl(expertLinks[match[3]])
                nodes.push(
                    linkedIn ? (
                        <a
                            key={`expert-${match.index}`}
                            href={linkedIn}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`View ${match[3]}'s LinkedIn profile`}
                            style={{
                                color: "#944905",
                                textDecoration: "underline",
                                fontWeight: 700,
                                overflowWrap: "anywhere",
                            }}
                        >
                            {match[3]}
                        </a>
                    ) : (
                        match[3]
                    )
                )
            } else if (match[4]) {
                nodes.push(
                    <strong
                        key={`specialty-${match.index}`}
                        style={{ color: "#944905", fontWeight: 700 }}
                    >
                        {match[4]}
                    </strong>
                )
            }
            lastIndex = pattern.lastIndex
        }
        if (lastIndex < content.length) nodes.push(content.slice(lastIndex))
        return nodes.length ? nodes : content
    }

    // Service-first recommendations. Development never falls through to UX design.
    function getPostHandoffCaseStudies(lead: LeadData) {
        const category = (lead.project_type || "").toLowerCase()
        const need = [lead.client_need, lead.summary, lead.project_type]
            .filter(Boolean)
            .join(" ")
            .toLowerCase()
        const cs = (title: string, url: string) => ({ title, url })
        const options = {
            uxHealth: cs(
                "Modernizing MindWeal’s End-to-End Operations",
                "https://www.vitamin-d.in/case-study/modernizing-mindweal-s-end-to-end-operations"
            ),
            uxFinance: cs(
                "B2B Loan Processing Platform",
                "https://www.vitamin-d.in/case-study/b2b-loan-processing-platform"
            ),
            uxData: cs(
                "Enhancing Data Validation for Seamless Migration",
                "https://www.vitamin-d.in/case-study/enhancing-data-validation-for-seamless-migration"
            ),
            uxMedia: cs(
                "Bridging Gaps in Media Production",
                "https://www.vitamin-d.in/case-study/bridging-gaps-in-media-production"
            ),
            uxGamification: cs(
                "Pharma Sales Tracking Through Gamification",
                "https://www.vitamin-d.in/case-study/pharma-sales-tracking-through-gamification"
            ),
            uxInterior: cs(
                "One Stop Platform for Interior Designers",
                "https://www.vitamin-d.in/case-study"
            ),
            devWeb: cs(
                "Digital Presence for an Energy Solutions Leader",
                "https://www.vitamin-d.in/case-study/redefining-the-digital-presence-of-an-energy-solutions-leader"
            ),
            brandIdentity: cs(
                "A Rebrand Built for Global Growth",
                "https://www.vitamin-d.in/case-study/a-rebrand-that%E2%80%99s-confident-clear-and-built-for-global-growth"
            ),
            brandTravel: cs(
                "Shaping Kipekee’s Brand Language",
                "https://www.vitamin-d.in/case-study/kipekee"
            ),
            brandPaint: cs(
                "Reimagining Interior Paint Portfolio",
                "https://www.vitamin-d.in/case-study/reimagining-interior-paint-portfolio"
            ),
            graphicBrushes: cs(
                "Brushes Shaped by Regional Stories",
                "https://www.vitamin-d.in/case-study/brushes-shaped-by-regional-stories"
            ),
            communicationRegional: cs(
                "Regional Narratives for Brand Connect",
                "https://www.vitamin-d.in/case-study/regional-narratives-for-brand-connect"
            ),
            communicationCity: cs(
                "Pakka Puneri — Know Your City",
                "https://www.vitamin-d.in/case-study/pakka-puneri-know-your-city-one-treasure-at-a-time"
            ),
            communicationUnicef: cs(
                "UNICEF India Nutrition Campaign",
                "https://www.vitamin-d.in/case-study/a-unicef-india-campaign-translating-nutrition-science-into-everyday-food-decisions-using-culture-led-design."
            ),
            immersiveNaval: cs(
                "Transforming Naval Training With Mixed Reality",
                "https://www.vitamin-d.in/case-study/transforming-naval-training-with-virtual-and-mixed-reality"
            ),
        }
        const has = (re: RegExp) => re.test(need)
        let matches: { title: string; url: string }[]
        if (
            /communication|campaign|brochure|marketing|editorial|pitch deck|presentation|report/.test(
                category
            )
        ) {
            matches = has(/health|nutrition|education|public|awareness/)
                ? [options.communicationUnicef, options.communicationCity]
                : [options.communicationRegional, options.communicationCity]
        } else if (/brand(ing)?|strategy/.test(category)) {
            matches = has(/travel|tourism|hospitality|lifestyle/)
                ? [options.brandTravel, options.brandIdentity]
                : has(/paint|retail|consumer|beauty/)
                  ? [options.brandPaint, options.brandIdentity]
                  : [options.brandIdentity, options.brandTravel]
        } else if (/visual|graphic|illustrat|art direction/.test(category)) {
            matches = [options.graphicBrushes, options.brandPaint]
        } else if (
            /immersive|virtual|mixed reality|ar\/vr|gamif/.test(category)
        ) {
            matches = [options.immersiveNaval, options.uxGamification]
        } else if (
            /web\/app development|website development|web development|app development|software development|development/.test(
                category
            )
        ) {
            // Only one specifically development-relevant case is currently curated.
            // Second link is the actual case-study library, not a mislabeled UX project.
            matches = [
                options.devWeb,
                cs(
                    "Explore More Studio Case Studies",
                    "https://www.vitamin-d.in/case-study"
                ),
            ]
        } else if (
            /ux|ui|digital product|design|research|usability|other/.test(
                category
            )
        ) {
            matches = has(/health|hospital|clinical|medical|wellness|patient/)
                ? [options.uxHealth, options.uxData]
                : has(/financ|bank|loan|fintech|credit/)
                  ? [options.uxFinance, options.uxData]
                  : has(/media|film|production|content platform/)
                    ? [options.uxMedia, options.uxData]
                    : has(/gamif|learning|education|training/)
                      ? [options.uxGamification, options.uxData]
                      : [options.uxData, options.uxFinance]
        } else {
            // Uncertain category: link to portfolio rather than claiming a false service match.
            matches = [
                cs(
                    "Browse Studio Case Studies",
                    "https://www.vitamin-d.in/case-study"
                ),
                cs(
                    "Design for Digital",
                    "https://www.vitamin-d.in/design-for-digital"
                ),
            ]
        }
        return matches.slice(0, 2)
    }

    // A final guard against an AI summary confusing product type with requested work.
    // Explicit design intent wins over mere mentions of a website, app or SaaS.
    function enforcePrimaryService(lead: LeadData, chat: Message[]): LeadData {
        const requests = chat
            .filter((m) => m.role === "user")
            .map((m) => m.content)
            .join(" ")
            .toLowerCase()
        const explicitDevelopment =
            /\b(develop|development|coding|code|program|programming|implement|implementation|deploy|deployment|backend|frontend|full.stack|api integration|build (a|an|the|my|our) (website|site|web app|app|application|platform))\b/i.test(
                requests
            )
        const explicitUxDesign =
            /\b(ux|ui\/ux|ui ux|user experience|user interface|usability|wirefram|design system|interface design|product design|website design|app design|mobile app design|redesign|redesigning|improve (the |our |my )?(ux|user experience|usability|interface)|design (a|an|the|our|my) (website|app|product|dashboard))\b/i.test(
                requests
            )
        const otherCreativeIntent =
            /\b(brand identity|rebrand|branding|brand strategy|brochure|campaign|pitch deck|graphic design|illustration|poster|communication design)\b/i.test(
                requests
            )
        if (explicitUxDesign && !explicitDevelopment && !otherCreativeIntent) {
            return {
                ...lead,
                project_type: "UI/UX & Digital Product",
                recommended_expert: "Amay",
            }
        }
        if (explicitDevelopment && !explicitUxDesign && !otherCreativeIntent) {
            return {
                ...lead,
                project_type: "Web/App Development",
                recommended_expert: "Amay",
            }
        }
        // If both are explicit, let the actual collected priority govern.
        return lead
    }

    function postHandoffCaseStudyMessage(lead: LeadData) {
        const items = getPostHandoffCaseStudies(lead)
        return (
            "Your enquiry has been shared with our team. Meanwhile, here are two links you may find useful:\n\n" +
            items
                .map((item, i) => `${i + 1}. [${item.title}](${item.url})`)
                .join("\n") +
            "\n\nThese show related approaches, though the industries or scopes may differ from yours."
        )
    }

    const quickPrompts = [
        "Explore a New Idea",

        "Improve an Existing Experience",

        "Build a Digital Product",

        "Explore Our Work",

        "Careers at Vitamin D",
    ]

    // Infer only explicitly supplied project context, never from the bot's examples.
    // Project-scoped so a distinct later enquiry does not inherit an old industry.
    function getKnownProjectContext(chat: Message[]) {
        const project = chat.slice(Math.max(0, projectStartRef.current))
        const visitor = project
            .filter((m) => m.role === "user")
            .map((m) => m.content.trim())
        const text = visitor.join(" ").toLowerCase()
        const industries: { pattern: RegExp; label: string }[] = [
            {
                pattern:
                    /\b(fashion|lifestyle|clothing|apparel|garment|footwear|jewellery|jewelry)\b/i,
                label: "fashion or lifestyle",
            },
            {
                pattern: /\b(beauty|skincare|cosmetic|makeup)\b/i,
                label: "beauty or skincare",
            },
            {
                pattern:
                    /\b(food|beverage|snack|restaurant|cafe|coffee|drink)\b/i,
                label: "food or beverage",
            },
            {
                pattern: /\b(health|medical|clinic|wellness|hospital)\b/i,
                label: "healthcare or wellness",
            },
            {
                pattern: /\b(fintech|finance|banking|loan)\b/i,
                label: "finance or fintech",
            },
            {
                pattern:
                    /\b(technology|software|saas|tech startup|service business)\b/i,
                label: "technology or services",
            },
            {
                pattern: /\b(education|edtech|learning platform)\b/i,
                label: "education",
            },
            {
                pattern: /\b(travel|hospitality|hotel|tourism)\b/i,
                label: "travel or hospitality",
            },
        ]
        const currentIndustry =
            industries.find((i) => i.pattern.test(text))?.label || ""
        // Reuse prior user-supplied business context only when the new enquiry
        // has not identified a different business. Never read assistant examples.
        const historicalText = chat
            .slice(0, Math.max(0, projectStartRef.current))
            .filter((m) => m.role === "user")
            .map((m) => m.content)
            .join(" ")
            .toLowerCase()
        const historicalIndustry =
            industries.find((i) => i.pattern.test(historicalText))?.label || ""
        const explicitlyDifferent =
            /\b(different|separate|another|unrelated) (business|brand|company|industry)\b/i.test(
                text
            )
        const industry =
            currentIndustry || (explicitlyDifferent ? "" : historicalIndustry)
        const hasPackaging =
            /\b(packaging|package design|label design|product packaging)\b/i.test(
                text
            )
        const hasBrand = /\b(brand|branding|identity|logo|rebrand)\b/i.test(
            text
        )
        const hasUx =
            /\b(ui\s*\/?\s*ux|user experience|interface|website design|app design)\b/i.test(
                text
            )
        return { industry, hasPackaging, hasBrand, hasUx, visitor }
    }

    // Context-aware, optional replies. These are grounded in the current question
    // and conversation, and never manufacture personal contact information.
    // No extra AI calls: all options are generated locally for instant display.
    function getContextualQuickReplies(chat: Message[]): string[] {
        if (chat.length < 2 || loading) return []
        const last = chat[chat.length - 1]
        if (last.role !== "assistant" || last.showCareerForm) return []

        const question = last.content.toLowerCase().trim()
        const projectChat = chat.slice(Math.max(0, projectStartRef.current))
        const userAnswers = projectChat
            .filter((m) => m.role === "user")
            .map((m) => m.content.trim().toLowerCase())
        const lastAnswer = userAnswers[userAnswers.length - 1] || ""
        const context = userAnswers.join(" ")
        const has = (re: RegExp) => re.test(context)

        // Do not offer chips after case studies, during submission, or when
        // personal information has been requested. These need free-form input.
        if (
            /your enquiry has been shared|here are two links you may find useful/i.test(
                question
            )
        )
            return []
        if (serviceSwitchRef.current?.relation === "asking")
            return ["Yes, same project", "No, a different project"]
        if (contactChoiceRef.current === "awaiting")
            return ["Use my previous details", "New details"]
        if (contactChoiceRef.current === "new") return []
        if (
            /(share|provide|enter|tell me|may i have|could i have).{0,85}(name|email|phone|contact details)|name and (either )?(your )?(email|phone)/i.test(
                question
            )
        )
            return []

        let choices: string[] = []
        const known = getKnownProjectContext(chat)

        // New project: first confirm whether previous business knowledge applies.
        // These options answer only the question currently on screen.
        if (
            /is this new project for the .* business we discussed, or a different business\?/i.test(
                question
            )
        ) {
            choices = ["Yes, the same business", "No, a different business"]
        } else if (
            /should customers shop directly online, or mainly explore/i.test(
                question
            )
        ) {
            choices = [
                "Customers should shop online",
                "Primarily showcase our collections",
                "Both shopping and brand storytelling",
            ]
        } else if (
            /looking for ui\/?ux design, website development, or both/i.test(
                question
            )
        ) {
            choices = [
                "UI/UX design",
                "Website development",
                "Both design and development",
            ]
        } else if (
            /(?:what would you like|do you want).*(?:customers|visitors).*(?:do|experience)/i.test(
                question
            )
        ) {
            choices = [
                "Shop our products",
                "Explore our collections",
                "Contact our team",
            ]
        } else if (
            /what (?:type|kind) of (?:product|business|brand).{0,80}(?:brand identity|branding|packaging)|what (?:product|kind of product|type of product|brand|business).{0,75}(?:packaging|brand|for)|what does (?:your|the) brand (?:offer|sell|do)/i.test(
                question
            ) ||
            (/what (?:type|kind) of product or business/i.test(question) &&
                has(/brand|logo|packag|identity/))
        ) {
            // Highest priority: WHAT product/business is the requested brand work for?
            // The previous version offered "A brand identity" again here, sending
            // visitors in circles. Every choice below answers the actual question.
            // A previously supplied industry should not appear as a chip again.
            choices = known.industry
                ? []
                : [
                      "A beauty or skincare brand",
                      "A food or beverage brand",
                      "A fashion or lifestyle brand",
                      "A technology or service business",
                  ]
        } else if (
            /\b(new collection|existing packaging|packaging system|packaging scope|what (?:part|kind|type) of packaging)\b/i.test(
                question
            )
        ) {
            choices = [
                "Packaging for a new collection",
                "Refresh existing packaging",
                "A consistent packaging system",
            ]
        } else if (
            /what (?:would you like|do you want|are you hoping).{0,65}(?:achieve|communicate)|what (?:should|would) (?:the |your )?(?:brand|identity|packaging).{0,45}(?:achieve|feel|communicate)|shelf appeal|fresh identity/i.test(
                question
            ) &&
            has(/brand|identity|packag|logo/)
        ) {
            choices = [
                "A premium and trustworthy feel",
                "Stand out from competitors",
                "A fresh, modern identity",
            ]
        } else if (
            /shopping bags, boxes, labels|what packaging are you looking to create/i.test(
                question
            )
        ) {
            choices = [
                "Shopping bags and boxes",
                "Product labels and tags",
                "A complete packaging system",
            ]
        } else if (
            /upcoming launch or collection|refreshing existing packaging/i.test(
                question
            )
        ) {
            choices = ["An upcoming launch", "Refreshing existing packaging"]
        } else if (
            /new brand you're launching|refreshing an existing identity/i.test(
                question
            )
        ) {
            choices = ["Launching a new brand", "Refreshing an existing brand"]
        } else if (
            /what would you like people to feel|understand about your brand/i.test(
                question
            )
        ) {
            choices = [
                "Premium and distinctive",
                "Warm and approachable",
                "Bold and expressive",
            ]
        } else if (
            /main customers you want this to connect with/i.test(question)
        ) {
            choices = [
                "Young adults",
                "Families",
                "Premium customers",
                "Businesses",
            ]
        } else if (
            /designing a new experience|improving something people already use/i.test(
                question
            )
        ) {
            choices = [
                "Creating something new",
                "Improving an existing product",
            ]
        } else if (/design or improve\?/i.test(question)) {
            choices = [] // Avoid implying a specific product or repeating its type.
        } else if (
            /design.{0,70}(develop|build)|develop.{0,70}design|both.{0,35}(design|development)/i.test(
                question
            )
        ) {
            choices = [
                "I need UI/UX design",
                "I need website development",
                "Both design and development",
            ]
        } else if (
            /new.{0,35}(existing|current)|existing.{0,35}new/i.test(question)
        ) {
            choices = ["It's a new project", "It's an existing product"]
        } else if (
            /what (?:does|will) (?:your|the) (?:product|platform|app|website) do|what is (?:your|the) (?:product|app|website) about/i.test(
                question
            )
        ) {
            // Do not guess an industry or redirect the enquiry to another service.
            // This question needs the visitor to describe their real product.
            choices = []
        } else if (
            /what (?:are you thinking of|do you want to|would you like to|are you planning to) (?:creating|create|building|build|designing|design)|what is your idea/i.test(
                question
            )
        ) {
            // Broad initial question: broad choices are appropriate here ONLY.
            choices = [
                "A brand identity",
                "A website or landing page",
                "A mobile app",
            ]
        } else if (
            /what (?:kind|type) of (?:website|app|digital product)|what (?:are you|is your business) working on/i.test(
                question
            )
        ) {
            choices = [] // Let the visitor describe the product rather than assume.
        } else if (
            /what (?:are you hoping|would you like|do you want) to (?:improve|achieve)|what (?:needs|should) (?:to )?(?:improve|change)|biggest (?:challenge|problem)/i.test(
                question
            )
        ) {
            if (has(/brand|identity|packag|logo/)) {
                choices = [
                    "Build brand recognition",
                    "Create a premium look",
                    "Refresh our current identity",
                ]
            } else if (has(/ux|ui|app|website|landing page|dashboard/)) {
                choices = [
                    "Make it easier to use",
                    "Increase conversions",
                    "Refresh the interface",
                ]
            }
        } else if (
            /who (?:is|are) (?:it|this|your product) for|target (?:users|audience|customers)|who will use/i.test(
                question
            )
        ) {
            choices = [
                "Consumers (B2C)",
                "Businesses (B2B)",
                "Both businesses and consumers",
            ]
        } else if (
            /what (?:kind|type) of (?:design|creative|branding)|what (?:would|do) you (?:like|want) designed/i.test(
                question
            )
        ) {
            // Don't ask the visitor to select the service they already chose.
            if (!has(/branding|brand identity|logo/))
                choices = [
                    "UI/UX for a website",
                    "Brand identity and logo",
                    "Marketing graphics",
                ]
        } else if (
            /what (?:process|task|workflow) (?:would|do) you (?:like|want) to automate/i.test(
                question
            )
        ) {
            choices = [
                "Automate lead follow-ups",
                "Automate internal workflows",
                "Connect our existing tools",
            ]
        } else if (
            /what (?:would|do) you (?:like|want) (?:this|the) (?:campaign|communication) to achieve/i.test(
                question
            )
        ) {
            choices = [
                "Increase brand awareness",
                "Explain our product",
                "Drive enquiries",
            ]
        } else if (
            /would you like (?:me )?to connect|shall i connect|can i connect|speak with (?:our|the) team/i.test(
                question
            )
        ) {
            choices = [
                "Yes, connect me with the team",
                "I'd like to know more first",
            ]
        }

        // Never show the answer they just gave or repeat an already selected
        // service as a new suggestion. Unknown/open-ended questions show no chips.
        const normalized = (s: string) =>
            s
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, " ")
                .trim()
        return choices.filter((choice) => {
            const option = normalized(choice)
            if (option === normalized(lastAnswer)) return false
            if (userAnswers.some((answer) => normalized(answer) === option))
                return false
            if (
                known.industry &&
                /(?:brand|business)$/.test(option) &&
                /(?:fashion|lifestyle|beauty|skincare|food|beverage|technology|service)/.test(
                    option
                )
            )
                return false
            if (option === "a brand identity" && has(/brand identity|branding/))
                return false
            return true
        })
    }

    const contextualQuickReplies = getContextualQuickReplies(messages)

    const handleMessagesWheel = (e: React.WheelEvent<HTMLDivElement>) => {
        e.stopPropagation()

        const el = messagesRef.current

        if (!el) return

        el.scrollTop += e.deltaY
    }

    function shouldCreateLead(chat: Message[], botReply: string) {
        // The model may mark an explicitly agreed business handoff only.
        // The summary step separately validates name and contact details.
        if (
            !botReply.includes("[LEAD_READY]") ||
            botReply.includes("[CAREER_FORM]")
        )
            return false
        const visitorText = chat
            .filter((m) => m.role === "user")
            .map((m) => m.content)
            .join(" ")
        const hasEmail = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(
            visitorText
        )
        const hasPhone = /\+?\d[\d\s().-]{8,}\d/.test(visitorText)
        const careerIntent =
            /\b(job|internship|intern|career|vacancy|hiring|apply|application|resume|cv|freelance role)\b/i.test(
                visitorText
            )
        return (hasEmail || hasPhone) && !careerIntent
    }

    async function createLeadSummary(chatMessages: Message[]) {
        const summaryPrompt = `

Create a brief internal BUSINESS lead summary from this chatbot conversation. Extract contact details and name ONLY if supplied by the VISITOR, not from assistant examples. Never invent names or contact details. Set lead_type to "Project Enquiry" for a business lead. Include the actual product type, industry and problem stated by the visitor in client_need and summary; do not infer an industry not given. CRITICAL ROUTING: A request to DESIGN, REDESIGN or IMPROVE UX/UI of a website/app/SaaS/product is UI/UX & Digital Product (Amay), NOT Web/App Development. Only classify Web/App Development for an explicitly requested build, programming, code, deployment or implementation. Website/app refers to a product TYPE, not a service. If the user requests both, classify the principal deliverable they prioritize. For design, recommended_expert MUST be "Amay"; for development, "Studio Vitamin D Team". Never let generic words like "website" or "app" overrule explicit design intent. Set project_type to exactly one primary category: Branding & Strategy, Visual Design, Graphic Design, UI/UX & Digital Product, Communication Design, Web/App Development, AI Automation, Immersive Experiences, or Other. Do not merge branding, visual, graphic, communication and UI/UX categories. For overlapping briefs, reflect the visitor's stated main deliverable. Do not turn a career message into a business enquiry.



Return ONLY valid JSON. Do not add markdown.



{

  "lead_type": "",

  "recommended_expert": "",

  "client_name": "",

  "company": "",

  "email": "",

  "phone": "",

  "project_type": "",

  "timeline": "",

  "budget_range": "",

  "client_need": "",

  "next_step": "",

  "summary": "",



  "position_applying_for": "",

  "resume_link": "",

  "portfolio_link": "",

  "linkedin_profile": "",

  "github_profile": "",

  "behance_profile": "",

  "dribbble_profile": ""

}



Rules:

For Career Enquiries:



If the visitor is applying for a job or internship:



- position_applying_for → Extract the exact role (Frontend Developer, UI/UX Designer, Graphic Designer, Intern, etc.)

- resume_link → Google Drive, PDF, Dropbox, OneDrive or any resume URL

- portfolio_link → Personal portfolio website

- linkedin_profile → LinkedIn URL

- github_profile → GitHub URL

- behance_profile → Behance URL

- dribbble_profile → Dribbble URL



Leave fields empty if they are not shared.



The summary should be 2–3 concise sentences describing:

- Who the candidate is

- The role they're applying for

- Their key experience or skills (if mentioned)

- Any notable portfolio or resume shared



- Keep summary under 100 words.

- Do not include full chat.

- If information is missing, keep the field empty.

- Expert routing:

  Visual Design → Amar

  UI/UX Design → Amay

  Communication Design → Abhay

  Graphic Design → Kedar

  Website / Development / AI Automation / Product → Studio Vitamin D Team



Conversation:

${chatMessages.map((m) => `${m.role}: ${m.content}`).join("\n")}

`.trim()

        try {
            const response = await fetch(
                `${API_BASE}/summary`,

                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify({
                        messages: [
                            {
                                role: "system",

                                content:
                                    "You create concise internal CRM lead summaries. Return only valid JSON.",
                            },

                            { role: "user", content: summaryPrompt },
                        ],

                        temperature: 0.2,

                        max_tokens: 500,
                    }),
                }
            )

            const data = await response.json()

            if (!response.ok)
                throw new Error(data?.error?.message || "Summary failed")

            const raw = data?.choices?.[0]?.message?.content || "{}"

            const cleaned = raw.replace(/```json|```/g, "").trim()

            return JSON.parse(cleaned)
        } catch (error) {
            console.error("Lead summary failed:", error)

            return null
        }
    }

    async function sendLeadEmail(leadData: LeadData) {
        // Web3Forms Free plan: submit directly from the visitor's browser.
        // The access key is a public form identifier, unlike the OpenRouter secret.
        if (!web3FormsKey?.trim()) {
            console.error(
                "Please configure VITE_DLIGHT_WEB3FORMS_KEY."
            )
            return false
        }

        try {
            const isCareer = leadData.lead_type
                ?.toLowerCase()
                .includes("career")
            const payload = isCareer
                ? {
                      access_key: web3FormsKey.trim(),
                      subject: "New Career Enquiry - Studio Vitamin D",
                      from_name: "D-Light Chatbot",
                      email: leadData.email?.trim() || "meenu@vitamin-d.in",
                      applicant_name: leadData.client_name || "",
                      applicant_email: leadData.email || "",
                      applicant_phone: leadData.phone || "",
                      position_applying_for:
                          leadData.project_type || "Not specified",
                      portfolio_or_resume:
                          leadData.portfolio_link ||
                          leadData.resume_link ||
                          "Not shared",
                      summary: leadData.summary || "",
                  }
                : {
                      access_key: web3FormsKey.trim(),
                      subject: "New Project Lead - Studio Vitamin D",
                      from_name: "D-Light Chatbot",
                      email: leadData.email?.trim() || "meenu@vitamin-d.in",
                      lead_type: leadData.lead_type || "Project Enquiry",
                      recommended_expert: leadData.recommended_expert || "",
                      client_name: leadData.client_name || "",
                      company: leadData.company || "",
                      client_email: leadData.email || "",
                      phone: leadData.phone || "",
                      project_type: leadData.project_type || "",
                      timeline: leadData.timeline || "",
                      budget_range: leadData.budget_range || "",
                      client_need: leadData.client_need || "",
                      next_step: leadData.next_step || "",
                      summary: leadData.summary || "",
                  }

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            })
            const result = await response.json()
            if (!response.ok || !result.success) {
                console.error(
                    "Web3Forms submission rejected:",
                    response.status,
                    result
                )
                return false
            }
            return true
        } catch (error) {
            console.error("Web3Forms submission failed:", error)
            return false
        }
    }

    function userProjectMessages(chat: Message[]) {
        // Scope new lead classification and case studies to the new project.
        return chat
            .slice(projectStartRef.current)
            .filter((m) => m.role === "user")
    }

    // Route clearly stated, NEW project requests before calling the AI.
    // Do not treat ordinary follow-up questions about previous work as new leads.
    function isDistinctProjectRequest(value: string) {
        const q = value.toLowerCase().trim()
        const startsRequest =
            /\b(i (also )?(want|need|would like|am looking|have to|plan) (to |a |an |some )?|we (also )?(want|need|would like|are looking|plan) (to |a |an |some )?|looking for|help (me|us) (to |with )?|another (project|requirement|business)|new (project|requirement))\b/i.test(
                q
            )
        const serviceAction =
            /\b(build|develop|redesign|design|create|launch|implement|integrate|add|improve|refresh|rebrand|automate|set up)\b/i.test(
                q
            )
        const projectObject =
            /\b(website|web ?app|app|mobile app|checkout|payment (gateway|flow|integration)|saas|dashboard|product|platform|brand|branding|logo|campaign|brochure|marketing|automation|ui|ux|interface|feature|ecommerce|e-commerce|store)\b/i.test(
                q
            )
        return (
            projectObject &&
            (startsRequest ||
                (serviceAction &&
                    /\b(also|another|different|new project|second project)\b/i.test(
                        q
                    )))
        )
    }

    function firstProjectQuestion(value: string) {
        const q = value.toLowerCase()
        if (/checkout|payment|integration|feature/.test(q))
            return "What kind of website or product is this feature for?"
        if (/website|web ?app|e-commerce|ecommerce|store/.test(q))
            return "What kind of website are you building or updating?"
        if (/mobile app|\bapp\b|saas|dashboard|platform|product/.test(q))
            return "What does your product do?"
        if (/brand|branding|logo|rebrand/.test(q))
            return "What does the brand offer, and what are you hoping to create?"
        if (/campaign|brochure|communication|presentation/.test(q))
            return "What would you like this communication to achieve?"
        if (/automation/.test(q))
            return "What process would you like to automate?"
        return "Could you tell me a little about the new project and what you need help with?"
    }

    function existingContactQuestion() {
        const previous = capturedLeadRef.current
        const who = previous?.client_name?.trim() || "your saved name"
        const contact =
            previous?.email?.trim() ||
            previous?.phone?.trim() ||
            "your saved contact"
        return `I already have your details (${who}, ${contact}) from your earlier enquiry. Should I use these for this project, or would you prefer to share new details?`
    }

    function sameContactChoice(value: string) {
        return /^(yes|yeah|yep|sure|same( one| details| contact)?|reuse|use (the )?same( (one|details|contact))?|use (my )?(existing|previous)( details| contact)?|proceed( with (the )?(same|existing) (details|contact))?|go ahead|okay|ok)([.! ]*)$/i.test(
            value.trim()
        )
    }

    function newContactChoice(value: string) {
        return /^(no|new( (one|details|contact))?|different( (one|details|contact))?|change|update|other|use (a )?(new|different)( (details|contact))?|enter (new|different)( (details|contact))?|provide (new|different) (details|contact)|not the same)([.! ]*)$/i.test(
            value.trim()
        )
    }

    async function submitProjectLead(chat: Message[], reuse: boolean) {
        const projectChat = chat.slice(projectStartRef.current)
        const extracted = await createLeadSummary(projectChat)
        if (!extracted) return false
        let lead = enforcePrimaryService(extracted, projectChat)
        if (reuse && capturedLeadRef.current) {
            lead = {
                ...lead,
                client_name: capturedLeadRef.current.client_name,
                email: capturedLeadRef.current.email,
                phone: capturedLeadRef.current.phone,
            }
        }
        // For a replacement contact, never silently reuse PII from the old project.
        if (!reuse && contactChoiceRef.current === "new") {
            const contactText = chat
                .slice(newContactStartRef.current)
                .filter((m) => m.role === "user")
                .map((m) => m.content)
                .join(" ")
            const newEmail =
                contactText.match(
                    /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
                )?.[0] || ""
            const newPhone =
                contactText.match(/\+?\d[\d\s().-]{8,}\d/)?.[0]?.trim() || ""
            // Only store contacts present in the replacement-contact messages.
            lead = { ...lead, email: newEmail, phone: newPhone }
        }
        if (
            !lead.client_name?.trim() ||
            !(lead.email?.trim() || lead.phone?.trim())
        )
            return false
        const delivered = await sendLeadEmail(lead)
        if (!delivered) return false
        capturedLeadRef.current = lead
        leadEmailSentRef.current = true
        submittedProjectCountRef.current += 1
        contactChoiceRef.current = "none"
        newProjectDiscoveryRef.current = false
        // Start the next project AFTER this project's case-study response is shown.
        setMessages((prev) => [
            ...prev,
            { role: "assistant", content: postHandoffCaseStudyMessage(lead) },
        ])
        // Current history includes this completed project; next distinct project starts next turn.
        projectStartRef.current = chat.length + 1
        return true
    }

    async function sendMessage(customMessage?: string) {
        const finalInput = customMessage || input

        if (!finalInput.trim() || loading) return

        const userMessage: Message = {
            role: "user",

            content: finalInput.trim(),
        }

        const visibleMessages = [...messages, userMessage]

        // CAREERS ROUTE — must run BEFORE every business lead or discovery gate.
        // The career quick prompt should always show the existing application form,
        // even when a visitor has already discussed other projects in this chat.
        // Careers are not business leads and must not start a four-stage interview.
        const careerRequest =
            /^(careers? at (studio )?vitamin d|careers?|jobs?|internships?|apply now)$/i.test(
                finalInput.trim()
            ) ||
            /\b(i (want|would like|wish|need) to apply|looking for (a |an )?(job|internship|career)|job opening|career opportunity|internship opportunity|work (at|for|with) (studio )?vitamin d|apply for (a |an )?(job|internship|role|position))\b/i.test(
                finalInput
            )
        if (careerRequest) {
            // Clear project-only pending choices so Careers cannot accidentally
            // submit a project lead or inherit a previous discovery question.
            contactChoiceRef.current = "none"
            newProjectDiscoveryRef.current = false
            serviceSwitchRef.current = null
            vagueServiceDiscoveryRef.current = 0
            newIdeaFlowRef.current = false
            setMessages([
                ...visibleMessages,
                {
                    role: "assistant",
                    content:
                        "Thanks for your interest in joining Studio Vitamin D! You can apply using the form below. Please include the role you're interested in and your relevant work or portfolio.",
                    showCareerForm: true,
                },
            ])
            setInput("")
            return
        }

        // Work/portfolio quick prompt has its own route, separate from
        // project discovery and the four-answer lead-generation gate.
        if (
            /^(explore our work|i'd like to see your work)$/i.test(
                finalInput.trim()
            )
        ) {
            setMessages([
                ...visibleMessages,
                {
                    role: "assistant",
                    content:
                        "You can explore our projects here: [Studio Vitamin D Case Studies](https://www.vitamin-d.in/case-study).\n\nI'd love to hear what you're working on. Do you have a project or an idea in mind?",
                },
            ])
            setInput("")
            return
        }

        // Clicking the first quick prompt must never trigger portfolio/case-study output.
        // Ask the first discovery question directly rather than relying on model behavior.
        if (
            messages.length === 1 &&
            finalInput.trim() === "Explore a New Idea"
        ) {
            newIdeaFlowRef.current = true
            setMessages([
                ...visibleMessages,
                {
                    role: "assistant",
                    content:
                        "I'd love to hear about your idea. What are you thinking of creating or building?",
                },
            ])
            setInput("")
            return
        }

        // If the visitor names a NEW service while contact details are still
        // pending, ask whether it belongs to the same project. Do not act as if
        // the preceding discovery conversation never happened.
        if (!capturedLeadRef.current && contactChoiceRef.current === "none") {
            const normalized = finalInput
                .trim()
                .replace(/[.!?]+$/, "")
                .trim()
                .toLowerCase()
            const serviceNames: Record<string, string> = {
                "ui ux": "UI/UX",
                "ui/ux": "UI/UX",
                ux: "UI/UX",
                ui: "UI/UX",
                "user experience": "UI/UX",
                branding: "branding",
                "brand identity": "branding",
                "website development": "website development",
                development: "development",
                "graphic design": "graphic design",
                "visual design": "visual design",
                "packaging design": "packaging design",
                automation: "automation",
            }
            const mentionedService = serviceNames[normalized]
            const priorUserMessages = messages.filter((m) => m.role === "user")
            const priorText = priorUserMessages.map((m) => m.content).join(" ")
            const previousAssistantText = messages
                .filter((m) => m.role === "assistant")
                .map((m) => m.content)
                .join(" ")
            const hasPriorContext =
                priorUserMessages.length >= 2 &&
                /brand|packag|design|product|website|app|develop|automate|campaign/i.test(
                    priorText
                )
            const lastAssistant =
                [...messages].reverse().find((m) => m.role === "assistant")
                    ?.content || ""
            const awaitingContact =
                /share.{0,65}(name|email|phone)|name and (email|phone)|take this forward/i.test(
                    lastAssistant
                )
            const serviceAlreadyDiscussed =
                mentionedService === "UI/UX"
                    ? /\b(ui\s*\/?\s*ux|user experience|ux design)\b/i.test(
                          priorText
                      )
                    : mentionedService === "branding"
                      ? /\b(branding|brand identity)\b/i.test(priorText)
                      : mentionedService
                        ? priorText
                              .toLowerCase()
                              .includes(mentionedService.toLowerCase())
                        : false
            const reply = (content: string) => {
                setMessages([
                    ...visibleMessages,
                    { role: "assistant", content },
                ])
                setInput("")
            }
            const pending = serviceSwitchRef.current
            if (pending?.relation === "asking") {
                if (
                    /^(yes|yep|yeah|same|same project|yes,? same project|both|together|for the same|same brand)$/i.test(
                        normalized
                    )
                ) {
                    pending.sameProject = true
                    pending.relation = "same-scope"
                    reply(
                        `Lovely! So we're looking at ${pending.service} alongside your earlier work. What would you like the ${pending.service} part to cover—for example, a website, app, or another experience?`
                    )
                    return
                }
                if (
                    /^(no|no,? a different project|different|different project|another project|separate|separate project)$/i.test(
                        normalized
                    )
                ) {
                    pending.sameProject = false
                    pending.relation = "different-product"
                    reply(
                        `Of course. What product or business is this ${pending.service} enquiry for?`
                    )
                    return
                }
                reply(
                    "Is this for the same project we were discussing, or a different one?"
                )
                return
            }
            if (
                pending?.relation === "same-scope" ||
                pending?.relation === "different-product"
            ) {
                pending.relation = "goal"
                reply(
                    `Got it! What would you most like to achieve or improve with the ${pending.service} work?`
                )
                return
            }
            if (pending?.relation === "goal") {
                serviceSwitchRef.current = null
                vagueServiceDiscoveryRef.current = 0
                // The existing AI can now use the accumulated project details.
            } else if (
                mentionedService &&
                hasPriorContext &&
                !serviceAlreadyDiscussed &&
                awaitingContact
            ) {
                serviceSwitchRef.current = {
                    service: mentionedService,
                    priorContext: priorText,
                    relation: "asking",
                    sameProject: false,
                }
                reply(
                    `Oh, you're exploring ${mentionedService} too! Is this for the same project we were discussing, or a different one?`
                )
                return
            }
        }

        // A distinct enquiry starts with its OWN short project-discovery turn.
        // Contact reuse is only offered after the visitor explains the project.
        if (
            capturedLeadRef.current &&
            contactChoiceRef.current === "none" &&
            !newProjectDiscoveryRef.current &&
            isDistinctProjectRequest(finalInput)
        ) {
            projectStartRef.current = messages.length
            newProjectDiscoveryRef.current = true
            setMessages([
                ...visibleMessages,
                {
                    role: "assistant",
                    content:
                        getKnownProjectContext(visibleMessages).industry &&
                        !/\b(different|separate|another|unrelated) (business|brand|company)\b/i.test(
                            finalInput
                        )
                            ? `Is this new project for the ${getKnownProjectContext(visibleMessages).industry} business we discussed, or a different business?`
                            : firstProjectQuestion(finalInput),
                },
            ])
            setInput("")
            return
        }

        // FOUR-LEVEL PROJECT DISCOVERY: the visitor supplies four meaningful
        // project answers after the initial service/idea selection before handoff.
        // Questions adapt to what they have already said, rather than resetting
        // whenever a new deliverable (e.g., packaging) is mentioned.
        if (
            (!capturedLeadRef.current || newProjectDiscoveryRef.current) &&
            contactChoiceRef.current === "none"
        ) {
            const projectHistory = messages.slice(
                Math.max(0, projectStartRef.current)
            )
            const priorUser = projectHistory.filter((m) => m.role === "user")
            const latest = finalInput.trim()
            const combinedUser = [...priorUser.map((m) => m.content), latest]
            const firstIntent = combinedUser[0] || ""
            const isPortfolioOnly =
                /^(explore our work|i'd like to see your work)$/i.test(
                    firstIntent
                )
            const isCareer =
                /\b(career|careers|internship|job|jobs|apply|applying|application|hiring|vacancy|recruitment)\b/i.test(
                    combinedUser.join(" ")
                )
            const isContact =
                /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(latest) ||
                /\+?\d[\d\s().-]{8,}\d/.test(latest)
            const details = combinedUser.filter(
                (answer, index) =>
                    index > 0 &&
                    !/^(explore a new idea|improve an existing experience|build a digital product)$/i.test(
                        answer
                    )
            )
            if (
                !isPortfolioOnly &&
                !isCareer &&
                !isContact &&
                details.length < 4
            ) {
                const known = getKnownProjectContext(visibleMessages)
                const text = combinedUser.join(" ").toLowerCase()
                const previousAssistant = projectHistory
                    .filter((m) => m.role === "assistant")
                    .map((m) => m.content)
                const asked = previousAssistant.join(" ").toLowerCase()
                const isPackaging =
                    known.hasPackaging || /\bpackag|label design/i.test(text)
                const isBrand = known.hasBrand || /\bbrand|logo/i.test(text)
                const isDigital =
                    known.hasUx ||
                    /\b(ui|ux|website|landing page|mobile app|dashboard|saas)\b/i.test(
                        text
                    )
                const questionWasAsked = (pattern: RegExp) =>
                    pattern.test(asked)
                let question = ""

                // If this is a website for an already known business, establish its
                // purpose first instead of asking the industry again.
                if (
                    newProjectDiscoveryRef.current &&
                    /\b(website|web ?app|online store|e-?commerce)\b/i.test(
                        text
                    ) &&
                    !questionWasAsked(
                        /shop directly|shop online|e-?commerce or|showcase|website.*purpose|customers.*(shop|browse)/i
                    )
                ) {
                    question = `For ${known.industry ? `your ${known.industry} business` : "the new website"}, should customers shop directly online, or mainly explore your products and brand?`
                } else if (
                    newProjectDiscoveryRef.current &&
                    /\b(website|web ?app|online store|e-?commerce)\b/i.test(
                        text
                    ) &&
                    !questionWasAsked(
                        /ui\/?ux.*development|design.*development|development.*design/i
                    ) &&
                    /shop|store|e-?commerce|showcase/i.test(asked)
                ) {
                    question =
                        "Are you looking for UI/UX design, website development, or both?"
                } else if (
                    !known.industry &&
                    !questionWasAsked(
                        /what (kind|type) of (product|business|brand)|what product|what does your (brand|business|product)|what are you (working on|building)/i
                    )
                ) {
                    question =
                        isBrand || isPackaging
                            ? "I'd love to understand the brand. What products or services does it offer?"
                            : "What kind of product or business is this project for?"
                } else if (
                    !questionWasAsked(
                        /which (part|aspect)|what (specifically|exactly)|what (kind|type) of (design|packaging)|what would you like (designed|to create)|what would you like the .* part to cover/i
                    ) &&
                    details.length <= 1
                ) {
                    question = isPackaging
                        ? `For your ${known.industry || "brand"}, what packaging are you looking to create—shopping bags, boxes, labels, or something else?`
                        : isBrand
                          ? `For your ${known.industry || "brand"} project, which part needs attention most—identity, packaging, or brand communication?`
                          : isDigital
                            ? "Which experience or part of the product would you like us to design or improve?"
                            : "What specifically would you like our team to help you create or improve?"
                } else if (
                    !questionWasAsked(
                        /new (collection|launch|project)|existing (product|packaging|brand)|refresh|starting from scratch|already exists/i
                    )
                ) {
                    question = isPackaging
                        ? "Is this packaging for an upcoming launch or collection, or are you refreshing existing packaging?"
                        : isBrand
                          ? "Is this a new brand you're launching, or are you refreshing an existing identity?"
                          : isDigital
                            ? "Are you designing a new experience or improving something people already use?"
                            : "Is this a new initiative or something you are looking to improve?"
                } else if (
                    !questionWasAsked(
                        /what (would|do|are) .* (achieve|goal|outcome|success)|what should .* (communicate|feel)|biggest (challenge|problem)|what matters most/i
                    )
                ) {
                    question =
                        isPackaging || isBrand
                            ? "What would you like people to feel or understand about your brand when they see the design?"
                            : "What's the most important outcome you want this project to achieve?"
                } else if (
                    !questionWasAsked(
                        /who (are|is|will)|target (audience|customer|user)|who do you want to reach/i
                    )
                ) {
                    question =
                        isBrand || isPackaging
                            ? "Who are the main customers you want this to connect with?"
                            : "Who will primarily use this product or experience?"
                } else {
                    question =
                        "What's one key challenge or detail you'd want our design team to know before getting started?"
                }
                setMessages([
                    ...visibleMessages,
                    { role: "assistant", content: question },
                ])
                setInput("")
                return
            }
        }

        // Handle contact decision deterministically, without asking the AI to repeat PII.
        if (contactChoiceRef.current === "awaiting") {
            setMessages(visibleMessages)
            setInput("")
            if (sameContactChoice(finalInput)) {
                setLoading(true)
                contactChoiceRef.current = "reuse"
                try {
                    const delivered = await submitProjectLead(
                        visibleMessages,
                        true
                    )
                    if (!delivered)
                        setMessages((prev) => [
                            ...prev,
                            {
                                role: "assistant",
                                content:
                                    "I couldn't submit the new enquiry. Would you like to try again with the same contact details?",
                            },
                        ])
                    if (!delivered) contactChoiceRef.current = "awaiting"
                } finally {
                    setLoading(false)
                }
                return
            }
            if (newContactChoice(finalInput)) {
                contactChoiceRef.current = "new"
                newContactStartRef.current = visibleMessages.length
                newProjectDiscoveryRef.current = false
                setMessages((prev) => [
                    ...prev,
                    {
                        role: "assistant",
                        content:
                            "Of course. Please share the name and email address or phone number you'd like us to use for this enquiry.",
                    },
                ])
                return
            }
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content:
                        "Would you like to use your previous contact details, or share new ones for this project?",
                },
            ])
            return
        }

        // Replacement contact for a second (or later) project: submit directly once
        // details are available. Do not depend on the AI emitting [LEAD_READY].
        if (contactChoiceRef.current === "new") {
            setMessages(visibleMessages)
            setInput("")
            const replacementText = visibleMessages
                .slice(newContactStartRef.current)
                .filter((m) => m.role === "user")
                .map((m) => m.content)
                .join(" ")
            const hasContact =
                /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(
                    replacementText
                ) || /\+?\d[\d\s().-]{8,}\d/.test(replacementText)
            if (!hasContact) {
                setMessages((prev) => [
                    ...prev,
                    {
                        role: "assistant",
                        content:
                            "Please share your new name and an email address or phone number for this project.",
                    },
                ])
                return
            }
            setLoading(true)
            try {
                const delivered = await submitProjectLead(
                    visibleMessages,
                    false
                )
                if (!delivered) {
                    setMessages((prev) => [
                        ...prev,
                        {
                            role: "assistant",
                            content:
                                "I have your new contact method, but couldn't finish submitting this enquiry. Please share your name as well, or try sending the contact details again.",
                        },
                    ])
                }
            } finally {
                setLoading(false)
            }
            return
        }

        setMessages(visibleMessages)

        setInput("")

        setLoading(true)

        try {
            const response = await fetch(
                `${API_BASE}/chat`,

                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify({
                        messages: [
                            { role: "system", content: systemPrompt },
                            {
                                role: "system",
                                content: capturedLeadRef.current
                                    ? contactChoiceRef.current === "new"
                                        ? `The visitor has chosen NEW contact details for the current DISTINCT project. Use ONLY the name and contact in the visitor's newest message, not the previous project's details. Once they provide a name and email OR phone, confirm the handoff with [LEAD_READY]. Do not ask any more questions.`
                                        : newProjectDiscoveryRef.current
                                          ? `A SECOND, SEPARATE project is underway. You have ALREADY asked the visitor what their new project is, and they have now answered. Use current-project messages for the new requirement while retaining previously stated business/industry facts if this is the same business. You have completed four discovery answers. Briefly acknowledge their specific work, recommend its correct expert (UI/UX design: Amay; development: Studio Vitamin D development team; branding: Studio Vitamin D branding team; communication: Abhay; graphic: Kedar; visual: Amar), and append [CONFIRM_REUSE]. Do not ask for contact details, and do not append [LEAD_READY]. Do not recommend case studies yet.`
                                          : `An earlier lead has been submitted. Contact is saved. Answer follow-ups normally without requesting contact again; a DISTINCT new project must first receive its own project-discovery question, followed by expert recommendation and contact reuse confirmation.`
                                    : `CONTACT CHECK: Review prior USER messages for contact details before asking. When introducing the expert and requesting missing contact, write two brief paragraphs separated by a blank line: warm expert intro, then a short contact question. Once name plus email OR phone are supplied and handoff accepted, use [LEAD_READY].`,
                            },

                            ...(newIdeaFlowRef.current &&
                            !leadEmailSentRef.current
                                ? [
                                      {
                                          role: "system",
                                          content:
                                              "This is the Explore a New Idea discovery flow. The first question about what they plan to create has already been asked. Understand their reply; if their intended service or problem is still unclear, ask ONE helpful clarifying question. After four meaningful project discovery answers, recommend the fitting service and expert and collect contact. Do NOT show case studies, past-work links, portfolio or work examples before confirmed lead submission. Don't introduce a generic case study.",
                                      },
                                  ]
                                : []),
                            {
                                role: "system",
                                content: (() => {
                                    const known =
                                        getKnownProjectContext(visibleMessages)
                                    return `DISCOVERY MEMORY (visitor statements only): ${known.industry ? `Industry/business already identified: ${known.industry}.` : "Industry not yet provided."} ${known.hasPackaging ? "Packaging requested." : ""} ${known.hasBrand ? "Brand work discussed." : ""} ${known.hasUx ? "UI/UX discussed." : ""} Never ask again for information already explicitly supplied. An additional deliverable such as packaging for a known fashion brand belongs to that existing project unless the visitor explicitly says it is separate. Do not recommend the expert before four meaningful project discovery answers have been collected. After that, recommend the right expert and ask only for name and email OR phone. Never invent missing specifics or ask a redundant question.`
                                })(),
                            },
                            ...visibleMessages.map((m) => ({
                                role:
                                    m.role === "assistant"
                                        ? "assistant"
                                        : "user",

                                content: m.content,
                            })),
                        ],

                        temperature: 0.85,

                        max_tokens: 420,
                    }),
                }
            )

            const data = await response.json()

            if (!response.ok)
                throw new Error(data?.error?.message || "Request failed")

            const botReply =
                data?.choices?.[0]?.message?.content ||
                "Got it. Tell me a little more about what you’re trying to achieve."

            const showCareerForm = botReply.includes("[CAREER_FORM]")

            const visibleReply = botReply

                .replace("[LEAD_READY]", "")

                .replace("[CAREER_FORM]", "")
                .replace("[CONFIRM_REUSE]", "")

                .replace(/---INTERNAL_DATA---[\s\S]*$/g, "")

                .trim()

            const discoveryReply =
                newIdeaFlowRef.current && !leadEmailSentRef.current
                    ? visibleReply
                          .replace(
                              /\[([^\]\n]+)\]\(https?:\/\/www\.vitamin-d\.in\/(?:case-study|design-for-digital)[^\s)]*\)/gi,
                              ""
                          )
                          .replace(
                              /https?:\/\/www\.vitamin-d\.in\/(?:case-study|design-for-digital)[^\s)]*/gi,
                              ""
                          )
                          .trim()
                    : visibleReply

            const assistantMessage: Message = {
                role: "assistant",

                content: discoveryReply,

                showCareerForm,
            }

            const updatedMessages = [...visibleMessages, assistantMessage]

            setMessages(updatedMessages)

            const isLeadReady = shouldCreateLead(updatedMessages, botReply)
            const wantsReuseConfirmation =
                botReply.includes("[CONFIRM_REUSE]") && !showCareerForm

            if (
                newProjectDiscoveryRef.current &&
                capturedLeadRef.current &&
                contactChoiceRef.current === "none" &&
                !showCareerForm &&
                (wantsReuseConfirmation ||
                    /\b(connect you with|introduce you to|our (ui\/?ux|branding|visual|graphic|development) (expert|team)|Studio Vitamin D Team)\b/i.test(
                        discoveryReply
                    ))
            ) {
                // Deterministic handoff after the new project's discovery reply;
                // don't depend on the model remembering to emit [CONFIRM_REUSE].
                contactChoiceRef.current = "awaiting"
                newProjectDiscoveryRef.current = false
                setMessages((prev) => [
                    ...prev,
                    { role: "assistant", content: existingContactQuestion() },
                ])
            } else if (
                isLeadReady &&
                (contactChoiceRef.current === "new" ||
                    !leadEmailSentRef.current)
            ) {
                const delivered = await submitProjectLead(
                    updatedMessages,
                    false
                )
                if (!delivered) {
                    setMessages((prev) => [
                        ...prev,
                        {
                            role: "assistant",
                            content:
                                "I couldn't complete the enquiry yet. Please check the contact details or try again.",
                        },
                    ])
                }
            }
        } catch {
            setMessages((prev) => [
                ...prev,

                {
                    role: "assistant",

                    content:
                        "I’m having trouble connecting right now. Could you try again in a moment?",
                },
            ])
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={styles.wrapper}>
            <AnimatePresence>
                {open && (
                    <motion.div
                        ref={chatPanelRef}
                        className="dlight-responsive-panel"
                        role="dialog"
                        aria-label="D-Light chat"
                        style={styles.chatBox}
                        initial={{ opacity: 0, y: 24, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 24, scale: 0.96 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                        {showOpeningAnimation ? (
                            <div style={styles.openingScreen}>
                                {loadingAnimationSource && (
                                    <div
                                        ref={openingAnimationRef}
                                        style={styles.openingCharacter}
                                        aria-label="D-Light loading animation"
                                    />
                                )}
                            </div>
                        ) : (
                            <>
                                {/* Header bar: close button stays in its original place. */}
                                <div
                                    style={{
                                        ...styles.header,
                                        position: "relative",
                                        zIndex: 1,
                                    }}
                                >
                                    <button
                                        type="button"
                                        aria-label="Close D-Light chat"
                                        onClick={() => setOpen(false)}
                                        style={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: "50%",
                                            background:
                                                "rgba(255, 255, 255, 0.35)",
                                            backdropFilter: "blur(12px)",
                                            WebkitBackdropFilter: "blur(12px)",
                                            border: "1px solid rgba(255, 255, 255, 0.65)",
                                            boxShadow:
                                                "0 4px 16px rgba(0, 0, 0, 0.08)",
                                            color: "#333333",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            padding: 0,
                                            cursor: "pointer",
                                            marginLeft: "auto",
                                            flexShrink: 0,
                                            position: "relative",
                                            zIndex: 3,
                                        }}
                                    >
                                        <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                        >
                                            <path d="M18 6L6 18M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                {/* Independent overlay, not a child of the header: avoids
                                    live-site header CSS rules hiding D-Light's identity. */}
                                <div
                                    data-dlight-header-identity="true"
                                    style={{
                                        position: "absolute",
                                        top: 0,
                                        left: 18,
                                        width: "calc(100% - 102px)",
                                        height: 70,
                                        display: "flex",
                                        flexDirection: "row",
                                        alignItems: "center",
                                        justifyContent: "flex-start",
                                        zIndex: 10,
                                        opacity: 1,
                                        visibility: "visible",
                                        pointerEvents: "none",
                                        boxSizing: "border-box",
                                    }}
                                >
                                    <div
                                        style={{
                                            width: 48,
                                            height: 48,
                                            minWidth: 48,
                                            flexShrink: 0,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            overflow: "visible",
                                        }}
                                    >
                                        {delightIconSource ? (
                                            <DLightHeaderLottie
                                                source={delightIconSource}
                                            />
                                        ) : characterImage ? (
                                            <img
                                                src={characterImage}
                                                alt="D-Light"
                                                style={{
                                                    width: 48,
                                                    height: 48,
                                                    objectFit: "contain",
                                                    display: "block",
                                                }}
                                            />
                                        ) : (
                                            <span
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    width: 44,
                                                    height: 44,
                                                    borderRadius: "50%",
                                                    background: "#FF8A1F",
                                                    color: "#FFFFFF",
                                                    fontSize: 22,
                                                    fontWeight: 700,
                                                }}
                                            >
                                                D
                                            </span>
                                        )}
                                    </div>
                                    <div
                                        style={{
                                            display: "flex",
                                            flexDirection: "column",
                                            justifyContent: "center",
                                            alignItems: "flex-start",
                                            flex: "1 1 auto",
                                            minWidth: 0,
                                            opacity: 1,
                                            visibility: "visible",
                                        }}
                                    >
                                        <div
                                            style={{
                                                display: "block",
                                                fontFamily:
                                                    "Inter, Arial, sans-serif",
                                                fontSize: 18,
                                                lineHeight: "24px",
                                                fontWeight: 800,
                                                color: "#20140A",
                                                opacity: 1,
                                                visibility: "visible",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            D-Light
                                        </div>
                                    </div>
                                </div>

                                <div
                                    ref={messagesRef}
                                    className="dlight-messages"
                                    style={styles.messages}
                                    onWheel={handleMessagesWheel}
                                    onTouchStart={(e) => e.stopPropagation()}
                                    onTouchMove={(e) => e.stopPropagation()}
                                >
                                    {messages.map((msg, index) => {
                                        const isUser = msg.role === "user"

                                        return (
                                            <div
                                                key={index}
                                                style={{
                                                    ...styles.messageRow,

                                                    justifyContent: isUser
                                                        ? "flex-end"
                                                        : "flex-start",
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        gap: 9,
                                                        maxWidth: "76%",
                                                        minWidth: 0,
                                                    }}
                                                >
                                                    {(isUser
                                                        ? [msg.content]
                                                        : msg.content
                                                              .split(/\n\s*\n/)
                                                              .filter(Boolean)
                                                    ).map((part, partIndex) => (
                                                        <div
                                                            key={partIndex}
                                                            style={{
                                                                ...styles.messageBubble,
                                                                maxWidth:
                                                                    "100%",
                                                                ...(isUser
                                                                    ? styles.userBubble
                                                                    : styles.botBubble),
                                                            }}
                                                        >
                                                            <div
                                                                style={{
                                                                    whiteSpace:
                                                                        "pre-wrap",
                                                                }}
                                                            >
                                                                {renderChatContent(
                                                                    part
                                                                )}
                                                            </div>
                                                            {msg.showCareerForm &&
                                                                partIndex ===
                                                                    0 && (
                                                                    <a
                                                                        href="https://docs.google.com/forms/d/e/1FAIpQLSenyXYR4WogLkCqg7ahlzqT1AGzrZW_LIdo-SzxiPgURx0Ieg/viewform"
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        style={
                                                                            styles.applyButton
                                                                        }
                                                                    >
                                                                        🚀 Apply
                                                                        Now
                                                                    </a>
                                                                )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )
                                    })}

                                    {messages.length === 1 && (
                                        <div
                                            className="dlight-quick-wrap"
                                            style={styles.quickWrap}
                                        >
                                            {quickPrompts.map((item) => (
                                                <button
                                                    key={item}
                                                    style={styles.quickButton}
                                                    onClick={() =>
                                                        sendMessage(item)
                                                    }
                                                >
                                                    {item}
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    {messages.length > 1 &&
                                        !loading &&
                                        contextualQuickReplies.length > 0 && (
                                            <div
                                                className="dlight-contextual-wrap"
                                                style={styles.contextualWrap}
                                            >
                                                <div
                                                    style={
                                                        styles.contextualChips
                                                    }
                                                >
                                                    {contextualQuickReplies.map(
                                                        (reply) => (
                                                            <button
                                                                key={reply}
                                                                type="button"
                                                                style={
                                                                    styles.contextualButton
                                                                }
                                                                onClick={() =>
                                                                    sendMessage(
                                                                        reply
                                                                    )
                                                                }
                                                            >
                                                                {reply}
                                                            </button>
                                                        )
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                    {loading && (
                                        <div style={styles.typingRow}>
                                            <div style={styles.typingBubble}>
                                                <motion.span
                                                    style={styles.dot}
                                                    animate={{
                                                        opacity: [0.3, 1, 0.3],
                                                    }}
                                                    transition={{
                                                        duration: 0.8,

                                                        repeat: Infinity,
                                                    }}
                                                />

                                                <motion.span
                                                    style={styles.dot}
                                                    animate={{
                                                        opacity: [0.3, 1, 0.3],
                                                    }}
                                                    transition={{
                                                        duration: 0.8,

                                                        repeat: Infinity,

                                                        delay: 0.15,
                                                    }}
                                                />

                                                <motion.span
                                                    style={styles.dot}
                                                    animate={{
                                                        opacity: [0.3, 1, 0.3],
                                                    }}
                                                    transition={{
                                                        duration: 0.8,

                                                        repeat: Infinity,

                                                        delay: 0.3,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div
                                    className="dlight-input-wrap"
                                    style={styles.inputWrap}
                                >
                                    <div style={styles.inputContainer}>
                                        <input
                                            value={input}
                                            onChange={(e) =>
                                                setInput(e.target.value)
                                            }
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter")
                                                    sendMessage()
                                            }}
                                            placeholder="Tell D-Light what you're exploring..."
                                            className="dlight-input-field"
                                            style={styles.input}
                                        />

                                        <button
                                            onClick={() => sendMessage()}
                                            aria-label="Send message"
                                            disabled={loading}
                                            style={{
                                                ...styles.sendInside,

                                                opacity: loading ? 0.6 : 1,
                                            }}
                                        >
                                            ➤
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                ref={launcherButtonRef}
                onClick={(event) => {
                    event.stopPropagation()
                    openChat()
                }}
                style={{
                    ...styles.characterBtn,
                    visibility: open ? "hidden" : "visible",
                    pointerEvents: open ? "none" : "auto",
                }}
                aria-label="Open D-Light chat"
                aria-expanded={open}
                aria-hidden={open}
                tabIndex={open ? -1 : 0}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
            >
                <div
                    ref={launcherAnimationRef}
                    style={styles.characterAnimation}
                    aria-hidden="true"
                />
                {!launcherAnimationReady && (
                    <span style={styles.characterFallback} aria-hidden="true">
                        Chat
                    </span>
                )}
            </motion.button>
        </div>
    )
}

const styles: Record<string, React.CSSProperties> = {
    wrapper: {
        position: "fixed",

        right: 20,

        bottom: 20,

        zIndex: 99999,

        display: "flex",

        flexDirection: "column",

        alignItems: "flex-end",

        fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    },

    chatBox: {
        width: 410,

        height: 590,

        maxHeight: "calc(100vh - 140px)",

        background: "#FFFDF9",

        borderRadius: 28,

        overflow: "hidden",

        boxShadow: "0 8px 24px rgba(0,0,0,.08)",

        border: "1px solid rgba(255,122,0,0.18)",

        position: "fixed",

        right: 20,

        bottom: 20,

        zIndex: 99999,

        display: "flex",

        flexDirection: "column",
    },

    header: {
        position: "relative",
        width: "100%",
        height: 70,
        minHeight: 70,
        flexShrink: 0,
        boxSizing: "border-box",
        background: "#FFFFFF",
        borderBottom: "1px solid rgba(0,0,0,.06)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 18px",
        isolation: "isolate",
    },
    headerLeft: {
        position: "relative",
        zIndex: 2,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: 12,
        flex: "1 1 auto",
        minWidth: 0,
        minHeight: 50,
        opacity: 1,
        visibility: "visible",
    },
    headerIconBox: {
        display: "flex",
        width: 48,
        height: 48,
        flex: "0 0 48px",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
    },
    headerIconFallback: {
        width: 42,
        height: 42,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: "50%",
        background: "#FF8A1F",
        color: "white",
        fontSize: 22,
        fontWeight: 700,
    },
    headerIdentity: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        minWidth: 0,
        flex: "1 1 auto",
        opacity: 1,
        visibility: "visible",
    },

    openingScreen: {
        width: "100%",
        height: "100%",
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#FFFDF9",
    },
    openingCharacter: {
        width: 180,
        height: 180,
        pointerEvents: "none",
    },
    openingFallback: {
        color: "#D86C0A",
        fontSize: 22,
        fontWeight: 700,
    },
    headerLottie: {
        width: 48,
        height: 48,
        flexShrink: 0,
        pointerEvents: "none",
    },
    headerAvatar: {
        width: 44,

        height: 44,

        objectFit: "contain",

        borderRadius: "50%",

        background: "#FFF7EC",
    },

    title: {
        fontSize: 18,

        fontWeight: 800,

        color: "#20140A",
    },

    subtitle: {
        fontSize: 12.5,

        color: "#8C8C8C",

        marginTop: 4,

        fontWeight: 500,
    },

    close: {
        position: "relative",
        zIndex: 3,
        marginLeft: 12,
        flexShrink: 0,
        width: 36,

        height: 36,

        textAlign: "center",

        borderRadius: "50%",

        border: "none",

        background: "#F5F5F5",

        color: "#666",

        fontSize: 26,

        cursor: "pointer",

        lineHeight: "30px",
    },

    applyButton: {
        display: "inline-flex",

        alignItems: "center",

        justifyContent: "center",

        marginTop: 14,

        padding: "12px 18px",

        borderRadius: 12,

        background: "#FF8A1F",

        color: "#fff",

        textDecoration: "none",

        fontWeight: 700,

        fontSize: 14,

        transition: "all .2s ease",
    },

    messages: {
        flex: 1,

        minHeight: 0,

        padding: 18,

        overflowY: "auto",

        overflowX: "hidden",

        WebkitOverflowScrolling: "touch",

        overscrollBehavior: "contain",

        touchAction: "pan-y",

        background: "#FAFAFA",
    },

    messageRow: {
        width: "100%",

        display: "flex",

        gap: 10,

        marginBottom: 18,

        alignItems: "flex-start",
    },

    messageBubble: {
        maxWidth: "76%",

        padding: "13px 15px",

        borderRadius: 18,

        fontSize: 14.2,

        lineHeight: 1.48,

        whiteSpace: "pre-wrap",

        wordBreak: "break-word",
    },

    botBubble: {
        background: "#FFFFFF",

        color: "#20140A",

        border: "1px solid rgba(0,0,0,.06)",

        borderTopLeftRadius: 0,
    },

    userBubble: {
        background: "#FF8A1F",

        color: "#ffffff",

        borderTopRightRadius: 0,
    },

    quickWrap: {
        display: "flex",

        flexWrap: "wrap",

        gap: 8,

        marginLeft: 16,

        marginTop: 4,
    },

    quickButton: {
        border: "1px solid rgba(255,122,0,0.18)",

        background: "#FFFFFF",

        color: "#1E1E1E",

        borderRadius: 999,

        padding: "10px 14px",

        fontSize: 12.5,

        fontWeight: 700,

        cursor: "pointer",
    },

    contextualWrap: {
        marginLeft: 16,
        marginTop: -5,
        marginBottom: 18,
    },
    contextualChips: {
        display: "flex",
        flexWrap: "wrap",
        gap: 7,
    },
    contextualButton: {
        border: "1px solid rgba(216,108,10,.35)",
        background: "#FFFFFF",
        color: "#A65208",
        borderRadius: 18,
        padding: "8px 11px",
        fontSize: 12,
        lineHeight: 1.35,
        cursor: "pointer",
        textAlign: "left",
        maxWidth: "100%",
    },
    typingRow: {
        display: "flex",

        alignItems: "center",

        gap: 10,

        marginBottom: 14,
    },

    typingBubble: {
        display: "flex",

        gap: 5,

        alignItems: "center",

        background: "#FFFFFF",

        border: "1px solid rgba(0,0,0,.06)",

        padding: "13px 15px",

        borderRadius: 18,

        borderTopLeftRadius: 7,
    },

    dot: {
        width: 6,

        height: 6,

        borderRadius: "50%",

        background: "#FF8A1F",

        display: "inline-block",
    },

    inputWrap: {
        height: 88,

        flexShrink: 0,

        borderTop: "1px solid rgba(0,0,0,.06)",

        background: "#fff",

        padding: "16px",
    },

    inputContainer: {
        position: "relative",

        width: "100%",
    },

    input: {
        width: "100%",
        boxSizing: "border-box",

        height: 54,

        borderRadius: 999,

        border: "1px solid rgba(0,0,0,.08)",

        background: "#FAFAFA",

        padding: "0 60px 0 18px",

        fontSize: 14,

        outline: "none",

        transition: "all .2s ease",
    },

    mic: {
        width: 48,

        height: 48,

        borderRadius: "50%",

        border: "1px solid rgba(0,0,0,.08)",

        background: "#FAFAFA",

        color: "#444",

        fontSize: 20,

        cursor: "pointer",

        flexShrink: 0,
    },

    micActive: {
        background: "#FF8A1F",

        color: "#fff",

        border: "1px solid #FF8A1F",
    },

    sendInside: {
        position: "absolute",

        right: 6,

        top: 6,

        width: 42,

        height: 42,

        borderRadius: "50%",

        border: "none",

        background: "#FF8A1F",

        color: "#fff",

        cursor: "pointer",

        fontSize: 18,

        display: "flex",

        alignItems: "center",

        justifyContent: "center",

        transition: "all .2s ease",
    },

    characterBtn: {
        width: 132,

        height: 132,

        border: "none",

        background: "transparent",

        cursor: "pointer",

        padding: 0,

        position: "relative",
    },

    characterAnimation: {
        width: "100%",
        height: "100%",
        display: "block",
        pointerEvents: "none",
    },
    characterFallback: {
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        background: "transparent",
        color: "transparent",
        fontSize: 16,
        fontWeight: 700,
        pointerEvents: "none",
    },
    character: {
        width: "100%",

        height: "100%",

        objectFit: "contain",

        filter: "none",
    },
}
