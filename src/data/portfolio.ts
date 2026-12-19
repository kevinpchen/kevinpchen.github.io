import type { ExperienceItem, MusicMilestone, Project } from "../types";

export const GITHUB_USERNAME = "kevinpchen";
export const RESUME_PATH = "/Kevin_Chen_Resume.pdf";

export const FEATURED_PROJECTS: Project[] = [
  {
    slug: "alphadomi",
    index: "01",
    eyebrow: "Assistive Music / Research / 2020-Present",
    title: "AlphaDoMi",
    years: "2020-Present",
    summary:
      "An ongoing assistive music project built to help students hear pitch, rhythm, and timing more clearly while practicing.",
    homeNote:
      "An ongoing assistive music project that grew out of performance, teaching, and a real interest in building tools that help people practice more clearly.",
    role: "Inventor, builder, and researcher",
    status: "Ongoing project",
    outcome:
      "Ongoing development with published research and classroom use behind it.",
    trace: [
      ["PROBLEM", "Solo practice makes mistakes hard to hear in real time."],
      ["SYSTEM", "Feedback for pitch, rhythm, and timing."],
      ["USER", "Students who need clearer practice signals."],
      ["METHOD", "Music-domain intuition + technical iteration."],
    ].map(([label, value]) => ({ label, value })),
    heroImage: {
      src: "/media/alphadomi-device.webp",
      alt: "Kevin Chen holding the AlphaDoMi device prototype.",
      caption: "The project is still evolving, but the core idea has stayed the same.",
    },
    cardImagePosition: "center 32%",
    focus: [
      "Signal-processing feedback for practice sessions",
      "A product direction shaped by special-needs teaching",
      "Research and iteration instead of one-off demo energy",
    ],
    story: [
      {
        title: "Where it started",
        body:
          "I wanted to make solo practice feel less isolating and more legible, especially for students who benefited from immediate feedback. AlphaDoMi began as a way to translate intonation and rhythm into something students could actually respond to in the moment.",
      },
      {
        title: "What I built",
        body:
          "The system combined music-domain intuition with technical experimentation: signal processing, interaction design, and repeated adjustments based on how students and teachers actually used it. The point was never novelty alone. It had to be helpful in a real room.",
      },
      {
        title: "Why it still matters",
        body:
          "AlphaDoMi is older work now, but it still says a lot about me. I like systems that sit at the edge of engineering and lived experience. I like building things that can be measured, but I also care whether they feel usable, calm, and worth returning to.",
      },
    ],
    outcomes: [
      "Published research accepted at the 4th International Conference on Computing and Data Science in 2022.",
      "Won Design for Change Shanghai Region recognition for the project.",
      "Became a bridge between my music background and the kind of technical work I do now.",
    ],
    gallery: [
      {
        src: "/media/alphadomi-paper.webp",
        alt: "Certificate of acceptance for a conference paper about the project.",
        caption: "A research paper on the system was accepted at CONF-CDS 2022.",
      },
      {
        src: "/media/alphadomi-dfc.webp",
        alt: "Design for Change certificate for the project.",
        caption: "The project also earned regional recognition outside the lab context.",
      },
      {
        src: "/media/community-music.webp",
        alt: "Kevin Chen playing bass in front of students.",
        caption: "The work stayed grounded in teaching and performance settings.",
      },
    ],
    links: [
      {
        label: "GitHub",
        href: `https://github.com/${GITHUB_USERNAME}/Alpha-DoMi`,
      },
    ],
  },
  {
    slug: "community-programs",
    index: "02",
    eyebrow: "Teaching / Community / 2018-2023",
    title: "Teaching, Coaching, and Community Programs",
    years: "2018-2023",
    summary:
      "Music and coding programs for students with special needs taught me how to make difficult ideas feel approachable without flattening them.",
    homeNote:
      "Teaching changed the way I explain systems, structure projects, and think about what useful work actually feels like to other people.",
    role: "Instructor, organizer, and curriculum lead",
    status: "Earlier chapter, still central to my voice",
    outcome:
      "Built long-term trust, taught coding and music, and kept the work concrete and human.",
    trace: [
      ["PROBLEM", "Special-needs teaching needs patience, clarity, and structure that holds."],
      ["SYSTEM", "Coding and music sessions built around repetition, trust, and pacing."],
      ["USER", "Students who learn better when difficult ideas feel approachable."],
      ["METHOD", "Curriculum design, improvisation, and close human attention."],
    ].map(([label, value]) => ({ label, value })),
    heroImage: {
      src: "/media/community-coding-2.webp",
      alt: "Kevin Chen leaning over a table to help students.",
      caption: "Most of the work was one conversation at a time.",
    },
    heroImagePosition: "100% center",
    cardImage: {
      src: "/media/community-youth-center.webp",
      alt: "Youth Center sign outside the community program space.",
      caption: "Youth Center sign outside the community program space.",
    },
    focus: [
      "Coding workshops built around patience and repetition",
      "Music sessions designed for engagement instead of performance alone",
      "A leadership style shaped by attention, not volume",
    ],
    story: [
      {
        title: "The work itself",
        body:
          "I taught coding and music in community settings where the goal was not speed. It was trust, consistency, and enough structure for students to keep coming back. That meant lesson design, pacing, improvisation, and a constant sense of where someone was getting stuck.",
      },
      {
        title: "What it taught me",
        body:
          "This was probably my first real systems-design apprenticeship, even if it did not look like one at the time. Good teaching is interface design, debugging, and observability all at once. You learn very quickly whether something makes sense to another human being.",
      },
      {
        title: "How it carries forward",
        body:
          "I still think about this work when I write technical explanations, build internal tools, or decide how much abstraction a system can tolerate. I want the people on the other side of my work to feel oriented, not punished.",
      },
    ],
    outcomes: [
      "Ran music and coding sessions for children and teens with special needs.",
      "Built a communication style that now shows up in engineering, research, and collaboration.",
      "Kept creative work, technical instruction, and community responsibility in the same frame.",
    ],
    gallery: [
      {
        src: "/media/community-coding-1.webp",
        alt: "Kevin Chen helping students with coding work at a table.",
        caption: "A lot of the work started with leaning in and working through it together.",
      },
      {
        src: "/media/community-coding-3.webp",
        alt: "Kevin Chen with a group of students after a program session.",
        caption: "The programs were about continuity, not one-off events.",
      },
      {
        src: "/media/community-stage-2.webp",
        alt: "Kevin Chen presenting in a room full of students and adults.",
        caption: "Teaching also meant leading rooms and making them feel less intimidating.",
      },
    ],
  },
  {
    slug: "music-map-of-china",
    index: "03",
    eyebrow: "Fieldwork / Documentary / 2022",
    title: "Musical Map of China",
    years: "2022",
    summary:
      "A field-recording and documentation project about folk traditions, cultural memory, and the responsibility that comes with trying to preserve them.",
    homeNote:
      "This one sits a little outside software, but it belongs here. It sharpened my instinct for documentation, narrative, and patient observation.",
    role: "Researcher and documentarian",
    status: "Personal fieldwork project",
    outcome:
      "Recorded performances, production moments, and context around local music traditions.",
    trace: [
      ["PROBLEM", "Preservation loses meaning when sound is separated from its context."],
      ["SYSTEM", "Field recording, observation, interviews, and visual documentation."],
      ["USER", "People trying to understand living traditions without flattening them."],
      ["METHOD", "Patient listening, respectful framing, and narrative discipline."],
    ].map(([label, value]) => ({ label, value })),
    heroImage: {
      src: "/media/music-map-performer.webp",
      alt: "Performer in traditional costume.",
      caption: "Documentation starts with attention before it becomes output.",
    },
    focus: [
      "Field documentation across performance and production contexts",
      "Care for cultural preservation instead of extractive collecting",
      "Writing and recording with enough context to keep meaning intact",
    ],
    story: [
      {
        title: "What I was trying to do",
        body:
          "I wanted to document folk music traditions without treating them like scenery. The project was partly about sound and image, but it was also about context: who performs, where it lives, how it changes, and what gets flattened when people talk about preservation too casually.",
      },
      {
        title: "What the trip gave me",
        body:
          "The useful part was not just the footage. It was the practice of slowing down, listening, and noticing that documentation has to carry respect as well as detail. That instinct still shapes the way I write and present technical work now.",
      },
      {
        title: "Why it belongs on this site",
        body:
          "This project sits next to my engineering work because it comes from the same place. I care about memory, systems, and how to preserve signal without stripping out the human texture around it.",
      },
    ],
    outcomes: [
      "Recorded visual material around local performance traditions.",
      "Built a fuller narrative practice around observation and cultural context.",
      "Expanded the range of work I felt responsible enough to publish.",
    ],
    gallery: [
      {
        src: "/media/music-map-stage.webp",
        alt: "Traditional performers with drums on a stage.",
        caption: "Performance footage was only one part of the project.",
      },
      {
        src: "/media/music-map-production.webp",
        alt: "Kevin Chen sitting near cameras and production equipment.",
        caption: "A lot of the real work happened behind the camera line.",
      },
      {
        src: "/media/music-map-drums.webp",
        alt: "Traditional drummers performing with red ribbons.",
        caption: "Preservation means keeping movement and context, not just artifacts.",
      },
    ],
  },
];

export const MUSIC_MILESTONES: MusicMilestone[] = [
  {
    title: "Shanghai Youth Cello Competition",
    year: "2017",
    note: "First prize with the Shanghai Cello United Orchestra.",
    image: {
      src: "/media/music-cello-certificate.webp",
      alt: "Certificate from the 2017 Shanghai Youth Cello Competition.",
      caption: "",
    },
  },
  {
    title: "Grand Prize Virtuoso Rome",
    year: "2021",
    note: "First Prize in the advanced category.",
    image: {
      src: "/media/music-rome-prize.webp",
      alt: "Grand Prize Virtuoso Rome first prize certificate.",
      caption: "",
    },
  },
  {
    title: "Global Genius Music Competition",
    year: "2022",
    note: "Gold Prize in the 15-17 age group.",
    image: {
      src: "/media/music-global-genius.webp",
      alt: "Global Genius Music Competition award portrait.",
      caption: "",
    },
  },
  {
    title: "UK International Music Competition",
    year: "2022",
    note: "First Prize winner in the 2022 Season 1 competition.",
    image: {
      src: "/media/music-uk-first-prize.webp",
      alt: "UK International Music Competition first prize winner graphic.",
      caption: "",
    },
  },
  {
    title: "Best Classical Musicians Awards",
    year: "2022",
    note: "Gold Award for composition.",
    image: {
      src: "/media/music-composition-award.webp",
      alt: "Best Classical Musicians Awards gold award graphic.",
      caption: "",
    },
  },
  {
    title: "London Classical Music Competition",
    year: "2021",
    note: "Special Mention for double bass.",
    image: {
      src: "/media/music-lcmc-special-mention.webp",
      alt: "London Classical Music Competition special mention graphic.",
      caption: "",
    },
  },
  {
    title: "New York Golden Classical Music Awards",
    year: "2022",
    note: "First Prize at the international competition.",
    image: {
      src: "/media/music-nygcma-plaque.webp",
      alt: "New York Golden Classical Music Awards plaque.",
      caption: "",
    },
  },
];

export const MUSIC_JOURNEY_PARAGRAPHS = [
  "I started learning cello at the age of six. My mother is a cellist and professor, so music was part of daily life from the beginning.",
  "At Shanghai American School, I was the principal cellist before switching to double bass because the orchestra needed a bass player to complete Beethoven's First Symphony. Giving up that chair was a real struggle, but the change stayed with me.",
  "Learning bass from the beginning meant rebuilding technique, especially with the German bow grip that my teacher preferred for its more articulated sound. I ended up loving the instrument's deeper and darker voice, and especially the way it opens up melodically in high positions.",
  "That switch led to becoming the first bass player to win the SAS Concerto Competition and perform with the orchestra. It made my musical life much more dimensional and colorful.",
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    title: "AI Engineer Intern",
    company: "EverMind AI",
    location: "Shanghai, China",
    period: "Jun 2026 - Aug 2026",
    points: [
      [
        "Built and published the ",
        { label: "OpenClaw plugin", href: "https://github.com/EverMind-AI/Plugins/tree/main/openclaw" },
        " and ",
        { label: "Hermes plugin", href: "https://github.com/EverMind-AI/Plugins/tree/main/hermes" },
        " so AI assistants can recall past conversations without users having to repeat instructions or preferences.",
      ],
      "Built the OpenClaw plugin in TypeScript and Node.js, connecting four lifecycle hooks to four EverOS REST endpoints. Reduced installation from four steps to one command and passed all 135 CI tests.",
      "Built the Hermes plugin in Python with dual-track hybrid memory retrieval and seven lifecycle callbacks. Verified all eight integration stages end to end and passed all 70 automated tests.",
      "Eliminated five sources of sensitive user data in production Elasticsearch logs by replacing raw requests with safe metadata. Preserved debugging functionality and expanded security checks by 33%.",
    ],
  },
  {
    title: "Research Intern",
    company: "Aureka Biotechnologies",
    location: "Shanghai, China",
    period: "Jul 2025 - Aug 2025",
    points: [
      "Automated antibody screening to help researchers decide which candidates to investigate further, cutting manual review time by 31%.",
      "Combined Boltz-1, APM, MultiFlow, and ESM3 in a Python benchmarking framework. Distributed execution and Bayesian hyperparameter optimization reduced compute per candidate by 24%.",
      "Worked with researchers to define test cases for inputs, expected outputs, and failures. Standardized experiment configurations so researchers could reproduce results, cutting time from experimentation to model selection by 47%.",
    ],
  },
  {
    title: "Machine Learning Engineer Apprentice",
    company: "A.I. for Scientific Research at NYU",
    companyUrl: "https://www.aifsr.com/divisions/innovation-group",
    location: "Brooklyn, New York",
    period: "Jan 2024 - Sep 2024",
    points: [
      "Used Llama 2 and GPT-2 to help linguists identify the smallest meaningful parts of words, improving morpheme segmentation accuracy by 60%.",
      "Parallelized training across multiple GPUs, cutting training time by 50% so researchers could test model configurations faster.",
      "Built Python and Kubernetes pipelines to process large language datasets in real time, increasing processing speed by 30% and supporting NLP experiments in TensorFlow and PyTorch.",
    ],
  },
  {
    title: "Backend Software Engineer Intern",
    company: "Trip.com Group",
    location: "Shanghai, China",
    period: "May 2024 - Aug 2024",
    points: [
      "Built and deployed an internal grammar checker that helped over 1,000 employees review documents 35% faster.",
      "Optimized the grammar checker’s Python text processing and MongoDB queries, increasing processing speed by 20%, reducing memory use by 15%, and lowering query latency by 20%.",
      "Automated regression testing and debugging with Jenkins and pytest, cutting the time to identify bugs by 25%. Worked with other teams to resolve scaling and performance issues.",
    ],
  },
];
