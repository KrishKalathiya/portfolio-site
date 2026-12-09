import quartzScreen from '../assets/quartz.png?url'

export const contact = {
  email: 'krishkalathiya05@gmail.com',
  github: 'https://github.com/KrishKalathiya',
  linkedin: 'https://www.linkedin.com/in/krish-kalathiya/',
  resume: '/Resume - Krish Kalathiya.pdf',
}

export const engineeringProjects = [
  {
    id: 'powertrain',
    title: 'Electric powertrain controls',
    organization: 'Bearcats Electric Racing',
    dates: 'Aug 2026 – present',
    summary: 'I develop the logic that checks torque requests and handles faults, and define how the powertrain communicates over CAN.',
    details: 'I develop the Simulink state machine that checks torque requests before they reach the inverter. I also maintain the CAN database that defines how the powertrain and other vehicle systems exchange signals.',
    methods: 'MATLAB/Simulink · CAN · Kvaser Database Editor',
  },
  {
    id: 'hil',
    title: 'Hardware-in-the-loop test automation',
    organization: 'Bendix Commercial Vehicle Systems',
    dates: 'Jan – May 2026',
    summary: 'I automated CANoe configuration for the braking test bench, saving eight hours of setup for each software revision.',
    details: 'Each software revision needed a fresh CANoe configuration. Moving the setup into YAML saved eight hours per revision. A separate Python tool aligned logs from different sources and plotted signals on a common timeline, saving four hours of preparation per session.',
    methods: 'Python · Vector CANoe · YAML · Plotly',
  },
]

export const softwareProjects = [
  {
    title: 'Gravitas',
    event: 'NASA Space Apps Challenge, 2025',
    description: 'Our team built a search tool that connects related NASA space biology papers in a knowledge graph. Gravitas won Cincinnati’s Most Inspirational Project award and earned a global nomination.',
    links: [
      ['University of Cincinnati coverage', 'https://www.uc.edu/news/articles/2025/11/cincinnati-teams-blast-off-to-global-stage-in-nasa-hackathon.html'],
      ['GitHub', 'https://github.com/kee5625/gravitas.'],
      ['Live project', 'https://gravitas-4hgt.vercel.app'],
    ],
  },
  {
    title: 'Quartz',
    event: 'MakeUC, 2025',
    description: 'A Chrome extension that flags sensitive information in a prompt before it goes to a language model. Our team built the extension and its Cloudflare Workers backend, and won Best Security Hack at MakeUC.',
    links: [['Devpost', 'https://devpost.com/software/quartz-64fbd3'], ['GitHub', 'https://github.com/kee5625/Quartz'], ['Screenshot', quartzScreen]],
  },
  {
    title: 'Eureka!',
    event: 'NexHacks, 2026',
    description: 'A voice-based planning tool for hackathon teams. It asks about constraints and turns a project idea into a graph of tasks and dependencies.',
    links: [['Devpost', 'https://devpost.com/software/eur3ka'], ['GitHub', 'https://github.com/SamarthEdlabadkar/Eureka']],
  },
]

export const experience = [
  {
    id: 'bearcats',
    organization: 'Bearcats Electric Racing',
    location: 'Cincinnati, Ohio',
    roles: [{
      title: 'Vehicle Algorithm Programming Engineer',
      dates: 'Aug 2026 – present',
      paragraphs: [
        'I develop the control software that connects the driver’s torque request to the motor and inverter in our electric Formula SAE car. I use MATLAB and Simulink to model when the controller can request torque, how it should respond to an implausible request, and when it can recover from a fault. I test those state transitions in software-in-the-loop and hardware-in-the-loop simulations.',
        'I also design the car’s low-voltage CAN network. In Kvaser Database Editor, I maintain the shared definitions that each subsystem uses to send and interpret signals. Part of that work is deciding which messages take priority and how much traffic each node can put on the bus.',
      ],
    }],
  },
  {
    id: 'bendix',
    organization: 'Bendix Commercial Vehicle Systems',
    location: 'Avon, Ohio',
    roles: [
      {
        title: 'Hardware-in-the-Loop Testing Co-op',
        dates: 'Jan – May 2026',
        paragraphs: [
          'Each braking software revision required engineers to set up the hardware-in-the-loop bench again. I moved the Vector CANoe configuration into YAML files so the team could reuse the setup, saving eight hours per revision. I also drew the electrical and pneumatic schematics for the bench, tracing the connections between the brake components, pressure sensors, solenoids, and CANopen relays.',
          'After a test, engineers had to align CAN logs recorded in different formats before they could compare signals. I built a Python tool that read the logs with python-can, synchronized their timestamps, and plotted the signals together in Plotly. That saved four hours of manual preparation per analysis session.',
        ],
      },
      {
        title: 'ADAS Testing and Verification Co-op',
        dates: 'May – Aug 2025',
        paragraphs: [
          'I connected the open-source CARLA driving simulator to Vector CANoe and vTestStudio so the advanced driver assistance team could run repeatable driving scenarios on its test benches. We could interrupt sensor input, check how the camera and radar controllers recovered, and repeat the same test after a software change. The integration saved $90,000 across seven hardware-in-the-loop systems.',
          'I also investigated failures reported by manufacturing teams and from vehicles in the field. I compared vehicle logs with diagnostic trouble codes to narrow down whether a fault originated in hardware or embedded software. With CANape and Python, I searched fleet recordings for unusual perception or braking behavior and ran regression checks before software releases.',
        ],
      },
      {
        title: 'Computer Science Co-op',
        dates: 'Aug – Dec 2024',
        paragraphs: [
          'In my first rotation, I worked with driver assistance teams in the US, Mexico, India, and Germany on the tools they used to analyze test data. One recurring job took an engineer about 15 minutes per file. I wrote a file-matching utility that reduced it to two clicks and about 15 seconds.',
          'The field testing team also tracked vehicle mileage in Excel, where manual updates made errors easy to miss. I replaced that workflow with a desktop application that gave the team a consistent way to enter and track test mileage.',
        ],
      },
    ],
  },
  {
    organization: 'University of Cincinnati',
    location: 'Cincinnati, Ohio',
    roles: [
      {
        title: 'Engineering Design Thinking Teaching Assistant',
        dates: 'Since Jan 2025',
        paragraphs: [
          'I started as a peer teaching assistant in Engineering Design Thinking and now serve as a lead TA. Across five semesters, I’ve mentored roughly 400 first-year engineering students in the design process, engineering ethics, spatial visualization, CAD, and Python. In one-on-one tutoring, I help students turn instructor feedback into a specific next step on a design or programming assignment.',
          'The course also involves coordinating work across sections. As part of an 80-person teaching assistant team supporting three courses, I helped run project demonstrations for more than 1,500 students.',
        ],
      },
      {
        title: 'Department IT support',
        dates: 'Aug – Dec 2025',
        paragraphs: [
          'I assembled Windows 11 workstations for the Department of Environmental and Chemical Engineering. Once the machines were ready, I helped faculty and staff move from their existing PCs to the new hardware. The rollout covered more than 60 people in the department.',
        ],
      },
    ],
  },
]

export const leadership = [
  {
    organization: 'Association for Computing Machinery at UC',
    location: 'Student chapter',
    roles: [
      {
        title: 'President',
        dates: 'Since Apr 2026',
        paragraphs: [
          'I lead the eight-person executive board for UC’s ACM chapter, a computing community of more than 200 members. I recruit guest speakers and sponsors, and work with student presenters on the technical workshops they teach their peers.',
          'We also plan events with other student groups. Our fall 2026 calendar included a résumé review with ACM-W and UC co-op advisors, and a session with IEEE for students preparing for their first hackathon.',
        ],
      },
      {
        title: 'Secretary',
        dates: 'Nov 2025 – Apr 2026',
        paragraphs: [
          'I revised the schedules and planning documents our officers used to run events, including how we documented the steps required of a registered student organization at UC. I also organized talks with alumni about their academic choices and computing careers, giving current members a chance to ask how those decisions played out after graduation.',
        ],
      },
      {
        title: 'Membership Chair',
        dates: 'May – Nov 2025',
        paragraphs: [
          'My focus was helping newer students find their way into UC’s computing community. I helped run speaker nights where members could meet industry professionals and workshops where they could learn alongside other students. I also introduced members to campus career resources as they began exploring opportunities beyond the classroom.',
        ],
      },
    ],
  },
  {
    organization: 'RevolutionUC',
    location: 'University of Cincinnati hackathon',
    roles: [
      {
        title: 'Director, RevolutionUC 2027',
        dates: 'Since Apr 2026',
        paragraphs: [
          'I lead the 40-person student team planning RevolutionUC 2027, UC’s 24-hour in-person hackathon, and manage its $25,000 budget. I oversee sponsor outreach and work with the organizers on what we can support on site. For this edition, we’re building relationships with more corporate partners and planning for more than 270 students to attend.',
        ],
      },
      {
        title: 'Logistics Organizer',
        dates: 'Sep 2025 – Mar 2026',
        paragraphs: [
          'For the 2026 edition, I moved from web development to the team running the hackathon in person at UC’s 1819 Innovation Hub. I helped with event logistics across the 24-hour build period, from getting teams underway on Saturday to the Sunday morning submission deadline and project presentations.',
        ],
      },
      {
        title: 'Organizer and Web Developer',
        dates: 'Sep 2023 – Mar 2025',
        paragraphs: [
          'I joined RevolutionUC on a web team of more than ten developers. We migrated the event website to Astro so it would load faster for students looking up hackathon details. Alongside the website work, I helped the organizing team put on the in-person hackathon for more than 270 students.',
        ],
      },
    ],
  },
]
