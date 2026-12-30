/* Iftekhar, the LearnersCare AI assistant: guided talk, bookings, messages and sign-up,
   on top of the video assistant that is already on the site (window.lcSite).
   If this file or its service fails, that assistant keeps working as before.
   Source: learnerscare-website-source, phase-54-avatar-assistant/guide. Build: python3 build.py

   Settings on the script tag (all optional):
     data-api    address of the WordPress service (wordpress/lc-v3-assistant-service.php)
     data-voice  folder with the voice files
     data-demo   "1" = practice: nothing is booked, sent or fetched */
(function () {
'use strict';
if (window.__lcg) return; window.__lcg = 1;
var ME = document.currentScript, D = (ME && ME.dataset) || {}, HERE = ME && ME.src ? ME.src.replace(/[^\/]*$/, '') : '';
var API = D.api || location.origin + '/wp-json/lc-guide/v1/', VOICE = D.voice || HERE + 'audio/', TALK = D.talk || HERE + 'talk.mp4', DEMO = D.demo === '1';
var LINES = {"hello":"Hi, I'm the AI assistant for LearnersCare. I can answer your questions, book you a time, or help you get started. So, what brings you here today?","need":"So, what would you like to do? Learn something new, prepare for IELTS, train a team, or build a course of your own?","topic":"Good. What would you like to learn? Tell me the subject, and I'll find the right course for you.","courses":"Here are the courses that fit best. Open the first one and see what it covers. Or tell me a bit more, and I'll narrow it down.","nocourse":"I don't have a course on exactly that. You can look through the full catalogue, or tell me another subject you'd like.","enrol":"It's quick. Open the course page and press the enrol button. That takes you to Udemy, where you sign in, pay, and start the first lesson.","free":"Then let's start with something free. It's the first part of our thirty day career book, with the audio, and it comes to your email today.","freehow":"Press the button, and type your name and your email. Then open the mail we send you, and start with day one.","next":"After the free days, you can keep going with a full course on the skill you liked most. The whole path is on your screen.","ielts":"Great. Are you preparing for the test yourself, or do you teach IELTS?","ieltspart":"Which part worries you most? Reading, listening, writing, or speaking?","ieltsself":"Then here's a good place to start. Try the free practice demo first, and see how it feels. If you'd like a course book to study from, that's on your screen too.","ieltsapp":"IELTS Studio lets you practise all four parts of the test, and then sit a full mock exam. The demo is free, so you can try it right now.","ieltsteach":"We have plans for teachers with a class of their own, and for whole schools and coaching centres. They're all on the pricing page, or you can ask us a question first.","trainteam":"For a team, we bring ready lessons, and the tools to make your own. We can set it all up on your own website, too. How many people would you like to train?","teamsite":"Good. And where should the training run? On a website you already have, or on a new one that we build for you?","teamask":"Thank you, that helps. Add your name and your email, and a person will write back with one fixed price. Asking is free.","make":"Nice. So, would you like to make the course yourself, or would you rather have our team produce it for you?","master":"We have a course on exactly this. It takes you from your first idea all the way to your launch, and the first lesson is free.","stage":"Good. Is your course already finished, or are you still working on it?","self":"Then our own tools can help you. What do you want to make? Whiteboard videos, animated videos, or a place to host them?","team":"What do you need most right now? Videos, a voice-over, or a complete course website?","promote":"Then the next step is to get it in front of learners. We can promote it for you, and we can improve the listing. The prices are on your screen.","start":"If that sounds right, the next step is easy. Pick a time to talk, or leave a message, and we'll take it from there. The consultation is free.","prices":"The prices are on your screen. Which one is closest to what you need?","appwait":"The details are on your screen. This app isn't on sale yet, but you can join the waitlist from its page.","applive":"Good news, this one is open now. Its page shows you what it does, what it costs, and how to start.","appsnow":"Some of our apps are on sale now, and some still have a waitlist. The list on your screen shows which is which.","apprefund":"The refund terms are on our refund policy page. Please read them before you buy, and ask us if anything isn't clear.","wait":"That one isn't on sale yet, so there's nothing to pay today. Send us a message, and a person will tell you when it opens.","bookwho":"Of course. Would you like ten minutes with me, the AI assistant, or a reply from a person on our team?","booktime":"Here are the next free times, in your own time zone. Pick the one that suits you.","bookform":"Good choice. Now add your name and your email, so the link can reach you.","booked":"You're booked. The time and the link are on your screen, and a confirmation is on its way to your email.","booktaken":"Someone just took that time, sorry. Here are the next free ones.","bookdown":"I can't open the calendar right now. Leave a message instead, and a person will write back to you.","message":"Sure. Tell me what you need, in your own words. A person on our team will read it and write back to you.","sent":"Thank you. Your message is with our team now, and a person will write back to you by email.","notsent":"Your message didn't go through, sorry. Please send it to our support address. It's on your screen.","more1":"Does that answer your question? Or is there something you're still not sure about?","more2":"What else would you like to know before you decide?","unsure":"I don't have confirmed information about that, so I won't guess. A person from our team can answer it. Shall I pass your question on?","outside":"That's outside what I can help with. But I know our courses, our software and our services well. So, what are you trying to do?","ai":"I'm an AI assistant, not a live person, and my voice is an AI voice. I answer only from information that LearnersCare has confirmed.","private":"Please don't share card numbers, passwords or codes here. If you need help with an order or an account, a person can help you by email.","person":"Of course. A real person can help you. The phone number and the email address are on your screen, or you can leave a message right here.","order":"I can't see orders or accounts from here. Please write to our support team with your order number, and they'll look into it for you.","discount":"I can't change a price or promise a discount. But the free courses page has real coupons, so it's worth a look.","thanks":"You're very welcome. I'm glad that helped. Is there anything else you'd like to ask?","hi":"Hello! It's good to have you here. Tell me what you're looking for, and I'll help you find it.","bye":"Thank you for stopping by. Come back any time, and I'll be right here.","privacy":"Your words are turned into text so that I can answer you, and this chat isn't recorded. If you book a time or leave a message, we keep only what you typed there.","book":"Yes, it's on sale now. The price and what you get are on your screen, and the button opens the page where you can order it.","again":"Sorry, I didn't quite get that. Could you say it another way, or pick one of the buttons?","studio":"That app takes the slides you already have, and turns them into a narrated video with captions. It's in early access, so online payment isn't open yet.","ict":"The HSC ICT course has narrated, interactive lessons in chapter order. It isn't on sale yet, but there's a waitlist you can join.","webpack":"Starter gives you a branded site with one course. Professional adds more courses and search engine setup. Authority adds a sales funnel, and longer support.","coupfree":"A free coupon has no cash value, so there's nothing to refund. You didn't pay anything for it."}, COURSES = [["Strategic Leadership: Project + Time Management | Office 365","strategic-leadership-project-time-management-office-365"],["Business AI: ChatGPT, Microsoft Copilot, Claude & Perplexity","business-ai-chatgpt-microsoft-copilot-claude-and-perplexity"],["AI-RolePlay for Spoken English Conversation & Pronunciation","ai-roleplay-for-spoken-english-conversation-pronunciation"],["IELTS Reading: Step-by-Step Interactive Course","ielts-reading-interactive-course"],["Master IELTS Speaking with GenAI-Powered Role-Play Practice","master-ielts-speaking-with-genai-powered-role-play-practice"],["Align HR Strategy and HR Analytics with Business Objectives","align-hr-strategy-and-hr-analytics-with-business-objectives"],["Business Leadership Management, Time and Project Management","business-leadership-management-time-and-project-management"],["ChatGPT AI Agents with Generative AI & Agentic AI Automation","chatgpt-ai-agents-with-generative-ai-agentic-ai-automation"],["Cold Calling Mastery: B2B Sales Empowerment & Sales Skills","cold-calling-mastery-b2b-sales-empowerment-and-sales-skills"],["Communication Skills for Leaders and Managers","communication-skills-for-leaders-and-managers"],["HR Analytics: Strategic HR Management & Leadership","hr-analytics-strategic-hr-management-leadership"],["How to Hire Freelancers: Smart Outsourcing Business Strategy","how-to-hire-freelancers-smart-outsourcing-business-strategy"],["Human Resources: HR Leadership & Strategic Management Skills","human-resources-hr-leadership-strategic-management-skills"],["Inclusive Leadership: Drive Diversity & Workplace Success","inclusive-leadership-drive-diversity-and-workplace-success"],["Master Microsoft Copilot: GenAI-Powered Office Productivity","master-microsoft-copilot-genai-powered-office-productivity"],["PowerPoint Presentation Mastery for Office 365 Productivity","powerpoint-presentation-mastery-for-office-365-productivity"],["Private Equity Fundraising & Crowdfunding Campaign Mastery","private-equity-fundraising-crowdfunding-campaign-mastery"],["Project Management for Leadership and Business Development","project-management-for-leadership-and-business-development"],["Slack & AI Project Management for Niche Website & Ecommerce","slack-ai-project-management-for-niche-website-ecommerce"],["Team Building: Leadership & Management Skills for Team Leads","team-building-leadership-management-skills-for-team-leads"],["Udemy Masterclass: Create, Launch and Market Online Courses","udemy-masterclass-course-creation"],["AI-Driven Domination | SEO, AI Content, and Video Marketing","ai-driven-domination-seo-ai-content-and-video-marketing"],["Amazon Affiliate Marketing: Amazon FBA | Kindle (KDP) | ACX","amazon-affiliate-marketing-amazon-fba-kindle-kdp-acx"],["Audiobook Creation: ChatGPT, Audacity, Amazon KDP & ACX","audiobook-creation-chatgpt-audacity-amazon-kdp-and-acx"],["B2B Lead Generation: Master Cold Email & LinkedIn Marketing","b2b-lead-generation-master-cold-email-linkedin-marketing"],["Digital Marketing: SEO, Lead Generation, and Email Marketing","digital-marketing-seo-lead-generation-and-email-marketing"],["Drive Website Traffic with SEO & Google Ads for Your Website","drive-website-traffic-with-seo-google-ads-for-your-website"],["Email Marketing Automation, Google Analytics & Split Testing","email-marketing-automation-google-analytics-and-split-testing"],["Facebook Ads Mastery: News Feed, PPC & FB Marketing Strategy","facebook-ads-mastery-news-feed-ppc-fb-marketing-strategy"],["Generative AI (GenAI): ChatGPT, AI Art & Content Generation","generative-ai-genai-chatgpt-ai-art-content-generation"],["List Building & Email Marketing: GetResponse & ConvertKit","list-building-email-marketing-getresponse-convertkit"],["Online Course Creation & Marketing Strategy – Passive Income","online-course-creation-marketing-strategy-passive-income"],["PPC Advertising: Google, Amazon, Pinterest & Facebook Ads","ppc-advertising-google-amazon-pinterest-facebook-ads"],["SEO & Keyword Research with Google Search Console Guide","seo-keyword-research-with-google-search-console-guide"],["SEO, Digital Marketing & Advertising Strategy Course Bundle","seo-digital-marketing-and-advertising-strategy-course-bundle"],["Sales Funnel: Launch Funnel with GoHighLevel & ClickFunnels","sales-funnel-launch-funnel-with-gohighlevel-clickfunnels"],["Search Engine Optimization (SEO) Audit & WordPress Mastery","search-engine-optimization-seo-audit-wordpress-mastery"],["Social Media & Digital Marketing with ChatGPT Content","social-media-and-digital-marketing-with-chatgpt-content"],["n8n: Automation for AI Cold Calling with Marketing Analytics","n8n-automation-for-ai-cold-calling-with-marketing-analytics"],["Emotional Intelligence and Conflict Management at Work","emotional-intelligence-and-conflict-management-at-work"],["Master Time Management | Boost Productivity and Efficiency","master-time-management-boost-productivity-and-efficiency"],["Public Speaking, Leadership Communication & Influence Skills","public-speaking-leadership-communication-influence-skills"],["Public Speaking: Presentation, Business Communication Skills","public-speaking-presentation-business-communication-skills"],["Self-Discipline & Personal Development: Leadership Mastery","self-discipline-personal-development-leadership-mastery"]], ROWS = {"S23":[["Promo intro, up to 1 min","$47"],["Promo video, up to 5 min","$97"],["Intro package with avatar and voice","$99"],["Course video, up to 1 hour","$229"],["Course video, 10 hours","$1,299"]],"S24":[["Voice-over, under 5 min","$27"],["Voice-over, up to 30 min","$79"],["Voice-over, up to 60 min","$129"],["Voice clone setup, your own voice","$19"]],"S25":[["Small","$97"],["Medium","$297"],["Large","$997"]],"S26":[["Starter","$97"],["Professional","$297"],["Authority","$997"],["SEO setup","$59"],["Sales funnel build","$75"]],"S27":[["Course link post","$9"],["Course page SEO rewrite","$19"],["Newsletter mention","$19"],["Sponsored article","$49"],["Udemy listing optimisation","$59"]],"S41":[["Per month","$27"],["Per year","$270"]],"S42":[["Per month","$49"],["Per year","$490"]],"S43":[["Per month","$49"],["Per year","$490"]]}, ROUTE = {"version":"2026-12-30.1","seller":"saan","sellers":{"saan":{"name":"SAAN TRADING INC","address":"10334 Robs Run Ct, Cypress, TX 77433, United States","clickfunnels_workspace":"jKKaXB","checkout":{"book":{"url":"https://www.saantrading.com/career30-book","price":"$9","on_sale":false},"masterclass":{"url":"https://www.saantrading.com/udemy-masterclass-course-checkout","price":"$9.99","on_sale":false}}},"learnerscare":{"name":"LearnersCare Inc.","address":"5900 Balcones Drive, Suite 100, Austin, TX 78731, USA","clickfunnels_workspace":"vMVNpV","checkout":{}}},"links":{"free":"https://learnerscare.myclickfunnels.com/career30-free","free_open":"https://learnerscare.myclickfunnels.com/career30-interactive","path":"https://learnerscare.myclickfunnels.com/career30-path","practice":"https://learnerscare.myclickfunnels.com/career30-practice","masterclass_page":"https://learnerscare.com/courses/udemy-masterclass-course-creation/","team":"https://learnerscare.myclickfunnels.com/team-training","consultation":"https://learnerscare.com/services/consultation/"}}, CSS = "#lcx .stg{order:1}#lcx .lcg{order:2;flex:1 1 auto;min-height:90px;overflow-y:auto;overscroll-behavior:contain;padding:10px 14px 4px;background:#F7F5FF;scrollbar-width:thin}#lcx .cta{order:3;padding-top:8px}#lcx .pn>form{order:4;padding-bottom:2px}#lcx .lcgn{order:5;flex:none;display:flex;justify-content:space-between;gap:10px;padding:2px 16px 8px;font:500 11.5px/1.35 Inter,Arial;color:#5b5876}#lcx .lcgn button{border:0;background:none;padding:0;color:#3A2FB8;font:700 11.5px Inter,Arial;cursor:pointer;text-decoration:underline;white-space:nowrap;flex:none;width:auto;height:auto;min-height:32px;overflow:visible}#lcx .hub{order:2;padding-top:10px}#lcx .pn:not(.brw) .hub,#lcx .pn.brw .lcg{display:none}#lcx .hd .aib{display:inline-block;margin-left:7px;padding:2px 7px;border-radius:9px;background:#FFC933;color:#17143F;font:800 10.5px/1.3 Inter,Arial;vertical-align:2px}#lcx .b{max-width:88%;width:fit-content;margin:0 0 8px;padding:9px 12px;border-radius:4px 14px 14px 14px;background:#fff;border:1px solid #E3DEFF;color:#1f2340;font:500 13.5px/1.5 Inter,Arial;overflow-wrap:anywhere}#lcx .b.me{margin-left:auto;border-radius:14px 4px 14px 14px;background:#3A2FB8;border-color:#3A2FB8;color:#fff}#lcx .b .more{border:0;background:none;padding:0 0 0 4px;color:#3A2FB8;font:700 12.5px Inter,Arial;cursor:pointer}#lcx .cd{margin:0 0 8px;border:1px solid #E3DEFF;border-radius:12px;background:#fff;overflow:hidden}#lcx .cd a,#lcx .cd p{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0;padding:9px 12px;min-height:40px;box-sizing:border-box;font:600 13px/1.4 Inter,Arial;color:#2b2670;text-decoration:none}#lcx .cd>*+*{border-top:1px solid #EFECFF!important}#lcx .cd a:hover{background:#F1EEFF}#lcx .cd a:after{content:\"\\203A\";font-size:18px;line-height:1}#lcx .cd p b{color:#0F172A;white-space:nowrap}#lcx .cd a span{flex:1}#lcx .cd a b{color:#0F172A;white-space:nowrap}#lcx .ch{display:flex;flex-wrap:wrap;gap:7px;margin:2px 0 10px}#lcx .ch button{border:1.5px solid #3A2FB8;border-radius:18px;background:#fff;color:#3A2FB8;padding:8px 13px;min-height:40px;font:700 13px/1.2 Inter,Arial;cursor:pointer}#lcx .ch button:hover{background:#3A2FB8;color:#fff}#lcx .bk,#lcx .lcgf{margin:0 0 10px;padding:12px;border:1px solid #E3DEFF;border-radius:14px;background:#fff;color:#1f2340;font:500 13px/1.45 Inter,Arial}#lcx .bk small,#lcx .lcgf small{display:block;color:#5b5876;font:500 12px/1.45 Inter,Arial}#lcx .bk .dy{display:flex;gap:6px;overflow-x:auto;margin:8px 0;padding-bottom:4px;scrollbar-width:thin}#lcx .bk .tm{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px;max-height:142px;overflow-y:auto;padding:2px}#lcx .bk button{flex:none;min-height:40px;padding:6px 11px;border:1.5px solid #CFC9F5;border-radius:10px;background:#fff;color:#2b2670;font:700 13px/1.2 Inter,Arial;cursor:pointer}#lcx .bk button:hover{border-color:#3A2FB8}#lcx .bk button[aria-pressed=true]{background:#3A2FB8;border-color:#3A2FB8;color:#fff}#lcx .lcgf{display:block}#lcx .lcgf label{display:block;margin:0 0 9px;font:700 12.5px/1.4 Inter,Arial;color:#2b2670}#lcx .lcgf input,#lcx .lcgf textarea{display:block;width:100%;box-sizing:border-box;min-height:42px;margin:4px 0 0;padding:9px 11px;border:1.5px solid #8F89BF;border-radius:10px;background:#fff;color:#1f2340;font:500 15px/1.4 Inter,Arial;box-shadow:none}#lcx .lcgf textarea{min-height:76px;resize:vertical}#lcx .lcgf .go{width:100%;min-height:46px;margin:4px 0 8px;border:0;border-radius:12px;background:#FFC933;color:#17143F;font:800 14.5px/1.2 Inter,Arial;cursor:pointer}#lcx .lcgf .go[disabled]{opacity:.6;cursor:wait}#lcx .lcgf .er{margin:0 0 8px;color:#B42318;font-weight:700}#lcx .lcgf .er:empty{display:none}#lcx .lcgf .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}#lcx .lcgf small a{color:#3A2FB8}#lcx .bk.ok{border:2px solid #16A37F}#lcx .bk.ok b{display:block;font:800 16px/1.35 Inter,Arial;color:#17143F}#lcx .bk.ok .ln{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#lcx .bk.ok .ln a{flex:1 1 120px;display:flex;align-items:center;justify-content:center;min-height:42px;padding:6px 10px;border:1.5px solid #3A2FB8;border-radius:10px;color:#3A2FB8;font:700 13px/1.2 Inter,Arial;text-decoration:none}#lcx .bk.ok .ln a:first-child{background:#3A2FB8;color:#fff}#lcx .dt i{display:inline-block;width:6px;height:6px;margin-right:4px;border-radius:50%;background:#6D55FF;animation:lcgd 1s infinite}#lcx .dt i:nth-child(2){animation-delay:.15s}#lcx .dt i:nth-child(3){animation-delay:.3s}@keyframes lcgd{50%{opacity:.25;transform:translateY(-3px)}}#lcx .cta a{display:flex;align-items:center;justify-content:center;line-height:1.25}#lcx .cta .p{flex:1.5}#lcx .cta.hot .p{animation:lcgh .9s 2}@keyframes lcgh{50%{transform:scale(1.03);box-shadow:0 0 0 5px rgba(255,201,51,.75)}}#lcx .stg .tk{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;pointer-events:none}#lcx .stg.vo .tk.on{opacity:1}#lcx .eq{position:absolute;left:12px;bottom:12px;display:none;gap:3px;align-items:flex-end;height:20px;padding:6px 9px;box-sizing:content-box;border-radius:14px;background:rgba(15,13,46,.75)}#lcx .stg.vo .eq{display:flex}#lcx .stg.vo .rpb,#lcx .stg.vo .ld{display:none}#lcx .eq i{width:4px;height:100%;border-radius:2px;background:#FFC933;transform-origin:bottom;animation:lcge .7s infinite alternate}#lcx .eq i:nth-child(2){animation-delay:.2s}#lcx .eq i:nth-child(3){animation-delay:.4s}@keyframes lcge{from{transform:scaleY(.25)}}#lcx button:focus-visible,#lcx a:focus-visible,#lcx .lcgf input:focus-visible,#lcx .lcgf textarea:focus-visible{outline:3px solid #FFC933;outline-offset:2px}#lcx .pn.frm .stg{aspect-ratio:auto;height:150px}@media (max-width:560px){#lcx .stg{aspect-ratio:auto;height:26vh}#lcx .stg video{object-position:50% 20%}#lcx input,#lcx .lcgf input,#lcx .lcgf textarea{font-size:16px}#lcx .pn.frm .stg{height:15vh}#lcx .pn.frm .cta{display:none}#lcx .lcgf label{margin-bottom:6px}#lcx .lcgf textarea{min-height:52px;height:52px}}@media (max-height:640px){#lcx .stg{aspect-ratio:auto;height:26vh}#lcx .pn.frm .stg{height:15vh}}@media (prefers-reduced-motion:reduce){#lcx .dt i,#lcx .eq i,#lcx .cta.hot .p{animation:none}}";
var U = 'https://learnerscare.com/', MEET = 'https://learnerscare-meeting.learnerscare-2020.workers.dev/';
var tagged = function (u) { return /myclickfunnels\.com|saantrading\.com/.test(u) ? u + (u.indexOf('?') < 0 ? '?' : '&') + 'utm_source=learnerscare&utm_medium=assistant' : u; };
var C = function (label, url, note) { return { l: label, u: tagged(/^http/.test(url) ? url : U + url), n: note || '' }; };

/* ---------- where each answer leads ---------- */
var CONSULT = C('Request a free consultation', 'services/consultation/'), CONTACT = C('Contact us', 'contact/'), BROWSE = C('Browse courses', 'courses/');
var DEMO_IELTS = C('Try the free IELTS demo', 'https://ieltspractice.learnerscare.com/demo'), PLANS = C('See IELTS Studio plans', 'https://ieltspractice.learnerscare.com/pricing');
var COUPONS = C('See today\u2019s free coupons', 'free-courses/'), PARTNER = C('See partner courses', 'partner-courses/'), PROMOTE = C('Promote my course', 'promote-your-course/'), APPS = C('See all the apps', 'software/'), PRICES = C('Compare app prices', 'software/pricing/');
var CTA = { S02: C('About LearnersCare', 'about-us/'), S03: CONTACT, S11: PARTNER, S12: PARTNER, S13: PARTNER, S14: COUPONS, S15: COUPONS, S16: COUPONS, S17: COUPONS, S18: C('List my course', 'submit-your-course/'), S19: C('Get a quote', 'submit-your-course/'), S21: PROMOTE, S27: PROMOTE, S33: C('Read the refund policy', 'refund-policy/'), S34: DEMO_IELTS, S35: C('See eBooks and guides', 'resources/'), S37: C('Read the refund policy', 'refund-policy/'), S39: C('Read the privacy policy', 'privacy-policy/'), S40: APPS, S41: C('Join the Stream waitlist', 'https://stream.learnerscare.com/stream-home'), S42: C('Join the Sketch waitlist', 'https://sketch.learnerscare.com/sketch-home'), S43: C('Join the Animate waitlist', 'https://animate.learnerscare.com/animate-home'), S44: DEMO_IELTS, S45: C('Join the Grammar waitlist', 'https://apps.learnerscare.com/apps'), S46: PRICES, S47: PRICES, S48: APPS, S49: C('See the White-Label Package', 'software/pricing/'), S50: C('See what is coming', 'upcoming/'), S51: C('Read the refund policy', 'refund-policy/'), X01: C('See AI Studio', 'software/ai-studio/'), X02: C('See the HSC ICT course', 'hsc-ict-course/'), X04: PLANS };
var AREA = {};
[['learn', 'S04 S05 S06 S07 S08 S09 S10 S11 S12 S13 S14 S15 S16 S17 S36 S37'], ['team', 'S20 S22 S23 S24 S25 S26 S28 S29 S30 S31 S32 S33 X05'], ['tools', 'S40 S41 S42 S43 S46 S47 S48 S49 S51 X01'], ['ielts', 'S34 S44 X03 X04'], ['sell', 'S18 S19 S21 S27']].forEach(function (a) { a[1].split(' ').forEach(function (i) { AREA[i] = a[0]; }); });
var OPEN = { learn: 'topic', team: 'team', tools: 'self', ielts: 'ielts', sell: 'stage' };

/* ---------- questions he asks, with their buttons: [label, value] ---------- */
var STEP = {
	need: [['Start free', 'free'], ['Learn a skill', 'learn'], ['Prepare for IELTS', 'ielts'], ['Train my team', 'trainteam'], ['Create or sell a course', 'make'], ['Book a time', 'bookwho']],
	topic: [['Leadership'], ['Digital marketing'], ['AI and ChatGPT'], ['HR'], ['Public speaking'], ['Amazon']],
	ielts: [['I\u2019m preparing myself', 'self'], ['I teach IELTS', 'teach']],
	ieltspart: [['Reading'], ['Listening'], ['Writing'], ['Speaking']],
	make: [['Make it myself', 'self'], ['Have your team make it', 'team'], ['Learn how to do it', 'master'], ['Mine is finished', 'done']],
	stage: [['It\u2019s finished', 'done'], ['Still working on it', 'make']],
	self: [['Whiteboard videos', 'S42'], ['Animated videos', 'S43'], ['Host my videos', 'S41'], ['Slides to video', 'X01']],
	team: [['Videos', 'S23'], ['Voice-over', 'S24'], ['A course website', 'S26'], ['Custom software', 'S25']],
	trainteam: [['Up to 10'], ['11 to 25'], ['26 to 100'], ['More than 100']],
	teamsite: [['Our own website'], ['An LMS we use'], ['We need a new site'], ['Not sure yet']],
	bookwho: [['10 minutes with the AI', 'booktime'], ['A person from the team', 'message']],
	unsure: [['Yes, pass it on', 'message'], ['No, thank you', 'need']]
};
/* free words, read as an answer to the open question */
var READ = {
	need: [['trainteam', /\b(train|training|teach)\b.{0,30}\b(team|staff|employees|company|organi[sz]ation|people)\b|\bcorporate training\b/], ['ielts', /\bielts\b/], ['free', /\bfree\b.{0,25}\b(e-?book|book|audio|guide|challenge|start)\b|^\W*(something )?free\W*$|\b(30|thirty).?day\b/], ['stage', /\b(sell|selling|promote|market my|more (sales|students|learners))\b/], ['make', /\b(build|create|make|start|launch|produce)\b.{0,30}\b(course|class|lesson|academy|school)/], ['team', /\b(videos?|voice.?over|website|avatar|dubbing)\b/], ['learn', /\b(learn|study|course|skill|improve)\b/], ['S01', /\b(just )?(looking|browsing)\b|not sure|don'?t know|nothing/]],
	ielts: [['teach', /\b(teach(er|ing)?|students?|coaching|school|institut|tutor)\b/], ['self', /\b(myself|self|me|i'?m|preparing|prepare|exam|test|student|yes|band)\b/]],
	ieltspart: [['Reading', /\bread/], ['Listening', /\blisten/], ['Writing', /\bwrit|essay|task/], ['Speaking', /\bspeak|speech|talk/], ['Reading', /\b(all|every|everything|both|not sure)\b/]],
	make: [['master', /\b(learn|teach me|show me|how)\b/], ['done', /\b(finished|ready|already|published)\b/], ['self', /\b(myself|my ?self|own|diy|tools?|software|first)\b/], ['team', /\b(team|you|produce|for me|done for|second|help)\b/]],
	stage: [['make', /\b(not (yet|finished|ready|done)|still|working|progress|no|idea|planning|half|almost)\b/], ['done', /\b(finished|done|ready|complete[d]?|live|yes|published|already|udemy)\b/]],
	self: [['S42', /\b(white ?board|doodle|sketch|draw)/], ['S43', /\b(animat|cartoon|character)/], ['S41', /\b(host|stream|upload|player)/], ['X01', /\b(slides?|powerpoint|ppt)\b/]],
	team: [['S24', /\bvoice|narrat|avatar|dub/], ['S26', /\b(website|site|lms|platform)\b/], ['S25', /\b(software|app|tool)\b/], ['S23', /\b(videos?|promo|intro|lessons?)\b/]],
	bookwho: [['message', /\b(person|human|team|someone|real|people)\b/], ['booktime', /\b(ai|you|assistant|ten|10|minutes?|yes)\b/]],
	unsure: [['message', /^\W*(yes|yeah|sure|ok(ay)?|please)\b/], ['need', /^\W*no\b/]]
};
var IDEAS = {
	learn: [['How do I enrol?', 'enrol'], ['Any free coupons?', 'S14'], ['Do I get a certificate?', 'S09'], ['Another subject', 'topic']],
	free: [['How do I sign up?', 'freehow'], ['What comes after it?', 'next'], ['Find me a course', 'learn']],
	ielts: [['What does the app do?', 'S44'], ['See the plans', 'plans'], ['Book a time', 'bookwho'], ['Something else', 'need']],
	team: [['Book a time', 'bookwho'], ['Is the consultation free?', 'S30'], ['What happens next?', 'S31'], ['Do I pay up front?', 'S20']],
	train: [['Try three free days', 'free'], ['Book a time', 'bookwho'], ['Something else', 'need']],
	sell: [['Can I list my course?', 'S18'], ['Book a time', 'bookwho'], ['Can you guarantee sales?', 'S22']],
	tools: [['Which can I buy now?', 'S48'], ['All app prices', 'S46'], ['Is there a bundle?', 'S47']],
	any: [['Which courses do you have?', 'S05'], ['What services do you offer?', 'S28'], ['Which apps do you have?', 'S40'], ['Book a time', 'bookwho'], ['Leave a message', 'message']]
};
/* things a visitor may say at any moment */
var WANT = [
	['private', /\b[2-6](?:[ -]?\d){13,18}\b|\b(my )?(password|pin|otp|cvv|cvc) (is|:)/i],
	['ai', /\b(are you|is this|am i talking to) (a |an )?(real|human|robot|ai\b|bot\b|live)/i],
	['order', /\b(my|our) (order|payment|invoice|receipt|account|login|password)\b|\bi (have )?(already )?(paid|bought|purchased)\b|\bcharged\b|\bcan'?t (log ?in|sign ?in|access)\b/i],
	['mybooking', /\b(my|change my|cancel my|move my) (booking|appointment|session|meeting)\b/i],
	['bookwho', /\b(appointment|schedule|reschedule)\b|\b(book|arrange|set up|have|get) (me )?(a |an |my )?(free )?(time|call|slot|meeting|session|consultation|demo call)\b/i],
	['message', /\b(leave|send|write) (you |them )?(a |my |an )?(message|note|enquiry|inquiry|question)\b|\b(have|make) an? (enquiry|inquiry)\b/i],
	['person', /\b(real person|human|call me|phone|whatsapp|(talk|speak|chat) (to|with) (a |an |the |your )?(person|someone|team|agent|support|human))\b|\bcomplain/i],
	['privacy', /\b(record(ed|ing)?|sav(e|ed|ing)|stor(e|ed|ing))\b.*\b(this|chat|conversation|voice|talk)\b|\b(this|chat|conversation|voice)\b.*\b(record(ed|ing)?|stored|saved)\b/i],
	['discount', /\b(discount|cheaper|lower price|best price|negotiat\w*|half price)\b/i],
	['trainteam', /\b(train|training for|upskill)\b.{0,25}\b(team|staff|employees|company|organi[sz]ation)\b|\bteam training\b/i],
	['free', /\bfree\b.{0,20}\b(e-?book|audio ?book|book|challenge|lessons?|days?)\b|\b(30|thirty).?day (challenge|book|career)/i],
	['master', /\budemy masterclass\b|\blearn (how )?to (create|make|build|launch|sell) (a |an |my |online |udemy )*courses?\b/i],
	['thanks', /^\W*(ok(ay)?[ ,]*)?(thanks?|thank you|great|perfect|wonderful|awesome)\b[^?]{0,25}$/i],
	['bye', /^\W*(good ?bye|bye|see you|that'?s all|nothing else|no,? (thanks|thank you))\b/i],
	['hi', /^\W*(hi|hello|hey|salam|assalamu alaikum|good (morning|evening|afternoon))\W*(there)?\W*$/i]
];

/* ---------- memory of this browser tab ---------- */
var S = { log: [], asked: '', path: '', topic: '', done: {}, cta: null, said: {}, team: {}, booked: null, last: '' };
try { var old = JSON.parse(sessionStorage.getItem('lcg')); if (old && old.log && old.team) S = old; } catch (e) {}
function save() { try { S.log = S.log.slice(-40); sessionStorage.setItem('lcg', JSON.stringify(S)); } catch (e) {} }

/* ---------- what is on sale now: read when the talk opens, so he never names an old offer ---------- */
var NOW = { offers: [], route: ROUTE };
function onSale(re) { var t = Date.now(); return NOW.offers.filter(function (o) { return o && o.status === 'live' && (re.test(o.slug) || re.test(o.name || '')) && !(o.starts && Date.parse(o.starts) > t) && !(o.ends && Date.parse(o.ends) < t) && /^https:\/\/([a-z0-9-]+\.)*(saantrading|learnerscare|myclickfunnels)\.com\//.test(o.url || ''); })[0]; }
function offer(o) { return o ? C(o.name, o.url, o.price_usd != null ? '$' + o.price_usd : '') : null; }
function shop(k) { var r = NOW.route || {}, s = (r.sellers || {})[r.seller] || {}, c = (s.checkout || {})[k]; return c && c.on_sale ? c : null; }
function link(k, back) { return ((NOW.route || {}).links || {})[k] || (ROUTE.links || {})[k] || back; }
var APP = { S41: ['LearnersCare Stream', /stream/i, 'software/stream/'], S42: ['LearnersCare Sketch', /sketch/i, 'software/sketch/'], S43: ['LearnersCare Animate', /animate/i, 'software/animate/'] };
function appRows() { var r = [C('IELTS Studio', PLANS.u, 'On sale now')]; Object.keys(APP).forEach(function (k) { var o = onSale(APP[k][1]); r.push(C(APP[k][0], o ? o.url : APP[k][2], o ? 'On sale now' : 'Waitlist')); }); r.push(C('English Grammar', 'software/english-grammar/', 'Waitlist'), C('AI Studio', 'software/ai-studio/', 'Early access')); return r; }

/* ---------- the service on learnerscare.com ---------- */
function id() { return (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2) + '-lcguide'); }
function call(path, data) {
	if (DEMO) return practice(path, data);
	var ac = window.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ac) ac.abort(); }, data ? 20000 : 9000);
	var o = data ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) } : {};
	if (ac) o.signal = ac.signal;
	return fetch(API + path, o).then(function (r) { clearTimeout(to); return r.json().catch(function () { return {}; }).then(function (j) { j.ok = r.ok && j.ok !== false; j.status = r.status; return j; }); }, function () { clearTimeout(to); return { ok: false, status: 0 }; });
}
function practice(path, data) {
	var q = Math.floor(Date.now() / 9e5), i, s = [];
	if (path === 'now') return Promise.resolve({ ok: true, offers: (D.offers && JSON.parse(D.offers)) || [], route: ROUTE });
	if (path === 'slots') { for (i = 1; i < 500; i++) if (i % 7 !== 3) s.push(q + i); return new Promise(function (r) { setTimeout(function () { r({ ok: true, slots: s }); }, 400); }); }
	return new Promise(function (r) { setTimeout(function () { r(path === 'book' ? { ok: true, slot: data.slot, link: MEET, mail: !!data.email, demo: true } : { ok: true, demo: true }); }, 700); });
}

var tries = 0;
(function wait() { var r = document.getElementById('lcx'); if (window.lcSite && r && lcSite._faq) return start(r); if (tries++ < 80) setTimeout(wait, 150); })();

function start(root) {
var q = function (s) { return root.querySelector(s); }, v = q('video'), stg = q('.stg'), pn = q('.pn'), form = q('form'), inp = q('input'), mic = q('.mc'), cta = q('.cta'), hub = q('.hub'), F = {};
if (!v || !stg || !pn || !form || !inp || !cta || !hub) return;
var site = { play: lcSite.play, decide: lcSite._decide };
lcSite._faq.forEach(function (f) { F[f.id] = f; });
var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
function btn(x, c, f) { var b = el('button', c, x); b.type = 'button'; b.onclick = f; return b; }

/* ---------- the panel ---------- */
var log = el('div', 'lcg'); log.setAttribute('role', 'log'); log.setAttribute('aria-label', 'Conversation'); log.tabIndex = 0; hub.parentNode.insertBefore(log, hub);
var note = el('div', 'lcgn'), brw = btn('Browse all questions', '', function () { var on = pn.classList.toggle('brw'); brw.textContent = on ? 'Back to our chat' : 'Browse all questions'; });
note.append(el('span', '', 'AI assistant with an AI voice. Please don\u2019t share passwords or card details.'), brw); form.after(note);
var eq = el('div', 'eq'); eq.innerHTML = '<i></i><i></i><i></i>';
/* a silent clip of the same presenter, shown while a voice line plays */
var tk = document.createElement('video'); tk.className = 'tk'; tk.muted = true; tk.loop = true; tk.playsInline = true; tk.preload = 'none'; tk.setAttribute('aria-hidden', 'true'); tk.onerror = function () { tk.classList.remove('on'); tk.bad = 1; };
stg.append(tk, eq);
var calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
var nm = q('.hd b'), sm = q('.hd small'), tip = q('.tip'); if (nm) { nm.textContent = 'Iftekhar'; nm.append(el('span', 'aib', 'AI assistant')); } if (sm) sm.textContent = 'Ask me, book a time, or get started'; if (tip) tip.textContent = 'I\u2019m Iftekhar, the AI assistant. Need a hand?';
pn.setAttribute('aria-label', 'Iftekhar, the LearnersCare AI assistant');
function chat() { pn.classList.remove('brw'); brw.textContent = 'Browse all questions'; }

/* ---------- speaking: approved videos and ready voice lines, one after the other ---------- */
var au = new Audio(), que = [], turnNo = 0, busy = false, endAt = 0; au.preload = 'auto';
function rest() { stg.classList.remove('vo'); try { tk.pause(); } catch (e) {} }
function hush() { que = []; busy = false; try { au.pause(); } catch (e) {} rest(); try { v.pause(); } catch (e) {} }
function next() {
	var i = que.shift(); rest(); if (!i) { busy = false; endAt = Date.now(); hear(); return; } busy = true;
	if (F[i] && F[i].vid) { site.play(i); return; }
	try { v.pause(); } catch (e) {} stg.classList.remove('done', 'tt', 'wl', 'ld1'); stg.classList.add('vo');
	au.src = VOICE + i + '.mp3'; au.muted = v.muted; var p = au.play(); if (p && p.catch) p.catch(function () { if (!au.paused || que.length) return; if (busy) next(); });
}
au.onplaying = function () { if (calm || tk.bad) return; if (!tk.src) tk.src = TALK; var p = tk.play(); if (p && p.then) p.then(function () { tk.classList.add('on'); }, function () {}); };
au.onended = next; au.onerror = function () { if (busy) next(); };
v.addEventListener('volumechange', function () { au.muted = v.muted; });
v.addEventListener('ended', function () { if (busy || que.length) next(); else endAt = Date.now(); });
v.addEventListener('error', function () { if (busy) next(); });
function speak(a) { hush(); que = a.slice(); next(); }

/* ---------- what is on the screen ---------- */
var mark = null;
function put(e) { log.appendChild(e); return e; }
function bubble(t, me, quiet) {
	var b = el('div', 'b' + (me ? ' me' : ''));
	if (!me && t.length > 210) { var cut = t.lastIndexOf(' ', 190); b.append(t.slice(0, cut) + '\u2026', btn('Read all', 'more', function () { b.textContent = t; })); } else b.textContent = t;
	put(b); if (!quiet) { S.log.push({ me: !!me, t: t }); save(); } return b;
}
function card(rows) {
	var c = el('div', 'cd');
	rows.forEach(function (r) { if (!r) return; if (r.u) { var a = el('a'); a.href = r.u; a.append(el('span', '', r.l)); if (r.n) a.append(el('b', '', r.n)); c.append(a); } else { var p = el('p'); p.append(el('span', '', r[0]), el('b', '', r[1])); c.append(p); } });
	return put(c);
}
function drop(sel) { var o = log.querySelectorAll(sel); for (var i = 0; i < o.length; i++) o[i].remove(); }
function chips(list) { drop('.ch'); if (!list || !list.length) return; /* always a way to the other paths */ if (list !== STEP.need && list !== IDEAS.any && !list.some(function (x) { return x[1] === 'need' || x[1] === 'bye'; })) list = list.concat([['Something else', 'need']]); var c = el('div', 'ch'); list.forEach(function (x) { c.append(btn(x[0], '', function () { hush(); bubble(x[0], true); pick(x[1] || x[0], x[0]); })); }); put(c); }
function button(c) { if (!c) return; S.cta = c; var p = cta.querySelector('.p'), s = cta.querySelector('.s'); p.textContent = c.l; p.href = c.u; var alt = c.u === CONTACT.u ? BROWSE : CONTACT; s.textContent = alt.l; s.href = alt.u; cta.classList.remove('hot'); void cta.offsetWidth; cta.classList.add('hot'); }
function begin() { drop('.bk:not(.ok),.lcgf'); pn.classList.remove('frm'); mark = log.lastElementChild; }
function show() { var y = mark && mark.isConnected ? mark.offsetTop - log.offsetTop - 8 : log.scrollHeight; requestAnimationFrame(function () { log.scrollTop = y; }); save(); }
function dots() { var d = el('div', 'b dt'); d.innerHTML = '<i></i><i></i><i></i>'; put(d); show(); return d; }
var L = function (i) { bubble(LINES[i]); return i; };

/* ---------- the conversation ---------- */
function ask(step) { S.asked = step; S.done[step] = (S.done[step] || 0) + 1; var i = L(step); chips(STEP[step]); return i; }
function follow(area) { /* one question back, so the talk goes on and leads somewhere */
	if (area) S.path = area; var a = S.path, o = OPEN[a], i;
	if (o && !S.done[o]) return ask(o);
	if (!a && !S.done.need) return ask('need');
	S.asked = '';
	if ((a === 'team' || a === 'sell') && !S.said.start) { S.said.start = 1; button(CONSULT); i = L('start'); chips([['Book a time', 'bookwho'], ['Leave a message', 'message']].concat((IDEAS[a] || []).filter(function (x) { return x[1] !== 'bookwho'; }).slice(0, 2))); return i; }
	S.n = (S.n || 0) + 1; i = L(S.n % 2 ? 'more1' : 'more2'); chips(IDEAS[a] || IDEAS.any); return i;
}
/* answers whose video is out of date or missing: a voice line in its place */
var SAY = { X01: 'studio', X02: 'ict', X03: 'wait', X04: 'ieltsteach', X05: 'webpack', S17: 'coupfree', S34: 'ieltsapp', S44: 'ieltsapp', S46: 'appsnow', S48: 'appsnow', S51: 'apprefund' };
function answer(i) {
	var a = [], o;
	if (/^(funnel|b\d)/.test(i)) { a.push(L('wait')); button(CONTACT); S.path = S.path || 'sell'; }
	else if (i === 'X03' && (o = onSale(/ielts-book/))) { a.push(L('book')); card([offer(o)]); button(C('Get the ' + o.name, o.url)); S.path = 'ielts'; S.done.ielts = 1; a.push(follow('ielts')); speak(a); return show(); }
	else if (APP[i] && (o = onSale(APP[i][1]))) { bubble(sold(F[i].a)); a.push(L('applive')); card(ROWS[i]); button(C('See ' + APP[i][0], o.url)); S.asked = ''; S.path = 'tools'; chips(IDEAS.tools); speak(a); return show(); }
	else if (SAY[i]) { a.push(L(SAY[i])); if (i === 'S46' || i === 'S48') card(appRows()); }
	else if (F[i]) { bubble(F[i].a); if (F[i].vid) a.push(i); }
	else return unsure();
	if (i === 'X05') card(ROWS.S26.slice(0, 3));
	button(CTA[i] || (AREA[i] === 'learn' ? (S.topic ? S.cta : BROWSE) : AREA[i] === 'team' ? CONSULT : null));
	a.push(follow(AREA[i] || S.path)); speak(a); show();
}
function sold(t) { return t.replace(/ ?Checkout will open soon[^.]*\./, ''); }
function unsure() { button(CONTACT); speak([ask('unsure')]); show(); }

/* courses by subject */
var DROP = {}; 'i a an the to in on of for and or my me is are be do does you your we it want need would like learn learning study course courses class classes about some any have has with how can what which teach skill skills subject find looking interested please show best good become more better improve get know something topic online'.split(' ').forEach(function (w) { DROP[w] = 1; });
var ALSO = { fb: 'facebook', ads: 'advertising ads ppc', advertising: 'ads ppc', hr: 'hr human', hiring: 'hr human freelancers', english: 'english spoken', manager: 'managers leadership', leader: 'leadership', kdp: 'kdp kindle', kindle: 'kindle kdp', freelancing: 'freelancers hustles', freelance: 'freelancers hustles', money: 'hustles affiliate income', blog: 'blogging', book: 'book writing', excel: 'office', youtube: 'video', selling: 'selling sales', sell: 'selling sales', speech: 'speaking', presentation: 'presentation powerpoint', ppt: 'powerpoint', motivation: 'discipline personal', artificial: 'ai', automation: 'automation n8n', funnels: 'funnel' };
var IDF = {}, CAT = [];
function catalogue(list) { IDF = {}; CAT = list.map(function (x) { var c = { t: x[0], u: x[1], w: x[0].toLowerCase().match(/[a-z0-9]+/g) || [] }, s = {}; c.w.forEach(function (w) { if (!s[w]) { s[w] = 1; IDF[w] = (IDF[w] || 0) + 1; } }); return c; }); }
catalogue(COURSES);
function near(x, y) { var n = Math.max(5, x.length - 2); return y === x || x.length > 4 && y.length > 4 && y.slice(0, n) === x.slice(0, n); }
function find(t) {
	var w = []; (String(t).toLowerCase().match(/[a-z0-9]+/g) || []).forEach(function (x) { if (!DROP[x]) w = w.concat((ALSO[x] || x).split(' ')); });
	return CAT.map(function (c) { var s = 0; w.forEach(function (x) { for (var i = 0; i < c.w.length; i++) if (near(x, c.w[i])) { s += Math.log(80 / IDF[c.w[i]]) + (i < 3 ? .6 : 0); break; } }); return { c: c, s: s }; }).filter(function (x) { return x.s > 1; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 3).map(function (x) { return x.c; });
}
function learn(t) {
	var r = find(t), g; S.path = 'learn'; S.done.topic = S.done.topic || 1;
	if (!r.length) { S.asked = 'topic'; button(C('See the full catalogue', 'course-catalog/')); g = L('nocourse'); chips(STEP.topic); speak([g]); return show(); }
	S.topic = t; S.asked = ''; g = L('courses');
	var rows = r.map(function (c) { return C(c.t, 'courses/' + c.u + '/'); }), fg = /leader|manag|team/i.test(t) && offer(onSale(/field-guide/)); if (fg) rows.push(fg);
	card(rows); button(C(r[0].t.length > 34 ? 'See the first course' : 'See ' + r[0].t, 'courses/' + r[0].u + '/')); chips(IDEAS.learn); speak([g]); show();
}
function ieltsPart(p) {
	S.path = 'ielts'; S.done.ielts = S.done.ielts || 1; S.asked = ''; var b = offer(onSale(/ielts-book/)), l = [C('Free practice demo', DEMO_IELTS.u, 'Free')], a = [];
	if (b) { a.push(L('ieltsself')); l.push(b); } else a.push(L('ieltsapp'));
	l.push(C('IELTS Studio plans', PLANS.u));
	CAT.forEach(function (c) { if (/^IELTS Reading|^Master IELTS Speaking/.test(c.t) && c.t.indexOf(p) > 0) l.push(C(c.t, 'courses/' + c.u + '/')); });
	card(l); button(DEMO_IELTS); chips(IDEAS.ielts); speak(a); show();
}
/* the path from the free book to a course to a whole team */
function free() { S.path = 'free'; S.asked = ''; var f = C('Get the free audio book', link('free', 'https://learnerscare.myclickfunnels.com/career30-free')); button(f); var a = L('free'); card([C('Free audio book, three full days', f.u, 'Free'), C('Practice library', link('practice', 'https://learnerscare.myclickfunnels.com/career30-practice'), 'Free')]); chips(IDEAS.free); speak([a]); show(); }
function path() {
	S.path = 'free'; S.asked = ''; var a = L('next'), bk = shop('book'), p = C('Pick your course', link('path', 'https://learnerscare.myclickfunnels.com/career30-path'));
	card([C('1. Free audio book', link('free'), 'Free'), bk ? C('2. The full 30-day book', bk.url, bk.price) : ['2. The full 30-day book', 'Opens soon'], C('3. A course on one skill', p.u), C('4. Training for your team', link('team', 'https://learnerscare.myclickfunnels.com/team-training'))]);
	button(p); chips([['How do I sign up?', 'freehow'], ['Find me a course', 'learn'], ['Train my team', 'trainteam']]); speak([a]); show();
}
function master() { S.path = 'sell'; S.asked = ''; var m = shop('masterclass'), page = link('masterclass_page', U + 'courses/udemy-masterclass-course-creation/'), a = L('master'); card([C('Udemy Masterclass, lesson 1 free', page), m ? C('Get the course', m.url, m.price) : null]); button(C('Open the first lesson', page)); chips([['Have your team make it', 'team'], ['Book a time', 'bookwho'], ['Something else', 'need']]); speak([a]); show(); }

function pick(x) { /* a chosen button, or free words read as one */
	chat(); begin(); chips(); var a = S.asked;
	if (x === 'topic') { speak([ask('topic')]); return show(); }
	if (a === 'topic' && !/^[SX]\d\d$/.test(x) && !LINES[x] && x !== 'learn') return learn(x);
	if (a === 'ieltspart' && /ing$/.test(x)) return ieltsPart(x);
	if (a === 'trainteam' && !LINES[x]) { S.team.size = x; speak([ask('teamsite')]); return show(); }
	if (a === 'teamsite' && !LINES[x]) { S.team.where = x; return message('team'); }
	if (a === 'ielts' && x === 'self') { speak([ask('ieltspart')]); return show(); }
	if (x === 'plans') { S.asked = ''; S.path = 'ielts'; button(PLANS); var pl = L('ieltsapp'); card([C('Free practice demo', DEMO_IELTS.u, 'Free'), C('IELTS Studio plans', PLANS.u)]); chips(IDEAS.ielts); speak([pl]); return show(); }
	if (x === 'teach') { S.asked = ''; S.path = 'ielts'; button(PLANS); var t = L('ieltsteach'); chips([['Leave a message', 'message'], ['Book a time', 'bookwho'], ['What does the app do?', 'S44']]); speak([t]); return show(); }
	if (x === 'learn') { S.path = 'learn'; button(BROWSE); speak([ask('topic')]); return show(); }
	if (x === 'enrol') { S.asked = ''; S.path = 'learn'; button(S.topic ? S.cta : BROWSE); var en = L('enrol'); chips(IDEAS.learn.slice(1)); speak([en]); return show(); }
	if (x === 'ielts') { S.path = 'ielts'; button(DEMO_IELTS); speak([ask('ielts')]); return show(); }
	if (x === 'free') return free();
	if (x === 'freehow') { S.asked = ''; button(C('Get the free audio book', link('free'))); var fh = L('freehow'); chips([['What comes after it?', 'next'], ['Find me a course', 'learn'], ['Something else', 'need']]); speak([fh]); return show(); }
	if (x === 'next') return path();
	if (x === 'master') return master();
	if (x === 'trainteam') { S.path = 'train'; button(C('See team training', link('team', 'https://learnerscare.myclickfunnels.com/team-training'))); speak([ask('trainteam')]); return show(); }
	if (x === 'make') { S.path = 'team'; button(CONSULT); speak([ask('make')]); return show(); }
	if (x === 'stage') { S.path = 'sell'; button(PROMOTE); speak([ask('stage')]); return show(); }
	if (x === 'self') { S.path = 'tools'; button(APPS); speak([ask('self')]); return show(); }
	if (x === 'team') { S.path = 'team'; button(CONSULT); speak([ask('team')]); return show(); }
	if (x === 'done') { S.path = 'sell'; var d = L('promote'); card(ROWS.S27); button(PROMOTE); S.asked = ''; chips([['Improve my listing', 'go'], ['Promote it', 'go']].concat(IDEAS.sell.slice(0, 2))); speak([d]); return show(); }
	if (x === 'go') { S.said.start = 1; S.asked = ''; var g = L('start'); button(CONSULT); chips([['Book a time', 'bookwho'], ['Leave a message', 'message'], ['Is the consultation free?', 'S30']]); speak([g]); return show(); }
	if (a === 'team' && ROWS[x]) { S.path = 'team'; S.asked = ''; var p = L('prices'); card(ROWS[x]); button(CONSULT); chips(ROWS[x].slice(0, 4).map(function (r) { return [r[0], 'go']; })); speak([p]); return show(); }
	if (a === 'self' && APP[x]) { if (onSale(APP[x][1])) return answer(x); S.path = 'tools'; S.asked = ''; bubble(F[x].a); var w = L('appwait'); card(ROWS[x]); button(CTA[x]); chips(IDEAS.tools); speak([w]); return show(); }
	if (x === 'need') { S.path = ''; speak([ask('need')]); return show(); }
	if (x === 'bookwho') { speak([ask('bookwho')]); return show(); }
	if (x === 'booktime') return booking();
	if (x === 'message') return message(a === 'unsure' ? 'question' : S.path);
	if (LINES[x]) return simple(x);
	answer(x);
}
function simple(x) {
	if (x === 'mybooking') { if (S.booked) { begin(); booked(S.booked, true); return show(); } return simple('order'); }
	var a = [L(x)];
	if (x === 'person') { card([['Phone', '+1 512-678-0333'], ['Email', 'support@learnerscare.com']]); button(CONTACT); S.asked = ''; chips([['Leave a message', 'message'], ['Book a time', 'bookwho']]); speak(a); return show(); }
	if (x === 'order') { card([['Email', 'support@learnerscare.com']]); button(CONTACT); }
	if (x === 'discount') button(COUPONS);
	if (x === 'bye' || x === 'private') { S.asked = ''; chips(x === 'bye' ? [] : IDEAS.any); }
	else if (S.asked && STEP[S.asked]) chips(STEP[S.asked]);
	else if ((x === 'hi' || x === 'outside') && !S.path) { S.asked = 'need'; chips(STEP.need); }
	else chips(IDEAS[S.path] || IDEAS.any);
	speak(a); show();
}

/* ---------- booking: ten minutes with the AI, on the booking service that is already live ---------- */
var zone = ''; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
function when(s, o) { return new Intl.DateTimeFormat('en-US', o).format(new Date(s * 9e5)); }
var clock = function (s) { return when(s, { hour: 'numeric', minute: '2-digit' }); }, day = function (s) { return when(s, { weekday: 'short', month: 'short', day: 'numeric' }); };
function booking(taken) {
	S.asked = ''; var d = dots(), n = ++turnNo;
	call('slots').then(function (r) {
		d.remove(); if (n !== turnNo) return;
		if (!r.ok || !r.slots || !r.slots.length) return bookdown();
		var a = L(taken ? 'booktaken' : 'booktime'), box = el('div', 'bk'), days = [], pickDay, dy = el('div', 'dy'), tm = el('div', 'tm');
		r.slots.forEach(function (s) { var k = day(s); if (days.indexOf(k) < 0) days.push(k); }); pickDay = days[0];
		dy.setAttribute('role', 'group'); dy.setAttribute('aria-label', 'Day'); tm.setAttribute('role', 'group'); tm.setAttribute('aria-label', 'Time');
		(function draw() {
			dy.replaceChildren.apply(dy, days.map(function (k) { var b = btn(k, '', function () { pickDay = k; draw(); }); b.setAttribute('aria-pressed', k === pickDay); return b; }));
			var today = r.slots.filter(function (s) { return day(s) === pickDay; });
			tm.replaceChildren.apply(tm, today.map(function (s) { return btn(clock(s), '', function () { hush(); bubble(day(s) + ', ' + clock(s), true); details(s); }); }));
			/* open at the working day, not at midnight */
			var i = today.map(function (s) { return +when(s, { hour: 'numeric', hourCycle: 'h23' }); }).findIndex(function (h) { return h >= 9; }); tm.scrollTop = i > 0 && tm.children[i] ? tm.children[i].offsetTop - tm.offsetTop : 0;
		})();
		box.append(el('small', '', '10 minutes with the AI assistant, free. Times are for ' + (zone ? zone.replace(/_/g, ' ') : 'your device') + '.'), dy, tm);
		put(box); button({ l: 'Open the booking page', u: MEET, n: '' }); pn.classList.add('frm'); chips([['I\u2019d rather have a person', 'message'], ['Something else', 'need']]); speak([a]); show();
	});
}
function bookdown() { button({ l: 'Open the booking page', u: MEET, n: '' }); var a = L('bookdown'); chips([['Leave a message', 'message'], ['Something else', 'need']]); speak([a]); show(); }
function details(slot) {
	begin(); chips(); off(); var a = L('bookform'), key = id();
	fields({ title: day(slot) + ', ' + clock(slot), send: 'Book this time', small: 'We use these only for this session and delete them after 30 days. We won\u2019t send offers.' }, function (f, fail) {
		return call('book', { idem: key, slot: slot, name: f.name, email: f.email, tz: zone, website: f.website }).then(function (r) {
			if (r.ok) { begin(); S.booked = { slot: r.slot || slot, link: r.link, mail: r.mail, demo: r.demo, moved: r.routed }; booked(S.booked); return; }
			if (r.status === 409 && !r.error) { begin(); return booking(true); }
			if (r.status === 0 || r.status >= 500 || r.status === 429 && !r.error) { begin(); return bookdown(); }
			fail(r.error || 'Please check your name and email.');
		});
	});
	speak([a]); show();
}
function booked(b, again) {
	var z = function (t) { return new Date(t).toISOString().replace(/[-:]|\.\d+/g, ''); }, t = b.slot * 9e5, box = el('div', 'bk ok'), ln = el('div', 'ln'), a = [];
	if (!again) { if (b.mail) a.push(L('booked')); else bubble('You\u2019re booked. The time and the link are on your screen. Please save the link.'); }
	box.append(el('b', '', when(b.slot, { weekday: 'long', month: 'long', day: 'numeric' }) + ', ' + clock(b.slot)), el('small', '', '10 minutes with the AI assistant' + (zone ? ', ' + zone.replace(/_/g, ' ') : '') + (b.moved ? '. Your first choice had just gone, so this is the next free time.' : '') + (b.demo ? '. Practice only: nothing was booked.' : '')));
	[['Open my room', b.link], ['Add to Google Calendar', 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('LearnersCare AI session') + '&dates=' + z(t) + '/' + z(t + 6e5) + '&details=' + encodeURIComponent('Your room: ' + b.link)]].forEach(function (x) { var l = el('a', '', x[0]); l.href = x[1]; l.target = '_blank'; l.rel = 'noopener'; ln.append(l); });
	box.append(ln, el('small', '', 'You can change or cancel the time in the same room.')); put(box);
	button({ l: 'Open my room', u: b.link, n: '' }); S.asked = ''; chips([['Get the free audio book', 'free'], ['Find me a course', 'learn'], ['That\u2019s all, thanks', 'bye']]); speak(a); show();
}

/* ---------- messages to the team ---------- */
var ABOUT = { team: 'Services', train: 'Team training', sell: 'Selling a course', learn: 'Courses', ielts: 'IELTS', tools: 'Apps', free: 'Free book', question: 'A question' };
function message(kind) {
	var team = kind === 'team' && S.path === 'train', a = L(team ? 'teamask' : 'message'), about = team ? 'Team training' : ABOUT[kind] || 'General', key = id(); S.asked = ''; off();
	fields({ title: '', send: team ? 'Ask for my price' : 'Send my message', text: team ? 'What should your team learn?' : 'Your message', value: kind === 'question' ? S.last : '', small: 'We use this only to answer you.' }, function (f, fail) {
		return call('message', { idem: key, name: f.name, email: f.email, text: f.text, about: about, team: team ? S.team.size : '', where: team ? S.team.where : '', page: location.pathname, website: f.website }).then(function (r) {
			if (r.ok) { begin(); var s = L('sent'); if (r.demo) bubble('Practice only: nothing was sent.', false, true); chips(IDEAS[S.path === 'train' ? 'train' : 'any'].filter(function (x) { return x[1] !== 'message'; })); speak([s]); return show(); }
			if (r.status === 400 || r.status === 429) return fail(r.error || 'Please check your name, email and message.');
			begin(); var n = L('notsent'); card([['Email', 'support@learnerscare.com']]); button(CONTACT); chips(IDEAS.any); speak([n]); show();
		});
	});
	speak([a]); show();
}
function fields(o, done) {
	var f = el('form', 'lcgf'), er = el('p', 'er'), go = el('button', 'go', o.send), sm = el('small', '', o.small + ' '), pp = el('a', '', 'Privacy policy'); f.noValidate = true; f.autocomplete = 'on'; er.setAttribute('role', 'alert'); go.type = 'submit'; pp.href = U + 'privacy-policy/'; pp.target = '_blank'; pp.rel = 'noopener'; sm.append(pp);
	var add = function (label, name, type, auto, max) { var l = el('label', '', label), i = document.createElement(type === 'area' ? 'textarea' : 'input'); if (type !== 'area') i.type = type; i.name = name; i.maxLength = max; if (auto) i.autocomplete = auto; l.append(i); f.append(l); return i; };
	if (o.title) f.append(el('b', '', o.title));
	add('Your name', 'name', 'text', 'name', 80); add('Your email', 'email', 'email', 'email', 200); if (o.text) add(o.text, 'text', 'area', '', 2000).value = o.value || '';
	var hp = el('div', 'hp'), hi = document.createElement('input'); hi.name = 'website'; hi.tabIndex = -1; hi.autocomplete = 'off'; hp.setAttribute('aria-hidden', 'true'); hp.append(hi); f.append(hp, er, go, sm);
	var fail = function (t, name) {
		var i = name && f.elements[name]; f.insertBefore(er, i ? i.parentNode.nextSibling : go); er.textContent = t; go.disabled = false; go.textContent = o.send;
		if (i) i.focus({ preventScroll: true });
		var by = er.getBoundingClientRect().bottom - log.getBoundingClientRect().bottom; if (by > -8) log.scrollTop += by + 8;
	};
	f.onsubmit = function (e) {
		e.preventDefault(); if (go.disabled) return; var d = {}; ['name', 'email', 'text', 'website'].forEach(function (k) { d[k] = f.elements[k] ? f.elements[k].value.trim() : ''; });
		if (!d.name) return fail('Please type your name.', 'name'); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return fail('Please type your email, like name@example.com.', 'email'); if (o.text && d.text.length < 3) return fail('Please write a few words.', 'text');
		if (/\b[2-6](?:[ -]?\d){13,18}\b/.test(d.text)) return fail('Please take the card number out of your message.', 'text');
		er.textContent = ''; go.disabled = true; go.textContent = 'One moment\u2026'; done(d, fail);
	};
	put(f); pn.classList.add('frm'); chips([['Something else', 'need']]); return f;
}

/* ---------- typed or spoken words ---------- */
var isQ = function (t) { return /\?|^\W*(what|how|who|where|when|which|why|can|could|do|does|did|is|are|will|would|should|tell me|explain)\b/i.test(t); };
function local(t) {
	var s = S.asked, r = READ[s], w = t.toLowerCase(), i;
	if (s === 'topic' && !isQ(t) && find(t).length) return { learn: t };
	if ((s === 'trainteam' || s === 'teamsite') && !isQ(t)) { var n = +(w.match(/\d+/) || [0])[0]; return { pick: s === 'teamsite' ? t.slice(0, 60) : n ? STEP.trainteam[n <= 10 ? 0 : n <= 25 ? 1 : n <= 100 ? 2 : 3][0] : t.slice(0, 60) }; }
	if (r && !isQ(t)) for (i = 0; i < r.length; i++) if (r[i][1].test(w)) { if (r[i][0] === 'learn' && find(t).length) return { learn: t }; return { pick: r[i][0] }; }
	if (/\b(learn|study|courses? (on|about|in|for)|improve my|teach me|(do you|have you) (teach|have|got) (an? |any )?(\w+ ){0,3}(course|class)(es|s)?)\b/i.test(t) && !/\bielts\b/i.test(t) && find(t).length) return { learn: t };
	if (!isQ(t) && /\b(i|i'?m|we|my|want|need|looking|help)\b/.test(w)) for (r = READ.need, i = 0; i < 6; i++) if (r[i][1].test(w)) return { pick: r[i][0] };
	return null;
}
function clar(t, d) {
	if (d.id) return answer(d.id);
	if (d.clarify && d.clarify.options && d.clarify.options.length && d.fb !== 5) { bubble(d.clarify.text || 'Which of these do you mean?'); chips(d.clarify.options.map(function (o) { return [o.label, o.id]; })); hush(); S.asked = ''; return show(); }
	if (d.fb === 2) { var g = L('again'); chips(STEP[S.asked] || IDEAS[S.path] || IDEAS.any); speak([g]); return show(); }
	if (d.fb === 1) return simple('outside'); if (d.fb === 5) return simple('hi'); if (d.fb === 4) return simple('person');
	unsure();
}
function turn(t) {
	t = String(t || '').trim().slice(0, 300); if (!t) return; chat(); hush(); turnNo++;
	var w = WANT.filter(function (x) { return x[1].test(t); })[0];
	if (w && w[0] === 'private') { bubble('(message removed)', true); begin(); return simple('private'); }
	bubble(t, true); begin(); chips(); S.last = t;
	if (w) return LINES[w[0]] && /^(bookwho|message|trainteam|free|master)$/.test(w[0]) ? pick(w[0]) : simple(w[0]);
	if (/\b(one ?click ?funnel|launch studio)\b|\bfunnel\w*( \w+)? (software|app|builder|tool)\b/i.test(t)) return answer('funnel');
	var l = local(t); if (l) return l.learn ? learn(l.learn) : pick(l.pick);
	var d = site.decide(t);
	if (S.asked === 'topic' && !isQ(t) && !d.id && !d.clarify && t.split(/\s+/).length <= 4) return learn(t);
	clar(t, d);
}

/* the form, the question list and the microphone now go through the conversation */
root.addEventListener('submit', function (e) { if (e.target !== form) return; e.preventDefault(); e.stopPropagation(); var t = inp.value; inp.value = ''; turn(t); }, true);
root.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.hub .q'); if (!b) return; var i = b.getAttribute('data-id'); if (!F[i]) return; e.preventDefault(); e.stopPropagation(); turnNo++; hush(); chat(); bubble(F[i].q, true); begin(); chips(); answer(i); }, true);
var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, on = false, idle = null, ASKME = 'Type your answer or question\u2026';
function off() { on = false; clearTimeout(idle); mic.classList.remove('on', 'wt'); inp.placeholder = ASKME; if (rec) { var r = rec; rec = null; r.onend = null; try { r.abort(); } catch (e) {} } }
function hear() {
	if (!on || rec || busy) return; var r = new SR(); rec = r; r.lang = 'en-US'; r.interimResults = false; r.continuous = false;
	r.onresult = function (e) { var t = e.results[0] && e.results[0][0].transcript; if (!t || busy || Date.now() - endAt < 300) return; wake(); turn(t); };
	r.onerror = function (e) { if (/not-allowed|service/.test(e.error)) { off(); inp.placeholder = 'The microphone is blocked. Please type here.'; } };
	r.onend = function () { rec = null; if (on && !busy) setTimeout(hear, 300); };
	try { r.start(); mic.classList.add('on'); inp.placeholder = 'Listening\u2026 just talk'; } catch (e) { off(); }
}
function wake() { clearTimeout(idle); idle = setTimeout(function w() { if (busy) idle = setTimeout(w, 8000); else off(); }, 25000); }
if (SR) root.addEventListener('click', function (e) { if (!(e.target.closest && e.target.closest('.mc'))) return; e.preventDefault(); e.stopPropagation(); if (on) return off(); hush(); endAt = 0; on = true; wake(); hear(); }, true);

/* opening and closing */
var was = false, first = true;
new MutationObserver(function () { var o = root.classList.contains('open'); if (o && !was) opened(); if (!o && was) { hush(); off(); } was = o; }).observe(root, { attributes: true, attributeFilter: ['class'] });
function fresh() { call('now').then(function (r) { if (!r.ok) return; if (Array.isArray(r.offers)) NOW.offers = r.offers; if (r.route && r.route.sellers) NOW.route = r.route; if (Array.isArray(r.courses) && r.courses.length > 20) catalogue(r.courses); }); }
function opened() {
	setTimeout(function () { inp.placeholder = ASKME; }, 60); if (!first) return; first = false; fresh();
	if (S.log.length) { hush(); S.log.slice().forEach(function (x) { bubble(x.t, x.me, true); }); if (S.cta) button(S.cta); chips(STEP[S.asked] || IDEAS[S.path] || IDEAS.any); mark = null; return show(); }
	/* the welcome film that the site already has plays first, then his question */
	S.path = ''; S.asked = 'need'; S.done.need = 1; L('hello'); chips(STEP.need); mark = log.firstElementChild; show(); setTimeout(function () { try { v.pause(); } catch (e) {} speak(['hello']); }, 30);
}
setInterval(function () { if (!on && root.classList.contains('open') && /^Try:/.test(inp.placeholder)) inp.placeholder = ASKME; }, 700);
if (S.log.length) { /* no welcome film on a later page, so show the presenter's still picture instead of an empty frame */
	lcSite._state.last = 'S00';
	var os = document.querySelector('script[data-wposter],script[data-purl]'), still = os && (os.dataset.wposter || (os.dataset.purl || '').replace('{n}', 1));
	if (still && !v.poster) v.poster = still;
}
lcSite.ask = turn; lcSite.guide = { state: S, find: find, turn: turn, pick: pick, now: NOW };
if (root.classList.contains('open')) { was = true; opened(); }
}
})();
