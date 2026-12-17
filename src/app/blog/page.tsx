import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title:"Excel, Power BI & Data Analytics Blog",
  description:"Practical 2026 guides on Excel automation, Power BI dashboards, analytics careers and data skills — from real consulting and training work at TechnoExcel.",
  alternates:{canonical:"https://technoexcel.in/blog"},
};

// ── INSIGHTS: Rich HTML data reports ─────────────────────────────────────────
const INSIGHTS = [
  {
  slug: "future-career-skills-assessment.html",
  title: "Will Your Job Survive the AI Decade?",
  cat: "AI & Future of Work",
  date: "June 2026",
  read: "5 min",
  featured: true,
  excerpt: "An interactive self-assessment tool that scores your 2030 career readiness across five dimensions — AI Exposure, AI Fluency, Judgment, Domain Know-How, and Adaptability. Built for 18 roles across Data, Tech, Finance, HR, Operations, and Sales, the tool generates a personalised readiness score and verdict, helping professionals understand where they stand before the automation wave peaks.",
  tags: ["Future of Work", "AI Automation", "Career Readiness", "2030 Skills", "AI Fluency", "Job Displacement", "Upskilling", "AI Readiness Assessment", "Workforce Intelligence", "TechnoExcel"]
  },
  {
  slug: "Copilot_AI_Readiness.html",
  title: "Microsoft Copilot Access Changed: How SMEs Can Keep Using AI Without Licensing Everyone",
  cat: "Enterprise AI Strategy & Microsoft 365 Copilot",
  date: "May 2026",
  read: "10 min",
  featured: false,
  excerpt: "A boardroom-ready AI readiness dashboard explaining what changed after Microsoft’s Copilot access shift and why SMEs do not need blanket $30/user/month licensing. The story reframes Copilot from a software license decision into an enterprise AI architecture decision, using a practical 4-layer model covering protected Copilot chat, shared Copilot Studio agents, selective premium licensing, and secure Azure OpenAI workflows.",
  tags: ["Microsoft Copilot", "Enterprise AI", "AI Readiness", "Microsoft 365", "Copilot Studio", "Azure OpenAI", "SME AI Strategy", "AI Governance", "Cost Optimization", "TechnoExcel"]
  },
  {
  slug: "HR-Intelligence-Dashboard.html",
  title: "Why Your HR Data Is Lying To Your CEO: The Case for Workforce Intelligence",
  cat: "HR Intelligence & Workforce Analytics",
  date: "May 2026",
  read: "10 min",
  featured: false,
  excerpt: "A boardroom-ready HR intelligence dashboard showing why traditional HR metrics can mislead leadership. From headline attrition hiding critical talent loss to engagement scores masking capability gaps, this composite case reframes HR reporting into decision intelligence with public citations, illustrative benchmarks, and a clear 4R action system for retain, ready, reskill, and redeploy decisions.",
  tags: ["HR Intelligence", "Workforce Analytics", "CHRO Dashboard", "People Analytics", "Attrition Analysis", "Capability Readiness", "Cost Per Hire", "Talent Strategy", "Board Reporting", "TechnoExcel"]
  },
  {
  slug: "unarmed-nations-always-perish-defence-spending-geopolitics-2026.html",
  title: "Unarmed Nations Always Perish: The Geopolitical Case for Defence Investment",
  cat: "Geopolitical & Defence Intelligence",
  date: "Apr 2026",
  read: "12 min",
  featured: false,
  excerpt: "A data-backed geopolitical report on why defence spending is sovereign insurance — not a budget line. From Iran's sanction-proof deterrence to Venezuela's catastrophic collapse, with a complete DSI scorecard for the world's top 20 economies and the economic multiplier every taxpayer deserves to know.",
  tags: ["Defence", "Geopolitics", "National Security", "Iran Strategy", "Venezuela Collapse", "Defence Economics", "DSI Index", "Taxpayer ROI", "Military Spending", "Sovereign Risk"]
},
  {
  slug: "taco-policy-reversal-market-pattern-2025-2026.html",
  title: "The TACO Pattern: How Policy Reversals Drove Market Volatility (2025–2026)",
  cat: "Geopolitical Market Intelligence",
  date: "Apr 2026",
  read: "10 min",
  featured: false,
  excerpt: "A data-backed analysis of policy shocks and reversal cycles shaping global markets in 2025–2026. Explore the TACO pattern, volatility compression, and how traders capitalized on predictable policy pivots.",
  tags: ["Markets", "Geopolitics", "Volatility", "Trading Strategy", "Behavioral Finance", "Tariffs", "S&P 500", "Macro Analysis"]
},
  {
  slug:     "minus-hr-workforce-transformation-2026.html",
  title:    "MINUS HR: When Finance Replaced Human Resources",
  cat:      "Workforce Intelligence",
  date:     "Apr 2026",
  read:     "12 min",
  featured: false,
  excerpt:  "A research-backed report on the shift from Human-Centric HR to AI & Finance-Driven Workforce Decisions. Oracle layoffs, algorithmic exits, and what both employees and employers must do now.",
  tags:     ["HR", "AI", "Layoffs", "Workforce", "Oracle", "Future of Work"],
},
  {
    slug:    "india-ev-battery-war.html",
    title:   "The Battery War: Can India Break China's EV Dominance?",
    cat:     "Energy & Strategy",
    date:    "Mar 2026",
    read:    "12 min",
    featured: false,
    excerpt: "A data-driven deep dive into India's EV battery strategy — BYD's cost dominance, critical mineral supply chains, Na-ion technology bets, and the 5 policy levers that could reshape India's energy security by 2035.",
    tags:    ["EV","Energy Security","Battery","India","Strategy"],
  },
  
];

export const BLOG_POSTS=[
  {"slug":"power-bi-roadmap-for-beginners","title":"Power BI Roadmap for Beginners 2027: A 12-Week Step-by-Step Plan","cat":"Power BI","date":"Dec 2026","read":"8 min","excerpt":"The best Power BI roadmap for beginners goes from Excel and SQL basics to Power BI Desktop, Power Query, DAX, dashboards and the PL-300 exam. Follow it for 12 weeks at 8 to 10 hours a week.","tags":["Power BI","Power Query","DAX","PL-300"]},
  {"slug": "qr-code-attendance-system-using-python", "title": "QR Code Attendance System Using Python: A Complete Guide", "cat": "Analytics", "date": "Dec 2026", "read": "12 min", "excerpt": "Managing student attendance manually can take time, especially when a teacher has to record attendance for a large class. A QR code-based attendance system makes this process easier by allowing students to register their attendance through a quick scan.", "tags": ["Python", "OpenCV", "SQLite", "QR Codes"]},
  {"slug": "raspberry-pi-pi-hole-ad-blocker", "title": "Raspberry Pi Pi-hole Setup: Block Ads Across Your Network", "cat": "Networking", "date": "Dec 2026", "read": "9 min", "excerpt": "Imagine opening a website on your laptop, using an app on your smartphone, or watching content on your smart TV without constantly dealing with unwanted ad and tracking requests.", "tags": ["Raspberry Pi", "Pi-hole", "DNS", "Tailscale"]},
  {"slug": "object-detection-on-raspberry-pi-using-yolo", "title": "Object Detection on Raspberry Pi Using YOLO: A Complete Python Project Guide", "cat": "Artificial Intelligence", "date": "Nov 2026", "read": "7 min", "excerpt": "What if a small computer could recognise a person, detect a vehicle or identify everyday objects through a camera?", "tags": ["Raspberry Pi", "YOLO", "Python", "Computer Vision"]},
  {"slug": "microsoft-fabric-vs-power-bi", "title": "Microsoft Fabric vs Power BI: Key Differences, Features & Uses", "cat": "Power BI", "date": "Nov 2026", "read": "11 min", "excerpt": "Microsoft Fabric is an end-to-end analytics platform that brings data engineering, data integration, data science, warehousing and business intelligence into one environment. Power BI is the business intelligence tool within that environment, used to model, analyse and visualise data. If your main goal is building reports and dashboards, Power BI may be enough. If you also need a connected data platform for large-scale analytics, consider Microsoft Fabric.", "tags": ["Microsoft Fabric", "Power BI", "OneLake", "Direct Lake", "Data Analytics"]},
  {"slug": "power-bi-copilot-ai-data-analysis", "title": "Power BI Copilot: How AI Is Changing Data Analysis in 2026", "cat": "Power BI", "date": "Nov 2026", "read": "9 min", "excerpt": "Power BI Copilot uses generative AI to help users create report content, generate and explain DAX, ask questions about data, and summarise business insights. It can speed up data analysis, but accurate results still depend on a well-designed semantic model and human validation.", "tags": ["Power BI", "Copilot", "AI", "DAX", "Data Analysis"]},
  {"slug": "manufacturing-dashboard-power-bi", "title": "How to Create a Manufacturing Dashboard in Power BI", "cat": "Power BI", "date": "Nov 2026", "read": "12 min", "excerpt": "A manufacturing dashboard in Power BI helps manufacturers monitor production output, machine performance, downtime, quality, inventory, and operational costs in one place. You can build one by connecting factory data, cleaning it with Power Query, creating DAX measures, and designing interactive reports around the KPIs that matter to your plant.", "tags": ["Power BI", "Manufacturing", "OEE", "DAX", "Data Modeling"]},
  {"slug": "power-bi-kpi-dashboard", "title": "Power BI KPIs: Build an Interactive KPI Dashboard", "cat": "Power BI", "date": "Oct 2026", "read": "12 min", "excerpt": "A Power BI KPI dashboard helps businesses track important performance indicators against specific targets. To create one, prepare your data, build a data model, write DAX measures for actual performance and targets, choose suitable visuals, and add filters so users can explore results.", "tags": ["Power BI", "KPI Dashboard", "DAX", "Performance Metrics"]},
  {"slug": "finance-dashboard-power-bi", "title": "How to Create a Finance Dashboard in Power BI", "cat": "Power BI", "date": "Oct 2026", "read": "14 min", "excerpt": "To create a finance dashboard in Power BI, connect your financial data, clean it in Power Query, build a reliable data model, create DAX measures, and visualise revenue, expenses, profit, cash flow, and budget variance. Validate the calculations against your financial records before publishing the report.", "tags": ["Power BI", "Finance Dashboard", "DAX", "Budget Variance"]},
  {"slug": "hr-dashboard-power-bi", "title": "How to Create an HR Dashboard in Power BI (Step-by-Step)", "cat": "Power BI", "date": "Oct 2026", "read": "12 min", "excerpt": "An HR dashboard in Power BI helps HR teams track employee headcount, hiring, attrition, retention, department performance, and workforce trends in one interactive report. To create one, prepare your employee data, clean it in Power Query, build a data model, create DAX measures, choose relevant visuals, and add slicers for interactive analysis. The most useful HR dashboard focuses on business decisions, not just charts.", "tags": ["Power BI", "HR Dashboard", "DAX", "People Analytics"]},
  {"slug": "power-query-in-power-bi-beginners-guide", "title": "Power Query in Power BI: Beginner’s Guide", "cat": "Power BI", "date": "Oct 2026", "read": "12 min", "excerpt": "Power Query in Power BI helps you connect to data, clean it, combine tables, and prepare it for analysis. This beginner’s guide explains how to use Power Query Editor, follow a practical data-cleaning workflow, and understand key concepts such as Merge, Append, M language, and query folding.", "tags": ["Power Query", "Power BI", "Data Cleaning", "M Language"]},
  {"slug": "python-automation-for-business", "title": "Python Automation for Business: 10 Practical Use Cases", "cat": "Analytics", "date": "Oct 2026", "read": "9 min", "excerpt": "Python automation for business helps reduce repetitive work such as Excel reporting, file management, data cleaning, email processing and report generation. Businesses can use Python scripts and libraries to create repeatable workflows, improve consistency and free up time for higher-value tasks.", "tags": ["Python", "Automation", "Excel", "Business Reporting"]},
  {"slug": "python-vs-excel-data-analysis", "title": "Python vs Excel for Data Analysis: Which Should You Learn in 2026?", "cat": "Data Analytics", "date": "Oct 2026", "read": "14 min", "excerpt": "Python vs Excel for data analysis is not really a choice between a “better” and “worse” tool. Excel is usually better for quick analysis, business reporting and interactive spreadsheet work, while Python is stronger for automation, repeatable workflows, complex analysis and larger datasets. For most data analysts, learning both is the most practical approach.", "tags": ["Python", "Excel", "Data Analytics", "Automation", "Python in Excel"]},
  {"slug": "is-python-worth-learning-2026", "title": "Is Python Still Worth Learning in 2026? AI, Jobs & Career Scope", "cat": "Career", "date": "Oct 2026", "read": "9 min", "excerpt": "Yes, Python is still worth learning in 2026. AI has not made Python irrelevant; it has changed how Python is used, making skills such as data analysis, automation, AI integration, debugging and problem-solving more valuable than simply knowing syntax.", "tags": ["Python", "AI", "Career", "Data Analytics", "Automation"]},
  {"slug": "python-skills-for-data-analysts-2026", "title": "Python Skills for Data Analysts in 2026: Complete Guide", "cat": "Career", "date": "Oct 2026", "read": "8 min", "excerpt": "The most useful Python skills for data analysts in 2026 are Python fundamentals, Pandas, NumPy, data cleaning, data visualization, exploratory data analysis, automation and working with files or databases. Python works alongside Excel, SQL and Power BI rather than replacing them.", "tags": ["Python", "Pandas", "NumPy", "Data Analytics", "Automation"]},
  {slug:"power-bi-skills-oman-businesses",title:"Why Power BI Skills Matter for Modern Businesses in Oman",cat:"Power BI",date:"Sep 2026",read:"14 min",excerpt:"Power BI skills are becoming increasingly relevant for businesses in Oman as companies move toward digital reporting, automation and data-driven decision-making.",tags:["Oman","Power BI","Business Intelligence","Data Analytics","Digital Transformation"]},
  {slug:"advanced-excel-skills-oman",title:"Advanced Excel Skills in Oman: A Guide for Professionals",cat:"Excel",date:"Sep 2026",read:"14 min",excerpt:"Advanced Excel skills in Oman are increasingly useful for professionals working with reporting, finance, operations, HR, procurement, sales and data analysis. The most valuable skills go beyond basic formulas and include XLOOKUP, PivotTables, Power Query, dashboards, data analysis, automation and business reporting.",tags:["Oman","Advanced Excel","Power Query","PivotTables","Dashboards"]},
  {slug:"data-analytics-skills-oman",title:"Data Analytics Skills in Oman: Future Workforce Guide",cat:"Data Analytics",date:"Sep 2026",read:"15 min",excerpt:"Data analytics skills in Oman are becoming increasingly relevant as businesses adopt digital tools and data-driven decision-making. Professionals can build future-ready capabilities by learning Excel, Power BI, SQL, Python, data visualisation, AI and business problem-solving.",tags:["Oman","Data Analytics","Excel","Power BI","SQL","Python"]},
  {slug:"oman-vision-2040-digital-skills",title:"Oman Vision 2040: The Digital Skills Professionals Need for the Future",cat:"Digital Skills",date:"Sep 2026",read:"10 min",excerpt:"Oman Vision 2040 places strong emphasis on building national capabilities, digital transformation and a skilled workforce. For professionals, practical skills in data analytics, Excel, Power BI, SQL, automation and AI can help them prepare for a more digital economy.",tags:["Oman Vision 2040","Digital Skills","Data Analytics","AI"]},
  {slug:"power-bi-developer-roadmap-2026",title:"How to Become a Power BI Developer in 2026: A Step-by-Step Roadmap",cat:"Power BI",date:"Sep 2026",read:"18 min",excerpt:"To become a Power BI developer in 2026, learn data fundamentals, SQL, Power Query, data modeling, DAX, visualization and Power BI Service, then build real projects and learn Microsoft Fabric and security. PL-300 can validate your Power BI skills, but a strong portfolio is equally important.",tags:["Power BI","Career","DAX","Power Query","PL-300"]},
  {slug:"power-bi-interview-questions",title:"Power BI Interview Questions and Answers: 50 Questions for Every Level",cat:"Power BI",date:"Sep 2026",read:"24 min",excerpt:"Power BI interviews usually test more than basic dashboard creation. You should be prepared for questions on Power Query, data modeling, DAX, visualization, Power BI Service, security, performance and real-world scenarios.",tags:["Power BI","Interview Questions","DAX","Power Query","RLS"]},
  {slug:"microsoft-excel-certification",title:"What Is Microsoft Excel Certification and How Do You Get It?",cat:"Certification",date:"Aug 2026",read:"15 min",excerpt:"Microsoft Excel certification validates your ability to use Excel for professional tasks. The current Microsoft 365 Apps pathway includes Microsoft Office Specialist: Excel Associate (MO-210) and Excel Expert (MO-211), with different skill levels and exam objectives.",tags:["Microsoft Excel","MOS","MO-210","MO-211","Certification"]},
  {slug:"microsoft-office-certification",title:"What Is Microsoft Office Certification and How Do You Get It?",cat:"Certification",date:"Aug 2026",read:"14 min",excerpt:"Microsoft Office certification validates your ability to use Microsoft Office applications such as Excel, Word and PowerPoint. The Microsoft Office Specialist (MOS) program offers application-specific certifications, with Associate and Expert pathways depending on the Microsoft Office version and your skill level.",tags:["Microsoft Office","MOS","Excel","Certification"]},
  {slug:"skills-to-become-a-data-analyst",title:"Data Analyst Skills: 12 Skills You Need in 2026",cat:"Career",date:"Aug 2026",read:"13 min",excerpt:"The most important data analyst skills include Excel, SQL, data cleaning, statistics, Power BI, data visualization, Python, analytical thinking, communication, business understanding, AI literacy and problem-solving. You do not need to master everything at once; start with the core skills and build through projects.",tags:["Data Analyst","Excel","SQL","Power BI","Python"]},
  {slug:"microsoft-power-platform-fundamentals-pl-900",title:"PL-900 Study Guide 2026: What Changed on July 24 (+ How to Prepare)",cat:"Power Platform",date:"Aug 2026",read:"14 min",excerpt:"Microsoft updated the PL-900 blueprint on July 24, 2026 — Copilot Studio agents are now a major exam domain, and the environment-management weighting increased. If you're using an older PL-900 study guide or practice test, it may no longer match the real exam.",tags:["PL-900","Power Platform","Power Apps","Power Automate","Copilot Studio"]},
  {slug:"pl-300-power-bi-training",title:"PL-300 Power BI Training: Exam Guide, Skills, and Preparation",cat:"Power BI",date:"Aug 2026",read:"12 min",excerpt:"The PL-300 exam is Microsoft’s certification exam for Power BI Data Analysts. It tests four areas: preparing data, modeling data, visualizing and analyzing data, and managing and securing Power BI. The current exam requires a score of 700 or higher and has a 100-minute duration.",tags:["PL-300","Power BI","Certification","DAX"]},
  {slug:"skills-for-jobs-in-2030",title:"What Skills Will Be Most Important for Jobs in 2030?",cat:"Career",date:"Aug 2026",read:"10 min",excerpt:"The most important skills for jobs in 2030 will combine AI and data skills with human abilities such as analytical thinking, creativity, adaptability, communication and leadership. The safest career strategy is not to compete with AI, but to learn how to work effectively with it.",tags:["2030 Skills","AI","Career","Future of Work"]},
  {slug:"how-to-automate-weekly-reports-excel",title:"How to Automate Your Weekly Reports in Excel",cat:"Excel",date:"Mar 2026",read:"8 min",excerpt:"Stop spending 2+ hours every Friday rebuilding the same report. Power Query, pivot tables and a single macro can cut that to under 10 minutes — and keep it that way permanently without any manual effort.",tags:["Power Query","VBA","Pivot Tables"]},
  {slug:"power-bi-vs-excel-which-is-right",title:"Power BI vs Excel — Which Is Right for Your Team?",cat:"Power BI",date:"Mar 2026",read:"6 min",excerpt:"Most teams don't need to replace Excel — they need to know where it ends and where Power BI begins. A practical decision guide based on reporting frequency, audience size and refresh needs.",tags:["Power BI","Excel","Decision Guide"]},
  {slug:"top-5-excel-skills-every-analyst",title:"Top 5 Excel Skills Every Analyst Needs in 2026",cat:"Excel",date:"Feb 2026",read:"5 min",excerpt:"XLOOKUP, Power Query, dynamic arrays, pivot calculated fields and named ranges. These five skills separate analysts who spend 80% of their time on data prep from those who spend 20%.",tags:["XLOOKUP","Dynamic Arrays","Power Query"]},
  {slug:"what-is-data-analytics-plain-english",title:"What Is Data Analytics? A Plain-English Guide",cat:"Analytics",date:"Feb 2026",read:"5 min",excerpt:"No jargon. What data analytics actually means for a working professional in India in 2026, which tools are involved, what the jobs pay, and how to know if it is the right career move for you.",tags:["Career","Analytics","Beginners"]},
  {slug:"invoice-reconciliation-vba-case-study",title:"Invoice Reconciliation: From 6 Hours to 22 Minutes",cat:"Case Study",date:"Jan 2026",read:"7 min",excerpt:"Real case study from a FMCG finance team — the exact VBA automation built, how long it took, what it handles now, and what the ROI looked like after 3 months in production.",tags:["VBA","Automation","Finance"]},
  {slug:"microsoft-copilot-excel-practical-guide",title:"Microsoft Copilot in Excel: What It Can Actually Do in 2026",cat:"AI",date:"Jan 2026",read:"6 min",excerpt:"Where Copilot genuinely saves time, where it still fails, and how to use it without losing accuracy. Written for analysts and managers who want practical use — not hype.",tags:["Copilot","AI","Microsoft 365"]},
  {slug:"power-query-beginner-guide",title:"Power Query: Replace 80% of Your Copy-Paste Work",cat:"Excel",date:"Dec 2025",read:"9 min",excerpt:"Set it up once. Then never copy-paste between sheets again. A complete step-by-step guide for analysts who want reports that refresh automatically every week.",tags:["Power Query","Automation","Beginners"]},
  {slug:"power-bi-dashboard-design-principles",title:"5 Dashboard Design Principles That Make Reports Useful",cat:"Power BI",date:"Dec 2025",read:"7 min",excerpt:"The exact principles used in every TechnoExcel client dashboard. The difference between a report people open once and ignore versus one that drives decisions every Monday morning.",tags:["Dashboard Design","Power BI","UX"]},
  {slug:"data-analytics-career-india-2026",title:"Data Analytics as a Career in India — 2026 Guide",cat:"Career",date:"Mar 2026",read:"10 min",excerpt:"What roles are hiring, what skills companies actually need right now, realistic salary ranges by experience level, and which learning path makes sense depending on where you are starting from.",tags:["Career","India","Salary","2026"]},
  {slug: "enterprise-ai-copilot-architecture-skills-first",title: "Enterprise AI Architecture: A Skills-First Approach to Copilot & Copilot Studio",excerpt:"Most teams over-engineer enterprise AI by defaulting to agents for everything. A skills-first approach cuts total cost of ownership by 40–70% and delivers systems that are faster to build, easier to maintain, and simpler to govern.", cat: "AI & Automation", date: "Apr 2026", read: "8 min", tags: ["Copilot", "Power Platform"]},
];

const CAT_COLORS: Record<string,[string,string]>={
  "Excel":["rgba(238,35,84,.08)","#EE2354"],
  "Power BI":["rgba(37,99,235,.08)","#2563eb"],
  "Analytics":["rgba(5,150,105,.08)","#059669"],
  "AI":["rgba(217,119,6,.08)","#d97706"],
  "Case Study":["rgba(124,58,237,.08)","#7c3aed"],
  "Career":["rgba(20,184,166,.08)","#0d9488"],
  "Certification":["rgba(13,115,119,.08)","#0d7377"],
  "Energy & Strategy":["rgba(15,34,68,.08)","#0F2244"],
};

const INK="#13293C",RED="#EE2354",CREAM="#F4F2EE";
const SANS="var(--font-jakarta,'Plus Jakarta Sans',sans-serif)";
const MONO="var(--font-mono,'Space Mono',monospace)";

export default function BlogPage(){
  const [feat,...rest]=BLOG_POSTS;
  return(
    <>
      <PageHero crumbs={[{label:"TechnoExcel",href:"/"},{label:"Blog"}]} h1="Excel, Power BI" h1red="& Analytics guides." sub="Practical articles from real consulting and training work — written to help you learn faster and find the right next step." />

      {/* ── INSIGHTS / DATA REPORTS SECTION ── */}
      <section style={{background:"#081629",padding:"64px 52px"}}>
        <style suppressHydrationWarning dangerouslySetInnerHTML={{__html:`
          #te-insights .wrap{max-width:1280px;margin:0 auto}
          #te-insights .ig{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:20px;margin-top:28px}
          #te-insights .ic{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:28px;display:flex;flex-direction:column;text-decoration:none;transition:all .2s}
          #te-insights .ic:hover{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.16);transform:translateY(-3px)}
          #te-insights .ic.feat-card{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:center}
          @media(max-width:768px){#te-insights{padding:48px 20px!important} #te-insights .ic.feat-card{grid-template-columns:1fr!important;gap:20px}}
        `}} />
        <div id="te-insights">
          <div className="wrap">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",gap:20,flexWrap:"wrap",marginBottom:8}}>
              <div>
                <div style={{fontFamily:MONO,fontSize:10,letterSpacing:"2px",textTransform:"uppercase",color:"rgba(255,255,255,.35)",marginBottom:10}}>Data Insights · Reports</div>
                <h2 style={{fontFamily:SANS,fontWeight:800,fontSize:"clamp(22px,3.5vw,38px)",letterSpacing:"-0.04em",color:"#fff",lineHeight:1}}>
                  Original research.<br/><span style={{color:"#14a8ad"}}>Data-driven reports.</span>
                </h2>
              </div>
              <p style={{fontSize:14,color:"rgba(255,255,255,.50)",lineHeight:1.8,maxWidth:360}}>Deep-dive reports with live charts and data visualisations — built the same way we build client dashboards.</p>
            </div>
            <div className="ig">
              {INSIGHTS.map(ins=>{
                return(
                  <a key={ins.slug} href={`/insights/${ins.slug}`} className={`ic${ins.featured?" feat-card":""}`} target="_blank" rel="noopener noreferrer">
                    {ins.featured&&(
                      <div style={{background:"rgba(13,115,119,.15)",border:"1px solid rgba(13,115,119,.3)",borderRadius:12,padding:"28px",display:"flex",alignItems:"center",justifyContent:"center",minHeight:200}}>
                        <div style={{textAlign:"center"}}>
                          <div style={{fontSize:40,marginBottom:12}}>⚡</div>
                          <div style={{fontFamily:SANS,fontWeight:800,fontSize:20,color:"#fff",lineHeight:1.3,maxWidth:260}}>{ins.title}</div>
                        </div>
                      </div>
                    )}
                    <div style={{display:"flex",flexDirection:"column",height:"100%"}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
                        <span style={{fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:20,background:"rgba(20,168,173,.15)",color:"#14a8ad",display:"inline-block"}}>{ins.cat}</span>
                        {ins.featured&&<span style={{fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:20,background:"rgba(238,35,84,.2)",color:"#ff6b8a",display:"inline-block"}}>Featured</span>}
                      </div>
                      <div style={{fontFamily:SANS,fontWeight:700,fontSize:ins.featured?22:16,color:"#fff",letterSpacing:"-0.3px",marginBottom:12,lineHeight:1.35}}>{ins.title}</div>
                      <p style={{fontSize:13,color:"rgba(255,255,255,.55)",lineHeight:1.8,flex:1,marginBottom:16}}>{ins.excerpt}</p>
                      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:16}}>
                        {ins.tags.slice(0,4).map(t=><span key={t} style={{fontFamily:MONO,fontSize:10,padding:"2px 8px",borderRadius:4,background:"rgba(255,255,255,.07)",color:"rgba(255,255,255,.45)"}}>{t}</span>)}
                      </div>
                      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:11,color:"rgba(255,255,255,.35)",fontFamily:MONO,borderTop:"1px solid rgba(255,255,255,.08)",paddingTop:14}}>
                        <span>{ins.date} · {ins.read}</span>
                        <span style={{color:"#14a8ad",fontWeight:700}}>Open report →</span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── BLOG ARTICLES SECTION ── */}
      <section id="te-blog" style={{background:CREAM,padding:"64px 52px"}}>
        <style suppressHydrationWarning dangerouslySetInnerHTML={{__html:`
          #te-blog .bi{max-width:1280px;margin:0 auto}
          #te-blog .feat{display:grid;grid-template-columns:1fr 1fr;gap:28px;padding:28px;background:#fff;border-radius:18px;border:1px solid rgba(19,41,60,.08);margin-bottom:32px;text-decoration:none;transition:box-shadow .2s}
          #te-blog .feat:hover{box-shadow:0 10px 36px rgba(19,41,60,.10)}
          #te-blog .fthumb{background:#0d1f2d;border-radius:12px;display:flex;align-items:center;justify-content:center;min-height:220px;padding:32px}
          #te-blog .cg{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
          #te-blog .card{background:#fff;border-radius:14px;padding:24px;border:1px solid rgba(19,41,60,.08);display:flex;flex-direction:column;text-decoration:none;transition:box-shadow .2s,transform .2s}
          #te-blog .card:hover{box-shadow:0 8px 28px rgba(19,41,60,.09);transform:translateY(-3px)}
          @media(max-width:1024px){#te-blog .feat{grid-template-columns:1fr!important} #te-blog .fthumb{min-height:140px} #te-blog .cg{grid-template-columns:1fr 1fr!important}}
          @media(max-width:768px){#te-blog{padding:48px 20px!important} #te-blog .feat{padding:18px;gap:16px} #te-blog .fthumb{min-height:110px;padding:18px} #te-blog .cg{grid-template-columns:1fr!important;gap:12px} #te-blog .card{padding:18px}}
        `}} />
        <div className="bi">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",gap:20,flexWrap:"wrap",marginBottom:28}}>
            <div>
              <div style={{fontFamily:MONO,fontSize:11,letterSpacing:"2px",textTransform:"uppercase",color:"rgba(19,41,60,.50)",marginBottom:8}}>Knowledge hub · 2026</div>
              <h2 style={{fontFamily:SANS,fontWeight:800,fontSize:"clamp(22px,4vw,42px)",letterSpacing:"-0.04em",color:INK,lineHeight:1}}>Read, learn, choose your next step.</h2>
            </div>
            <p style={{fontSize:14,color:"rgba(19,41,60,.62)",lineHeight:1.8,maxWidth:380}}>Every article answers a real business or career question and guides you toward the right course or solution.</p>
          </div>
          <a href={`/blog/${feat.slug}`} className="feat">
            <div className="fthumb">
              <div style={{textAlign:"center"}}>
                <span style={{fontSize:11,fontWeight:700,padding:"3px 12px",borderRadius:20,background:"rgba(238,35,84,.18)",color:RED,display:"inline-block",marginBottom:14}}>{feat.cat} · Featured · 2026</span>
                <div style={{fontFamily:SANS,fontWeight:700,fontSize:"clamp(17px,2.5vw,24px)",color:"#fff",lineHeight:1.35,maxWidth:380}}>{feat.title}</div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",justifyContent:"center"}}>
              <div style={{fontFamily:SANS,fontWeight:800,fontSize:"clamp(18px,2.5vw,26px)",color:INK,letterSpacing:"-0.4px",marginBottom:14,lineHeight:1.2}}>{feat.title}</div>
              <p style={{fontSize:15,color:"rgba(19,41,60,.68)",lineHeight:1.85,marginBottom:18}}>{feat.excerpt}</p>
              <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:18}}>
                {feat.tags.map(t=><span key={t} style={{fontFamily:MONO,fontSize:10,padding:"3px 9px",borderRadius:4,background:"rgba(19,41,60,.06)",color:"rgba(19,41,60,.58)"}}>{t}</span>)}
              </div>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:11,color:"rgba(19,41,60,.50)",fontFamily:MONO,borderTop:"1px solid rgba(19,41,60,.07)",paddingTop:14}}>
                <span>{feat.date} · {feat.read}</span>
                <span style={{color:RED,fontWeight:700}}>Read article →</span>
              </div>
            </div>
          </a>
          <div className="cg">
            {rest.map(p=>{
              const [bg,tc]=CAT_COLORS[p.cat]||["rgba(19,41,60,.06)","rgba(19,41,60,.55)"];
              return(
                <a key={p.slug} href={`/blog/${p.slug}`} className="card">
                  <span style={{fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:20,background:bg,color:tc,display:"inline-block",marginBottom:14}}>{p.cat}</span>
                  <div style={{fontFamily:SANS,fontWeight:700,fontSize:16,color:INK,letterSpacing:"-0.2px",marginBottom:12,lineHeight:1.4}}>{p.title}</div>
                  <p style={{fontSize:13,color:"rgba(19,41,60,.65)",lineHeight:1.8,flex:1}}>{p.excerpt}</p>
                  <div style={{display:"flex",flexWrap:"wrap",gap:5,marginTop:14}}>
                    {p.tags.slice(0,2).map(t=><span key={t} style={{fontFamily:MONO,fontSize:10,padding:"2px 7px",borderRadius:4,background:"rgba(19,41,60,.05)",color:"rgba(19,41,60,.52)"}}>{t}</span>)}
                  </div>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:10,color:"rgba(19,41,60,.45)",fontFamily:MONO,borderTop:"1px solid rgba(19,41,60,.06)",paddingTop:12,marginTop:14}}>
                    <span>{p.date}</span><span>{p.read} →</span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
