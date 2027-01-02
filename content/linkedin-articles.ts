import { ArticleItem } from '../types';

// Recent articles first published on LinkedIn by Dr. Usman Zafar, republished here in full.
// Newest first. Each keeps a link to the LinkedIn original.

const SMART_CITY_FAIL: ArticleItem = {
  id: 'li-2026-11-smart-city-fail',
  slug: '5-reasons-smart-city-projects-fail-governance-gap',
  title: '5 Reasons Smart City Projects Fail — And the Governance Gap Nobody Talks About',
  category: 'Smart Cities',
  date: 'November 11, 2026',
  readTime: '6 min read',
  image: '/blogs/smart-city-projects-fail.webp',
  excerpt: 'Most smart city projects do not fail because of the technology. They fail because of governance, or the absence of it. Here are the five failure patterns I see most often.',
  author: 'Dr. Usman Zafar',
  tags: ['Smart Cities', 'Governance', 'Digital Transformation'],
  link: 'https://www.linkedin.com/pulse/5-reasons-smart-city-projects-fail-governance-gap-nobody-zafar-vhxif/',
  content: `<p class="lead">A city spends years planning. It issues a tender. It selects a vendor. It signs the contract.</p>
<p>Three years later, the platform is underperforming. The data is locked inside a proprietary system. The city cannot switch vendors without rebuilding from scratch. The citizens are no better served than before.</p>
<p>This is not a story about one city. It is a pattern I have seen repeated across markets on every continent. The technology changes. The vendor names change. The failure pattern stays almost identical.</p>
<p>After 20 years of advising governments on digital transformation, I have come to one conclusion: most smart city projects do not fail because of the technology. They fail because of governance, or the absence of it.</p>
<p><strong>Here are the five failure patterns I see most often.</strong></p>

<h2>1. The vendor lock-in trap</h2>
<p>A city procures a smart city platform. The contract is signed. The system is built. Then, two years in, the city discovers that every component: the data schema, the APIs, the dashboards, is proprietary to the vendor.</p>
<p>Switching costs are not just financial. They are operational. The institutional knowledge of how the system works now lives inside the vendor's team, not the city's. The city is not a client anymore. It is a dependency.</p>
<p>This happens because procurement teams evaluate features, not architecture. The question that should be asked before any contract is signed is not "what does this platform do?" It is "what happens if we need to leave?"</p>
<p>Open standards, data portability clauses, and exit provisions are not negotiating points. They are baseline requirements. If a vendor resists them, that resistance is data.</p>

<h2>2. The outcomes gap</h2>
<p>Smart city contracts are often written around inputs: sensors deployed, dashboards built, kilometers of fiber installed. Very few are written around outcomes: response times reduced, energy consumption cut, services improved by a measurable amount.</p>
<p>When a contract specifies inputs, the vendor's job is to deliver inputs. Whether those inputs produce results is a separate question, and in many contracts, it is not the vendor's problem.</p>
<p>The cities that get results write contracts differently. They define success in terms the citizen would recognize: faster emergency response, lower infrastructure failure rates, reduced administrative processing times. They tie payment milestones to those outcomes, not to deployment milestones.</p>
<p>It is a harder contract to write. It is also the only contract worth signing.</p>

<h2>3. The data sovereignty problem</h2>
<p>When a city deploys a smart city system, it generates data about its infrastructure, its traffic patterns, its energy use, its citizens' movements through public space. That data is enormously valuable.</p>
<p>In too many contracts, ownership of that data is ambiguous. The city assumes it owns the data. The vendor assumes that operating the platform gives it rights to aggregate, analyse, and commercialise the data. When the relationship ends, the dispute begins.</p>
<p>Data sovereignty is not a technical question. It is a governance question. Every smart city contract should state, in plain language: who owns the data, who can access it, who can commercialise it, and what happens to it when the contract ends.</p>
<p>If the contract does not answer those four questions explicitly, it has not answered them at all.</p>

<h2>4. The governance vacuum</h2>
<p>Many cities deploy smart technology faster than they build the governance frameworks to oversee it. AI systems go live before anyone has decided who reviews their outputs. Surveillance infrastructure is installed before anyone has written the policy on how the footage can be used. Autonomous systems make decisions before anyone has established accountability for those decisions.</p>
<p>This is not a criticism of ambition. Moving fast on technology has real advantages. But governance is not a bureaucratic afterthought. It is the mechanism by which a city remains in control of the technology it deploys, rather than the other way around.</p>
<p>The governance framework should be built before the first vendor meeting. Not after the first incident.</p>

<h2>5. The ROI illusion</h2>
<p>Smart city projects are often approved on the basis of projected returns: efficiency gains, cost savings, revenue from data monetisation, that are rarely tracked after implementation begins.</p>
<p>The investment case gets made once, at the procurement stage. Then the project moves into implementation. Then operations. By the time anyone asks whether the projected returns materialized, the team that built the business case has moved on and the data to answer the question was never collected.</p>
<p>A smart city investment without a measurement framework is not an investment. It is a wager.</p>
<p>The cities that manage this well build the measurement framework into the contract from day one. The metrics that justified the investment become the metrics that govern the ongoing relationship with the vendor.</p>

<h2>What these five patterns have in common</h2>
<p>None of them are technology failures. Every one of them is a leadership and governance failure.</p>
<p>The technology in most failed smart city projects was sound. The sensors worked. The software functioned. The data flowed. What failed was the framework around the technology: the contracts, the governance structures, the accountability mechanisms, the measurement systems.</p>
<p>City leaders are being handed technology decisions worth hundreds of millions of dollars, with timelines measured in decades, with no professional framework for making them.</p>
<p>That is the governance gap. And it is not unique to any one market or region. It is a global challenge.</p>

<h2>What I am doing about it</h2>
<p>I am building a free YouTube course called Smart City Leadership, specifically for the people making these decisions: mayors, digital transformation directors, urban planners, and policy advisors.</p>
<p>The first module is already live. It covers the three failure patterns that repeat across every unsuccessful smart city project, and the governance-first framework that changes the outcome. No paywall. No pitch. Just two decades of experience, structured into something you can actually use. <a href="https://www.youtube.com/@drusmansofficial" target="_blank" rel="noopener">Watch it on YouTube</a>.</p>
<p>If you are a city leader navigating a smart city procurement right now and want a direct conversation, <a href="/contact">book a strategic call</a>.</p>
<p>The cities of tomorrow are being built today. The decisions being made right now will shape urban life for the next 30 years. That is worth getting right.</p>`,
};

const EDITION_04: ArticleItem = {
  id: 'li-2027-01-execution-brief-04',
  slug: 'the-city-gets-a-dashboard-the-vendor-gets-the-city',
  title: 'The City Gets a Dashboard. The Vendor Gets the City.',
  category: 'The Execution Brief',
  date: 'January 2, 2027',
  readTime: '4 min read',
  image: '/blogs/execution-brief-04-city-data-vendor.webp',
  excerpt: 'Who owns smart city data once it is collected? In most contracts, not the city. Three questions to put to your board before you sign.',
  author: 'Dr. Usman Zafar',
  tags: ['The Execution Brief', 'Smart Cities', 'Digital Sovereignty'],
  link: 'https://www.linkedin.com/pulse/city-gets-dashboard-vendor-dr-usman-zafar-gpghf/',
  content: `<p class="lead">One idea, three questions for your next board meeting, and the gaps I see when strategy meets reality.</p>

<h2>The idea</h2>
<p>Smart city budgets are growing fast. The market is projected to reach close to two trillion dollars by 2030, and most of that money goes to private technology companies that build, run and often own the systems behind a modern city.</p>
<p>Every one of those systems produces data. Movement patterns. Energy use by household. Emergency response times by neighbourhood. Vehicle flow by hour and by route.</p>
<p>So here is the question every city leader should ask before signing: who owns that data once it is collected?</p>
<p>In most contracts I have reviewed, the honest answer is: not the city.</p>
<p>The city keeps access rights. It can see its own data on a dashboard. The vendor keeps processing rights, analytical rights and often the intellectual property in the insights. Access means you can look. Processing means someone else decides.</p>
<p class="callout">The platform is not the product. The data is the product.</p>

<h2>Where the gaps are</h2>
<ol>
<li><strong>Contracts only cover the first layer.</strong> Procurement teams negotiate operational data, the raw feeds from sensors and cameras. The real value sits in the third layer: the long-term intelligence on how the city works. That layer is usually owned or co-owned by the vendor through intellectual property clauses nobody read.</li>
<li><strong>Local storage is not sovereignty.</strong> Several cities now say, correctly, that their data sits in municipal data centers. The more important questions are who holds the encryption keys, who has remote access, and what telemetry flows back to the vendor during normal operations.</li>
<li><strong>Nobody defined ownership before the first meeting.</strong> The US Government Accountability Office found in 2025 that procurement officials often lack the expertise to define data ownership in these contracts. If a city cannot define it before the vendor arrives, the vendor defines it instead.</li>
</ol>
<p>The cities getting this right, particularly in Europe under GAIA-X, are designing for exit from day one: open standards, portable data, no lock-in.</p>

<h2>Three questions for your next board meeting</h2>
<p class="callout"><strong>1. Ownership.</strong> Who owns the insights and models built from our data, not just the raw data? Show me the clause.</p>
<p class="callout"><strong>2. Exit.</strong> If we changed vendors next year, could we take our data, models and analytics with us without interrupting service? How long would it take?</p>
<p class="callout"><strong>3. Audit.</strong> Do we have an independent right to audit how our data is used, stored and accessed, including remote access and telemetry?</p>
<p>Sovereignty before specifications. Not after the contract is signed.</p>
<p>The cities that define data ownership before they define the technology will govern their platforms. The rest will spend the next decade negotiating to get back what they already gave away.</p>
<p>One question for you: which of these three would your organisation struggle to answer today? <a href="https://www.linkedin.com/pulse/city-gets-dashboard-vendor-dr-usman-zafar-gpghf/" target="_blank" rel="noopener">Tell me in the comments on LinkedIn</a>. I read every one.</p>

<h2>Go deeper</h2>
<ul>
<li>Full breakdown on YouTube: <a href="https://youtu.be/lThkGax-rMc" target="_blank" rel="noopener">Who Owns Your City's Data? (Hint: Not the City)</a></li>
<li>Heading into a smart city or AI procurement? <a href="/contact">Book a strategic consultation</a>.</li>
<li>New this week: my fourth book, <a href="/books/the-wisdom-series">The Wisdom Series</a>, is out now on Amazon.</li>
</ul>
<p><em>Sources: smart city market projection, US GAO 2025 assessment of smart city technology, and GAIA-X examples as covered in my 30 December video.</em></p>`,
};

const EDITION_03: ArticleItem = {
  id: 'li-2026-12-execution-brief-03',
  slug: 'the-2027-board-agenda',
  title: 'The 2027 Board Agenda',
  category: 'The Execution Brief',
  date: 'December 27, 2026',
  readTime: '5 min read',
  image: '/blogs/execution-brief-03-2027-board-agenda.webp',
  excerpt: 'Five decisions that will separate the boards that move from the boards that wait, each with the one question to put to your board.',
  author: 'Dr. Usman Zafar',
  tags: ['The Execution Brief', 'Board Leadership', 'AI Governance'],
  link: 'https://www.linkedin.com/pulse/2027-board-agenda-dr-usman-zafar-mehne/',
  content: `<p class="lead">Five decisions that will separate the boards that move from the boards that wait.</p>
<p>Most board agendas for next year are already written. Revenue, risk, cost.</p>
<p>The boards that win 2027 will add five items that are not on the usual template.</p>
<p>I spent this year in rooms with city leaders, investors and executive teams across markets. The same five questions kept coming up. Here they are, with the one question I would put to your board for each.</p>

<h2>1. Decide on AI. Stop piloting it.</h2>
<p>2026 was the year of the demo. Every organisation ran a pilot. Very few changed a decision because of it.</p>
<p>The gap is no longer the technology. It is ownership. Who signs off when AI drafts a report, flags a risk or approves a step? Who is accountable when it gets something wrong?</p>
<p>The strongest example I saw this year came from city permitting. In Honolulu, applications prepared with AI reached a decision in about 32 days, against 73 without it. But the AI approved nothing. City staff still made every decision. The value came from redesigning who does what, not from the software alone.</p>
<p class="callout"><strong>Board question:</strong> Which three decisions will AI change in our organisation by June 2027, and who owns each one?</p>

<h2>2. Treat community consent as infrastructure.</h2>
<p>This was the surprise of 2026. Cities started saying no.</p>
<p>Seattle passed a one-year moratorium on new large data centres by nine votes to zero. Data Center Watch estimates that 45 projects worth 68 billion dollars were blocked or delayed by local opposition between April and June alone. Dozens of cities cancelled licence plate camera contracts. Barcelona is preparing to end more than ten thousand holiday apartment licences.</p>
<p>None of these were votes against technology. They were votes against deals residents did not shape.</p>
<p>For any business that needs a permit, a site or a public contract, the public hearing is now a material risk. Consent has to be built like any other asset: early, deliberately and with a clear local return.</p>
<p class="callout"><strong>Board question:</strong> For our biggest project in 2027, what does the community get, and have we told them yet?</p>

<h2>3. Know where your data lives and who can reach it.</h2>
<p>Data control moved from the IT agenda to the board agenda this year.</p>
<p>Several cities discovered their camera data was being searched far outside their own borders without council approval. Companies are finding the same issue with cloud contracts, AI vendors and third party platforms.</p>
<p>Digital sovereignty is not about building everything yourself. It is about knowing, in writing, who can access your data, under which law, and how you exit if you need to.</p>
<p class="callout"><strong>Board question:</strong> If our main AI or cloud provider changed its terms tomorrow, how long would it take us to move?</p>

<h2>4. Compete on speed of approval.</h2>
<p>Time is becoming a competitive advantage between cities, and between companies.</p>
<p>A city that decides in 30 days will win projects from a city that takes a year. The same is true inside organisations. Approval cycles, procurement cycles and review cycles are where most strategies quietly die.</p>
<p>The fix is rarely more people. It is removing steps that add nothing, then automating what is left.</p>
<p class="callout"><strong>Board question:</strong> What is our average time from a good idea to a signed decision, and who owns that number?</p>

<h2>5. Fund execution, not just strategy.</h2>
<p>Strategy is the easy part. Execution is where leaders are made.</p>
<p>The most common failure I saw in 2026 was not a bad plan. It was a good plan with no one accountable for delivering it, no baseline to measure it and no budget for the change it required.</p>
<p>In 2027, every major initiative on your agenda should come with three things: a named owner, a starting baseline and a 90 day milestone.</p>
<p class="callout"><strong>Board question:</strong> Which of our 2027 priorities has no single owner today?</p>

<h2>The bottom line</h2>
<p>The boards that move fastest in 2027 will not be the ones with the boldest strategy. They will be the ones that decide clearly, earn consent early and hold someone accountable for delivery.</p>
<p>Take these five questions into your first board meeting of the year. If no one in the room can answer them, that is your starting point.</p>

<h2>Go deeper</h2>
<ul>
<li><a href="/youtube">Watch the year in review on YouTube</a></li>
<li>Read the framework: <a href="/books/digital-sovereignty">Digital Sovereignty</a></li>
<li>Shaping your board's 2027 agenda on AI, digital transformation or city partnerships? <a href="/contact">Book a strategic call</a></li>
</ul>`,
};

const EDITION_02: ArticleItem = {
  id: 'li-2026-12-execution-brief-02',
  slug: 'why-cities-are-banning-robotaxis',
  title: "Why Cities Are Banning Robotaxis (Waymo's Biggest Problem)",
  category: 'The Execution Brief',
  date: 'December 18, 2026',
  readTime: '4 min read',
  image: '/blogs/execution-brief-02-robotaxis.webp',
  excerpt: 'The technology did not fail. The permission did. Four lessons from the robotaxi backlash for any leader putting AI into the real world.',
  author: 'Dr. Usman Zafar',
  tags: ['The Execution Brief', 'Autonomous Vehicles', 'AI Governance'],
  link: 'https://www.linkedin.com/pulse/why-cities-banning-robotaxis-waymos-biggest-problem-dr-usman-zafar-fwd7f/',
  content: `<p class="lead">The technology did not fail. The permission did.</p>
<p>This week I published a video on why cities are starting to push back on robotaxis. The response told me something. This is not a transport story. It is a story about every organisation putting AI into the real world.</p>

<h2>The big idea: scale arrived before the rules</h2>
<p>One operator now gives more than 500,000 paid driverless rides a week, ten times more than two years ago. It runs commercial service in 15 US cities. In China, a single operator completed 3.2 million fully driverless rides in one quarter.</p>
<p>And the backlash is growing with it.</p>
<p>In October, a city council voted 7 to 6 to require a human safety monitor in every driverless car. The mayor vetoed it the next day and called it a backdoor ban. Other cities are drafting similar rules.</p>
<p>Why? Because of moments like the Fourth of July in San Francisco. 100,000 people left a fireworks show, and more than 30 robotaxis froze in active lanes. Some ran out of power and had to be towed. Firefighters in the same city have filed at least 31 reports of autonomous vehicles obstructing emergency operations.</p>
<p>The most tech friendly mayor in America then wrote to regulators with a simple message: prove it before you deploy it.</p>

<h2>Four lessons for any leader deploying AI</h2>
<ol>
<li><strong>Permission is social, not only legal.</strong> A permit lets you launch. Trust lets you stay. The operators had every licence they needed. What they lacked was the confidence of the people living next to the product.</li>
<li><strong>Design for the worst day, not the average one.</strong> Millions of safe rides did not make headlines. One night of gridlock did. Your AI system will be judged on the power cut, the flood and the crowd, so test for them first.</li>
<li><strong>Share incidents before you are forced to.</strong> The operator tracks every mile for its investors. Cities are now asking for the same visibility, by law. Transparency you offer is far cheaper than transparency that is imposed.</li>
<li><strong>Know who really governs.</strong> Federal rules cover the vehicle. States issue the permits. Yet the city owns the street, the curb and the ambulance. Whoever owns the ground your AI runs on will have the final say, whatever your contract says.</li>
</ol>
<p>Swap robotaxis for AI in your hospitals, banks or public services and every lesson still holds.</p>

<h2>If you run a city: govern, don't ban</h2>
<p>Banning is not a strategy. Governing is. Four rules to put in place before the fleets arrive:</p>
<ul>
<li><strong>Permits tied to city goals.</strong> Congestion, transit, accessibility and jobs, renewed on performance.</li>
<li><strong>An emergency protocol.</strong> Responders must be able to move a vehicle or close an area in seconds.</li>
<li><strong>Incident data shared with the city.</strong> Every stall and blockage, not a press release.</li>
<li><strong>A plan for curbs, depots and charging.</strong> Without one, these fights end up in court.</li>
</ul>

<h2>The board question</h2>
<p>For your next board meeting: if our AI failed on its worst day, who would have the power to switch it off, and would they trust us afterwards?</p>
<p>If no one can answer that clearly, you are not ready to scale.</p>

<h2>Go deeper</h2>
<ul>
<li><a href="/youtube">Watch the full breakdown on YouTube</a></li>
<li>Read the framework: <a href="/books/digital-sovereignty">Digital Sovereignty</a></li>
<li>Advising a city, regulator or operator on autonomous systems? <a href="/contact">Book a strategic call</a></li>
</ul>`,
};

const EDITION_01: ArticleItem = {
  id: 'li-2026-12-execution-brief-01',
  slug: 'every-flight-maps-your-city-who-owns-that-data',
  title: 'Every Flight Maps Your City. Who Owns That Data?',
  category: 'The Execution Brief',
  date: 'December 12, 2026',
  readTime: '4 min read',
  image: '/blogs/execution-brief-01-air-taxi-data.webp',
  excerpt: 'Air taxis are no longer a pitch deck. Every flight builds a live 3D map of the city below it, and almost nobody is asking who owns that data.',
  author: 'Dr. Usman Zafar',
  tags: ['The Execution Brief', 'Urban Air Mobility', 'Data Sovereignty'],
  link: 'https://www.linkedin.com/pulse/every-flight-maps-your-city-who-owns-data-dr-usman-zafar-gnfvf/',
  content: `<p class="lead">One idea, three questions for your next board meeting, and the gaps I see when strategy meets reality.</p>

<h2>The idea</h2>
<p>Air taxis are no longer a pitch deck.</p>
<p>In April, Joby flew a piloted electric air taxi from JFK to Manhattan. Archer became the first eVTOL company to complete phase three of FAA type certification. Commercial services are being prepared for New York, Los Angeles, Florida and Texas, with Los Angeles targeting the 2028 Olympics.</p>
<p>Everyone is talking about the aircraft. Almost nobody is talking about what the aircraft sees.</p>
<p>Every commercial eVTOL carries cameras, radar, lidar and onboard AI. On every flight it builds a live, three-dimensional map of everything below it: rooftops, streets, people, vehicles, critical infrastructure.</p>
<p>Fifty flights a day over one city would produce a more complete 3D model of that city than any public dataset. The city never agreed to that collection. Today, nobody owns it except the operator.</p>
<p>The eVTOL is not the next Uber. It is the next layer of urban intelligence.</p>

<h2>Where the gaps are</h2>
<ol>
<li><strong>Airspace rules are not data rules.</strong> Aviation regulators decide who can fly. They say nothing about who owns what the aircraft sees. The operator owns it by default, because nobody claimed it first.</li>
<li><strong>The imaging lead is permanent.</strong> Whoever maps a city first sets the standard. Cities that wait end up licensing data about their own streets.</li>
<li><strong>Data crosses borders. Aircraft do not.</strong> A flight over one city can be processed under another country's laws, on terms the city never negotiated.</li>
</ol>
<p>Cities that got digital twins right, like Singapore and Helsinki, built governance first and opened data second. Most cities approving vertiports today are doing the opposite.</p>

<h2>Three questions for your next board meeting</h2>
<ol>
<li><strong>Residency.</strong> Where is the operational data stored, under whose law, with what access controls and retention limits? Put it in the operating licence, not the operator's terms of service.</li>
<li><strong>Access.</strong> Does the city have a guaranteed right to the 3D model of its own territory, for planning, infrastructure and emergency response? It is created from public airspace. It should serve the public.</li>
<li><strong>Oversight.</strong> Who approves law enforcement or third party access to flight data, and how is every request logged and disclosed?</li>
</ol>
<p>Governance before the first flight. Not after the first disclosure.</p>
<p>The cities that write these rules now will own a continuously updated model of themselves. The rest will have handed that capability to whoever they gave a landing pad.</p>

<h2>Go deeper</h2>
<ul>
<li><a href="https://youtu.be/aofCyGII2MY" target="_blank" rel="noopener">Full 8-minute breakdown on YouTube</a></li>
<li>The governance architecture for city data: <a href="/books/sentient-cities">Sentient Cities: The Digital Twin Revolution</a></li>
<li>Advising a city, regulator or operator on urban air mobility? <a href="/contact">Book a strategic call</a></li>
</ul>`,
};

export const LINKEDIN_ARTICLES: ArticleItem[] = [EDITION_04, EDITION_03, EDITION_02, EDITION_01, SMART_CITY_FAIL];
