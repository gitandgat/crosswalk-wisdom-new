// Content for the personal site: poems and articles.
// Everything here must be true. Edit text here, then run `node scripts/build-site.mjs`
// (it also runs automatically before every build).

export const POEMS = [
  {
    slug: "meet-me-at-the-corner",
    title: "Meet Me at the Corner",
    note: "For anyone standing between who they were and who they're becoming.",
    light: 3,
    stanzas: [
      ["Leave your title at home.", "I left mine too.", "I used to be the doctor in the room.", "Then I was a man in a yellow vest,", "and the cars stopped anyway."],
      ["Tell me about the night", "you were too tired to pretend.", "I worked four of them in a row once.", "I know what empty feels like."],
      ["Tell me how long you waited", "for the perfect plan.", "I waited two years.", "It never came.", "I took one step without it."],
      ["Tell me who you’re afraid", "to disappoint.", "I had a long list.", "At the bottom of it, I found myself."],
      ["Tell me if you’re lonely.", "I didn’t know I was,", "until hundreds of strangers", "looked me in the eye", "and I said good morning."],
      ["Stand beside me on the coldest day,", "when nobody wants to be there,", "and we will get through it."],
      ["I can’t promise it will last.", "Things were never meant to.", "But you don’t have to earn", "your place here.", "You were worthy before the title.", "You will be worthy after it."],
      ["So come as you are.", "Good morning.", "I’m glad you’re here."],
    ],
  },
  {
    slug: "to-the-doctor-on-the-fourth-night",
    title: "To the Doctor on the Fourth Night",
    note: "To the version of me who worked four night shifts in a row.",
    light: 2,
    stanzas: [
      ["I see you.", "Four nights in a row,", "holding everyone up,", "with nobody holding you."],
      ["I know they threw things", "in the room where you", "were trying to help.", "I know you think you have to stay,", "because you’ve already given so much."],
      ["I can’t go back", "and lift that night off your shoulders.", "I can only tell you what comes next."],
      ["You will leave.", "People you love will cry.", "It will feel like losing your own name."],
      ["And then, one cold morning,", "you will stand in the middle of a road", "in a yellow vest.", "You will raise your hand,", "and everything that was rushing at you", "will stop."],
      ["You weren’t weak.", "You were tired.", "I’m sorry nobody told you", "those were different things."],
      ["So come on.", "It’s safe now.", "I’ve stopped the cars.", "Take your time.", "I’ll walk you across."],
    ],
  },
  {
    slug: "what-the-title-weighed",
    title: "What the Title Weighed",
    note: "For anyone grieving a title they worked so hard for.",
    light: 0,
    stanzas: [
      ["For six years I studied", "how the body breaks.", "For two more, they called me Doctor."],
      ["Then I crossed an ocean,", "and the word stayed behind."],
      ["Here, my degree is a piece of paper.", "Nobody asks to see it.", "At the corner, no one asked", "what I knew."],
      ["I grieved it like a person.", "I added up the years,", "the money, the nights,", "and asked what it was all for."],
    ],
  },
  {
    slug: "the-short-version",
    title: "The Short Version",
    note: "My long answer to “What do you do?”",
    light: 1,
    stanzas: [
      ["Someone asks what I do,", "and I have one breath to answer."],
      ["Doctor? Not here.", "Crossing guard? Not anymore.", "Personal trainer. Health coach.", "Student again in January."],
      ["Each one is true,", "and none of them is all of it."],
      ["The long version has six years in it,", "an ocean,", "four nights without sleep,", "my mother’s tears,", "and a corner where strangers waved."],
      ["Nobody has time for the long version.", "So I smile and say,", "“It’s a long story.”"],
      ["If you ever ask me again,", "ask when you have time.", "I would love to tell someone", "all of it."],
    ],
  },
  {
    slug: "overqualified",
    title: "Overqualified",
    note: "For anyone whose experience feels like too much and not enough at the same time.",
    light: 2,
    stanzas: [
      ["They read my résumé", "and stop at the word Doctor,", "like a stone in a shoe."],
      ["Too much for this job.", "Not enough for the next one.", "I carry eight years of training", "into rooms that asked for two."],
      ["So I make myself smaller.", "I take out a line here,", "soften a word there,", "until I fit through the door."],
      ["Overqualified, they say,", "as if knowing more", "were something to apologize for."],
      ["I didn’t come to take anyone’s place.", "I came to start again,", "and to be useful."],
      ["One day someone will read", "the whole page", "and see a person", "who only wanted to help."],
    ],
  },
];

// Articles. Each block is ["p", html] | ["h", text] | ["ul", [html, ...]].
// Paragraph html is trusted (written here), so links can be inline.
export const ARTICLES = [
  {
    slug: "a-crosswalk-is-a-health-program",
    topic: "Community health",
    title: "A crosswalk is a health program",
    dek: "What a year and a half in a yellow vest taught me about community health.",
    date: "2026-12-20",
    blocks: [
      ["p", "I spent a year and a half as a crossing guard in Toronto. Before that, I trained in medicine in Thailand and spent a lot of time in the emergency department on rotation. People are often surprised that I see those two jobs as connected. I do. One of them treats injuries. The other one prevents them."],
      ["h", "Roads are a health issue"],
      ["p", "According to the World Health Organization, road traffic injuries are the leading cause of death for children and young people aged 5 to 29. More than half of the people killed on the world’s roads are pedestrians, cyclists and motorcyclists: the people with no metal around them."],
      ["p", "In the emergency department, you meet these injuries at the end of the story. On a corner, you stand at the start of it. A crossing guard slows traffic, makes a crossing predictable, and gives children and older adults a safer place to step off the curb. That is prevention in its simplest form."],
      ["h", "Safe streets make healthy habits possible"],
      ["p", "There is a second benefit that is easy to miss. When parents feel a route is safe, more children walk to school. Walking to school is daily physical activity that doesn’t need a gym, a fee or a schedule. A safe crossing quietly supports one of the healthiest habits a child can have."],
      ["p", "The same is true for adults. People walk more where walking feels safe. That makes street design, lighting, crossing times and speed limits part of health promotion, even though they rarely get called that."],
      ["h", "Connection counts too"],
      ["p", "The part I didn’t expect was the social one. I said good morning to hundreds of people. Over time, many of them started waving back. For some, that short hello may have been one of the few friendly moments in their morning. Health promotion isn’t only about risk. It’s also about making a community feel like a place where people look out for each other."],
      ["h", "What this means for health promotion"],
      ["ul", [
        "Prevention often looks ordinary. A crossing guard, a well-timed signal or a lower speed limit can prevent injuries no hospital ever has to treat.",
        "The environment shapes behaviour. If we want people to walk more, routes have to feel safe first.",
        "Small daily contact matters. Familiar faces build trust, and trust is what makes later health messages land.",
      ]],
      ["p", "I left clinical medicine because I wanted to reach people earlier, before illness or injury. Standing on that corner showed me how early “earlier” can be."],
    ],
    sources: [
      ["World Health Organization: Road traffic injuries (fact sheet)", "https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries"],
    ],
  },
  {
    slug: "how-much-movement-do-adults-need",
    topic: "Movement and exercise",
    title: "How much movement do adults actually need?",
    dek: "Canada’s guidelines in plain words, and how to meet them through an Ottawa winter.",
    date: "2026-12-20",
    blocks: [
      ["p", "One of the most common questions about exercise is some version of “How much is enough?” Canada has a clear answer. The Canadian 24-Hour Movement Guidelines for Adults (ages 18 to 64) look at the whole day: how much you move, how much you sit, and how well you sleep."],
      ["h", "The guidelines in one list"],
      ["ul", [
        "<b>Move:</b> at least 150 minutes a week of moderate to vigorous aerobic activity, such as brisk walking, cycling or swimming.",
        "<b>Strengthen:</b> muscle-strengthening activities using your major muscle groups at least twice a week.",
        "<b>Stay light on your feet:</b> several hours of light activity each day, including standing.",
        "<b>Sit less:</b> 8 hours or less of sedentary time a day, with no more than 3 hours of recreational screen time, and break up long periods of sitting as often as you can.",
        "<b>Sleep:</b> 7 to 9 hours of good-quality sleep, with regular bed and wake-up times.",
      ]],
      ["p", "150 minutes sounds like a lot until you divide it: about 30 minutes, five days a week. And it can be broken into shorter pieces."],
      ["h", "What “moderate” feels like"],
      ["p", "A simple check: during moderate activity you can talk, but you can’t sing. During vigorous activity, you can only say a few words before you need a breath."],
      ["h", "A simple strength routine"],
      ["p", "You don’t need a gym to strengthen your muscles twice a week. A short routine that covers the main movement patterns is enough to start:"],
      ["ul", [
        "<b>Squat:</b> sit down to a chair and stand back up.",
        "<b>Push:</b> push-ups against a wall, a counter or the floor.",
        "<b>Hinge:</b> bend at the hips with a straight back, like picking up a box.",
        "<b>Pull:</b> a row with a resistance band or a backpack.",
        "<b>Carry:</b> walk while holding grocery bags.",
      ]],
      ["p", "Two or three sets of each, twice a week, is a strong start. Add a little more over time."],
      ["h", "Making it work in an Ottawa winter"],
      ["ul", [
        "Walk indoors when the sidewalks are icy, for example around a shopping mall or on a community centre’s indoor track.",
        "Use footwear with good grip, or ice cleats, so the weather doesn’t decide whether you move.",
        "Turn errands into activity: take the stairs, get off the bus a stop early, carry your shopping.",
        "Stand up and move for a few minutes every hour you sit.",
      ]],
      ["p", "The most important step is the first one. Some movement is better than none, and more is better than some. If you have a health condition, talk to your health care provider before you start something new."],
    ],
    sources: [
      ["Canadian 24-Hour Movement Guidelines for Adults 18–64 (CSEP)", "https://csepguidelines.ca/adults-18-64/"],
    ],
  },
  {
    slug: "why-good-morning-is-good-for-your-health",
    topic: "Health and wellness",
    title: "Why saying good morning is good for your health",
    dek: "Social connection is a health behaviour, and it can start with two words.",
    date: "2026-12-20",
    blocks: [
      ["p", "In the hospital, it was hard to make people smile. People were sick, scared or exhausted, and so were we."],
      ["p", "Then I became a crossing guard, and something changed. I said good morning to everyone who crossed. At first, many people just walked past. Over time, they started waving, smiling and saying it back. I came to love that moment so much that I still do it everywhere, including at the gym."],
      ["p", "It turns out that small moment is about more than manners."],
      ["h", "Loneliness is a health risk"],
      ["p", "In 2023, the U.S. Surgeon General published an advisory on loneliness and isolation. It reported that the effect of social disconnection on the risk of early death is similar to smoking up to 15 cigarettes a day, and greater than the effect linked to obesity or physical inactivity. The advisory also links loneliness and isolation to a higher risk of heart disease, stroke, depression, anxiety and dementia."],
      ["p", "We usually think of health behaviours as eating, moving and sleeping. Connecting with other people belongs on that list."],
      ["h", "Small connections count"],
      ["p", "Close relationships matter most, but they aren’t the only kind that help. Brief, friendly contact with the people around us, like the barista, the bus driver, the person at the gym front desk or the crossing guard, adds to our sense that we belong somewhere. Those small moments cost nothing and take seconds."],
      ["h", "Try this for one week"],
      ["ul", [
        "Say good morning to one person you usually pass in silence.",
        "Learn one name: a neighbour, a cashier, someone at your gym.",
        "Put your phone away during one daily routine, like your coffee or your commute.",
        "Reach out to one person you haven’t talked to in a while.",
      ]],
      ["p", "If you feel lonely most of the time, you are not alone, and it is worth talking about with someone you trust or a health care provider."],
      ["p", "As for me, I’m still saying good morning. It’s the best habit I picked up on that corner."],
    ],
    sources: [
      ["U.S. Surgeon General: Our Epidemic of Loneliness and Isolation (2023 advisory, PDF)", "https://www.hhs.gov/sites/default/files/surgeon-general-social-connection-advisory.pdf"],
    ],
  },
];

// Portfolio projects shown on the home page. Every line must be true.
// "live" links are pages hosted on this site (public/projects/...); "code" links are GitHub repos.
export const GITHUB = "https://github.com/gitandgat";
export const PROJECTS = [
  {
    slug: "newcomer-care-finder",
    topic: "Health system navigation",
    title: "Newcomer care finder for Ottawa",
    summary:
      "A plain-language guide for people new to Ottawa who don’t have a family doctor or OHIP yet. Pick what you need right now, filter by part of the city, and get places, phone numbers and next steps, in English or simple French.",
    points: [
      "Nine common needs, from being sick today to no OHIP yet, dental care and a mental health crisis",
      "Places and numbers checked against official government and hospital sources on December 22, 2026",
      "Works on a phone, with an area filter, search and an English and French toggle",
    ],
    live: "/projects/newcomer-care-finder",
    code: `${GITHUB}/newcomer-care-finder-ottawa`,
  },
  {
    slug: "winter-talk",
    topic: "Health education",
    title: "Staying active through an Ottawa winter",
    summary:
      "A free 45-minute talk for adults who are new to exercise, with a one-page outline and a slide-by-slide script with speaker notes. It shares five simple ideas people can use the same day, and every move has a seated option.",
    points: [
      "Written in plain English for beginners of all ages and newcomers",
      "Built on Canada’s 24-Hour Movement Guidelines, with a clear safety note",
      "Ends with each person making one small plan for the week",
    ],
    live: "/projects/winter-talk",
    code: `${GITHUB}/winter-activity-talk`,
  },
  {
    slug: "gym-rapport",
    topic: "Community and belonging",
    title: "Gym Rapport companion",
    summary:
      "A small web app for practising the friendly, low-pressure conversations that help people connect at the gym: with the front desk, with trainers, and with each other.",
    points: [
      "Ten everyday gym moments, from a card that won’t scan to asking a gym friend to go for a run",
      "Short practice drills with simple feedback on tone",
      "Private by design: no accounts, and notes stay on your own device",
    ],
    live: "/projects/gym-rapport",
    code: `${GITHUB}/gym-rapport-companion`,
  },
  {
    slug: "ottawa-mental-health",
    topic: "Public health data",
    title: "How are Ottawa adults feeling? A health data report",
    summary:
      "A short report on adult mental health in Ottawa from 2015 to 2024, using Statistics Canada’s Community Health Survey. It shows who is most affected, what that could mean for a health promotion program, and the limits of the data.",
    points: [
      "Adults rating their mental health very good or excellent fell from 72% to 50%",
      "Young adults aged 18 to 34 have the lowest ratings, and the weakest sense of belonging",
      "Three clear charts, analysed in Python, with sources and limits stated plainly",
    ],
    live: "/projects/ottawa-mental-health",
  },
  {
    slug: "belong-in-ottawa",
    topic: "Program planning and evaluation",
    title: "Belong in Ottawa: a program plan for young adults",
    summary:
      "A health promotion program plan built on my mental health data report: an 8-week, free group program to help Ottawa adults aged 18 to 34 feel they belong, with a logic model, an evaluation plan and a budget. In English and French.",
    points: [
      "SMART objectives, a week-by-week plan and an equity plan for newcomers, students and people on low incomes",
      "An evaluation that asks the same questions as Statistics Canada, so results can be compared with city-wide numbers",
      "Built on published research on group programs for young adults, with its limits stated plainly",
    ],
    live: "/projects/belong-in-ottawa",
    fr: "/projects/belong-in-ottawa-fr",
  },
  {
    slug: "food-insecurity-ottawa",
    topic: "Situational assessment and policy",
    title: "Food insecurity in Ottawa: an assessment and policy brief",
    summary:
      "About 1 in 5 Ottawa households were food insecure in 2025. This brief looks at who is affected, why income is the root cause, what a health promotion team can do locally, and how to measure progress. In English and French.",
    points: [
      "Built from Ottawa Public Health, Public Health Ontario, Ottawa Food Bank and PROOF data",
      "Local actions, from screening and tax-filing help to plain-language information",
      "Advocacy points in line with Ottawa Public Health’s position",
    ],
    live: "/projects/food-insecurity-ottawa",
    fr: "/projects/food-insecurity-ottawa-fr",
  },
  {
    slug: "food-money-help",
    topic: "Plain-language health materials",
    title: "Short on money for food? A one-page handout",
    summary:
      "A plain-language handout in English and French for Ottawa residents: where to get food this week, why filing taxes every year keeps benefit payments coming, and how to get free tax help.",
    points: [
      "Written at about a grade 6 reading level, one action per line",
      "Every service, phone number and income guide checked on official websites in December 2026",
      "Puts two recommendations from the food insecurity brief into practice",
    ],
    live: "/projects/food-money-help",
  },
  {
    slug: "small-steps-big-health",
    topic: "Health education and curriculum design",
    title: "Small Steps, Big Health: a five-session workshop series",
    summary:
      "A free community workshop series on everyday prevention for Ottawa libraries, community health centres and newcomer groups: prevention basics, movement, sleep and stress, connection, and finding your way in Ontario health care. Curriculum, slides, scripts, worksheets and an evaluation, in English and French.",
    points: [
      "Five 60-minute sessions, each with a 45-minute version and a hands-on activity",
      "Built on the Ottawa Charter and checked against Canadian guidelines in December 2026",
      "A before-and-after check and an exit card so hosts can measure what changed",
    ],
    live: "/projects/small-steps-big-health",
    fr: "/projects/small-steps-big-health-fr",
  },
];

// The winter talk page (/projects/winter-talk). Taken from the talk outline and slides.
export const WINTER_TALK = {
  intro:
    "Winter makes it easy to move less. Cold, ice and short days keep many of us inside for months. This talk shares simple, safe ways to keep moving until spring.",
  who:
    "Adults who are new to exercise, or getting back into it. All ages and fitness levels are welcome, and nobody needs equipment or a gym membership. It’s also a good fit for newcomers facing their first Ottawa winter.",
  schedule: [
    ["Talk with simple demonstrations", "25 minutes"],
    ["Try it together, seated or standing", "10 minutes"],
    ["Questions", "10 minutes"],
  ],
  ideas: [
    ["A short home strength routine", "Standing up from a chair, wall push-ups and heel raises. No equipment, and each move has an easier, seated option."],
    ["Walking safely on ice", "Boots with good grip, short flat steps, and hands free for balance."],
    ["A routine for the dark months", "Moving at the same time each day, and linking it to a habit you already have, like your morning coffee."],
    ["Getting daylight", "Why daylight matters in winter, and easy ways to get outside during the brightest part of the day."],
    ["Small habits that add up", "Movement breaks, taking the stairs, walking with a friend, and free indoor places to walk when it’s icy."],
  ],
  safety:
    "This is general health education, not medical advice. Anyone with a health condition is invited to check with their own doctor or nurse practitioner before starting new exercise.",
};

// The data report page (/projects/ottawa-mental-health). Every number comes from
// Statistics Canada Table 13-10-0972-01 (released 2026-05-06). See the report's README.
export const DATA_REPORT = {
  question: "How has adult mental health in Ottawa changed from 2015 to 2024, and who is most affected?",
  data:
    "Statistics Canada’s Canadian Community Health Survey, published in Table 13-10-0972-01 (released May 6, 2026). People rate their own mental health, and each estimate pools two years of answers. I compared Ottawa with Ontario and Canada, and split Ottawa by age group.",
  findings: [
    ["Fewer Ottawa adults feel mentally well", "In 2015–2016, 72% of Ottawa adults said their mental health was very good or excellent. By 2023–2024, it was 50%. The confidence ranges for the two periods do not overlap, so this is a real change."],
    ["More adults are struggling", "The share who rate their mental health as fair or poor tripled, from 6% to 19%."],
    ["Ottawa follows Ontario and Canada", "Ottawa (50%) is close to Ontario (51%) and Canada (54%). The drop is not only an Ottawa problem."],
    ["Young adults have the lowest ratings", "Only 39% of adults aged 18 to 34 rate their mental health very good or excellent, and almost one in three (32%) rate it fair or poor."],
    ["Fewer people feel they belong", "A strong sense of belonging to the local community fell from 69% to 59%, and from 64% to 49% among adults aged 18 to 34."],
  ],
  charts: [
    ["/projects/ottawa-mental-health/01_mental_health_trend.png", "Line chart: the share of adults rating their mental health very good or excellent fell from 72.3% to 49.7% in Ottawa between 2015–2016 and 2023–2024, close to Ontario (51.3%) and Canada (53.7%)."],
    ["/projects/ottawa-mental-health/02_mental_health_by_age.png", "Dot chart by age group in Ottawa, 2015–2016 to 2023–2024: ages 18–34 fell from 63% to 39%, 35–49 from 75% to 46%, 50–64 from 77% to 57%, and 65+ from 78% to 62%."],
    ["/projects/ottawa-mental-health/03_belonging_by_age.png", "Dot chart of strong sense of belonging in Ottawa by age group: ages 18–34 fell from 64% to 49%, 35–49 from 70% to 64%, 50–64 from 68% to 56%, and 65+ from 77% to 70%."],
  ],
  program: [
    ["Who to reach first", "Adults aged 18 to 34, who have both the lowest mental health ratings and the weakest sense of belonging."],
    ["What to offer", "Low-barrier ways to connect, such as group walks, community classes or peer groups, with clear information on where to get mental health support."],
    ["How to measure success", "Ask participants the same two survey questions before and after, so results can be compared with the city-wide numbers."],
  ],
  limits: [
    "Answers are self-reported, not diagnoses.",
    "In 2020 the survey was paused for six months and switched to phone interviews only, and fewer people answered. Changes after 2019 may partly reflect how the survey was run.",
    "Age-group numbers come from smaller samples and are less precise.",
    "The data shows a pattern. It does not prove that low belonging causes poor mental health, or that any one program would fix it.",
  ],
  source: "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1310097201",
};
