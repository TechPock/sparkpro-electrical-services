import {
  Cable,
  Wrench,
  Lightbulb,
  CircuitBoard,
  ClipboardCheck,
  Siren,
} from 'lucide-react'

/**
 * Local/static service data (Phase 1 — frontend only).
 * Each entry powers a card on /services and a full detail page at /services/:slug
 */
export const services = [
  {
    slug: 'electrical-installation',
    title: 'Electrical Installation',
    tagline: 'New wiring, sockets and circuits done properly',
    icon: Cable,
    image: '/images/service-installation.jpg',
    imageAlt:
      "Electrician's hands connecting new white socket outlets into a freshly plastered wall",
    short:
      'New sockets, circuits, extensions and full rewires planned around how you actually use your space.',
    intro:
      'Whether you are adding a few sockets, wiring an extension or starting a full renovation, the installation work sets the standard for everything that follows. We plan the load, route the cables and label everything clearly, so future maintenance is simple.',
    overview: [
      'Every installation starts with a short survey of the property and a conversation about what you need now — and what you may need later. From there we map out circuits, agree positions for outlets and switches, and confirm cable routes before any chasing or drilling begins.',
      'Work is carried out in a tidy, methodical way with dust control and a full clear-up at the end. You receive a simple handover note explaining what was installed, which circuit serves which area, and how to isolate it safely if you ever need to.',
      'We work with homeowners, landlords and small businesses, and we are equally comfortable in a Victorian terrace, a new-build flat or a busy shop unit.',
    ],
    situations: [
      {
        title: 'Extra sockets in a busy room',
        text: 'Kitchens, home offices and living rooms rarely have enough outlets — extra circuits can be added without unsightly extension leads.',
      },
      {
        title: 'Extensions and loft conversions',
        text: 'New spaces need their own lighting and power circuits planned alongside the build schedule.',
      },
      {
        title: 'Full or partial rewires',
        text: 'Older properties with ageing rubber or fabric cable often need a planned rewire to bring wiring up to a safer standard.',
      },
      {
        title: 'Outdoor power and garden rooms',
        text: 'Weatherproof sockets, garden lighting circuits and power to a shed, garage or outbuilding.',
      },
    ],
    benefits: [
      'Clear circuit planning before any cable is pulled',
      'Neat cable routing with labelled consumer unit ways',
      'Position of every socket and switch agreed with you first',
      'Dust sheets, cable protection and a full clear-up included',
      'Simple handover notes for future maintenance',
    ],
    process: [
      { title: 'Site survey', text: 'We check the existing installation, access and whether the supply can take the extra load.' },
      { title: 'Plan and quote', text: 'You get a written summary of the work, the cable routes and the agreed positions.' },
      { title: 'Installation', text: 'Cables, boxes and accessories are fitted neatly, with testing at each stage.' },
      { title: 'Test and handover', text: 'Circuits are tested, labelled and explained, and the area is left clean.' },
    ],
    faqs: [
      {
        q: 'Will installing new sockets mean a lot of mess?',
        a: 'Most additions are done with minimal chasing, and we use dust sheets and a vacuum as we go. Any making good is discussed before work starts.',
      },
      {
        q: 'Do I need to empty the room?',
        a: 'Clearing the immediate work area is helpful but not essential. We will move small furniture and cover what stays in place.',
      },
      {
        q: 'Can you work around a renovation schedule?',
        a: 'Yes. Installation work is often phased around plastering, kitchens and flooring so cabling is in place at the right moment.',
      },
    ],
    related: ['electrical-repairs', 'lighting-installation', 'fuse-board-upgrades'],
    meta: {
      title: 'Electrical Installation in Manchester | SparkPro Electrical Services',
      description:
        'Socket additions, new circuits, extensions and rewires planned and installed neatly. Explore SparkPro Electrical Services electrical installation support in Manchester.',
    },
  },
  {
    slug: 'electrical-repairs',
    title: 'Electrical Repairs',
    tagline: 'Faults found, fixed and explained',
    icon: Wrench,
    image: '/images/service-repairs.jpg',
    imageAlt:
      'Electrician kneeling to repair a wall socket with a multimeter in a warm-lit living room',
    short:
      'Diagnosing and repairing faulty sockets, switches, lights and circuits without guesswork.',
    intro:
      'A socket that buzzes, a switch that only works now and then, or lights that flicker — small electrical faults rarely fix themselves. We trace the actual cause rather than swapping parts and hoping.',
    overview: [
      'Fault finding is methodical work. We start with a conversation about when the problem appears, then test the circuit in stages to narrow down where the fault sits: a single accessory, a damaged cable run, or a shared circuit issue.',
      'Once the cause is clear, we explain it in plain language and give you options — a targeted repair, a small upgrade to prevent the fault returning, or a longer-term recommendation if the wiring itself is ageing.',
      'Repairs are carried out safely with the circuit isolated, tested and confirmed working before we clear up. If a part needs ordering, we will tell you honestly rather than leave the job half finished.',
    ],
    situations: [
      {
        title: 'Dead sockets or tripping breakers',
        text: 'A circuit that trips repeatedly usually points to a specific fault rather than a general electrical problem.',
      },
      {
        title: 'Flickering or non-working lights',
        text: 'Loose connections, tired fittings and incompatible dimmer switches are all common culprits.',
      },
      {
        title: 'Damaged accessories',
        text: 'Cracked sockets, scorched switches and damaged faceplates should be replaced rather than ignored.',
      },
      {
        title: 'Buzzing or warm fittings',
        text: 'Any buzzing, heat or burning smell at a fitting needs prompt attention and isolation.',
      },
    ],
    benefits: [
      'Faults traced to the cause, not just the symptom',
      'Straightforward explanation before any repair goes ahead',
      'Safe isolation and re-testing on every visit',
      'Option to replace tired accessories with matching finishes',
      'Honest advice when a repair is not the right answer',
    ],
    process: [
      { title: 'Describe the fault', text: 'Tell us what happens and when, plus any recent changes in the property.' },
      { title: 'Testing', text: 'Circuits are isolated and tested in stages to locate the fault.' },
      { title: 'Repair', text: 'The faulty accessory or section of cable is repaired or replaced.' },
      { title: 'Confirm and explain', text: 'We re-test, confirm everything works and explain what caused it.' },
    ],
    faqs: [
      {
        q: 'Can you repair a fault caused by another installer?',
        a: 'Yes. We regularly pick up unfinished or poorly executed work and will explain what needs correcting.',
      },
      {
        q: 'What should I do if a socket is buzzing?',
        a: 'Stop using it and isolate the circuit at the consumer unit. Buzzing usually indicates a loose connection that can heat up.',
      },
      {
        q: 'Do you carry common parts?',
        a: 'Standard sockets, switches and fittings are usually available same day. Less common items may need a short wait.',
      },
    ],
    related: ['electrical-installation', 'electrical-inspection-testing', 'emergency-electrical-services'],
    meta: {
      title: 'Electrical Repairs in Manchester | SparkPro Electrical Services',
      description:
        'Fault finding and repair for sockets, switches, lighting and circuits. Explore SparkPro Electrical Services repair support in Manchester.',
    },
  },
  {
    slug: 'lighting-installation',
    title: 'Lighting Installation',
    tagline: 'Considered lighting for every room',
    icon: Lightbulb,
    image: '/images/service-lighting.jpg',
    imageAlt:
      'Warm LED pendant and recessed ceiling lights installed in a modern living room',
    short:
      'Indoor and outdoor lighting designed around the room, the mood and the way you live.',
    intro:
      'Good lighting is more than one bright fitting in the middle of a ceiling. Layered lighting — task, ambient and accent — completely changes how a room feels and how usable it is after dark.',
    overview: [
      'We start by understanding the space: where you read, cook, work or eat, and where you want light to feel soft rather than sharp. From there we suggest a mix of dimmable downlights, pendants, wall lights and LED strip where it suits.',
      'Installation covers everything from swapping a single fitting to wiring a full room plan with multiple switching points. Dimmers are checked for compatibility so you do not get flicker or buzz after the job is complete.',
      'Outdoor lighting is planned with weather rating and positioning in mind — pathway lights that guide without glare, security fittings that switch on when needed, and garden lighting that survives a Manchester winter.',
    ],
    situations: [
      {
        title: 'Kitchen and bathroom upgrades',
        text: 'Task lighting over worktops, mirror lights and moisture-rated fittings for wet areas.',
      },
      {
        title: 'Replacing halogen downlights',
        text: 'Upgrading to LED reduces running costs and gives a much better quality of light.',
      },
      {
        title: 'Feature and accent lighting',
        text: 'Wall washers, picture lights and LED strip for alcoves, staircases and shelving.',
      },
      {
        title: 'Garden and exterior lighting',
        text: 'Pathway, decking and security lighting with the right IP rating for the location.',
      },
    ],
    benefits: [
      'Room-by-room lighting plan before fittings are chosen',
      'Dimming compatibility checked to avoid flicker and buzz',
      'Energy-efficient LED options explained with realistic running costs',
      'Neat cable routes with minimal visible disruption',
      'Exterior fittings specified for weather rating and location',
    ],
    process: [
      { title: 'Lighting brief', text: 'We walk the space with you and discuss mood, tasks and any existing wiring.' },
      { title: 'Fitting plan', text: 'Positions, switching and dimming are agreed, with a clear quote.' },
      { title: 'Install', text: 'Fittings are installed, aligned and tested room by room.' },
      { title: 'Fine-tune', text: 'We adjust angles, dimming levels and switching so it feels right.' },
    ],
    faqs: [
      {
        q: 'Can I keep my existing fittings and add more?',
        a: 'Often yes. We will check the existing wiring and switching to make sure the additions work together properly.',
      },
      {
        q: 'Why do some dimmable LEDs flicker?',
        a: 'It is usually an incompatible dimmer switch or lamp combination. We check compatibility before installation to avoid it.',
      },
      {
        q: 'Do you fit customer-supplied fittings?',
        a: 'We can, once we have confirmed the fitting is suitable for the location and circuit.',
      },
    ],
    related: ['electrical-installation', 'electrical-repairs', 'fuse-board-upgrades'],
    meta: {
      title: 'Lighting Installation in Manchester | SparkPro Electrical Services',
      description:
        'Indoor, outdoor and feature lighting installation with dimming and LED upgrades. Explore SparkPro Electrical Services lighting support in Manchester.',
    },
  },
  {
    slug: 'fuse-board-upgrades',
    title: 'Fuse Board Upgrades',
    tagline: 'Safer circuits, clearer protection',
    icon: CircuitBoard,
    image: '/images/service-fuseboard.jpg',
    imageAlt:
      'New white consumer unit with labelled circuit breakers being fitted in a utility room',
    short:
      'Replacing old wiring fuses with modern consumer units and correctly rated protection.',
    intro:
      'An old fuse board with rewireable fuses and no residual current protection is the most common safety weak point in older properties. Upgrading it makes the whole installation easier to protect, test and maintain.',
    overview: [
      'A modern consumer unit does two jobs: it protects people from electric shock through residual current devices, and it protects the wiring from overload and short circuits through correctly rated circuit breakers.',
      'We survey the existing circuits first, because a board upgrade only makes sense if the wiring behind it is sound. If test results show a circuit is not safe, we will tell you before any work starts rather than after.',
      'The finished unit is clearly labelled, with every way identified so the right circuit can be isolated quickly in an emergency. We then walk you through the layout and leave simple instructions.',
    ],
    situations: [
      {
        title: 'Old fuse boards with ceramic fuses',
        text: 'Rewireable fuses offer limited protection and make isolating a single circuit difficult.',
      },
      {
        title: 'No RCD protection',
        text: 'Circuits without residual current protection leave less margin for error with damaged cables and outdoor equipment.',
      },
      {
        title: 'Buying or letting a property',
        text: 'An outdated board is often the first thing raised in a survey or a landlord safety check.',
      },
      {
        title: 'Adding a new circuit',
        text: 'Extra capacity and spare ways are often needed for extensions, EV charging points or garden supplies.',
      },
    ],
    benefits: [
      'Modern circuit breakers with clear, labelled ways',
      'Residual current protection for relevant circuits',
      'Circuits tested before any board change goes ahead',
      'Clear isolation guide left with you',
      'Spare capacity planned for future additions',
    ],
    process: [
      { title: 'Survey and test', text: 'Existing circuits are tested to confirm they are suitable for a new board.' },
      { title: 'Agree the spec', text: 'Board size, ways, protection type and any remedials are explained and quoted.' },
      { title: 'Board change', text: 'Supply is isolated and the new consumer unit is fitted and labelled.' },
      { title: 'Test and certify', text: 'Every circuit is tested and results are recorded and explained.' },
    ],
    faqs: [
      {
        q: 'Will the power be off all day?',
        a: 'A board change usually means several hours without power. We plan the timing with you and can often stage the work.',
      },
      {
        q: 'Does a new board always fix old wiring problems?',
        a: 'No. A board upgrade protects what is already there — if testing reveals unsafe wiring, that needs addressing separately.',
      },
      {
        q: 'Can I add circuits later?',
        a: 'We plan spare ways into the new unit so future additions are straightforward.',
      },
    ],
    related: ['electrical-inspection-testing', 'electrical-installation', 'emergency-electrical-services'],
    meta: {
      title: 'Fuse Board Upgrades in Manchester | SparkPro Electrical Services',
      description:
        'Consumer unit upgrades with modern circuit breakers and residual current protection. Explore SparkPro Electrical Services fuse board support in Manchester.',
    },
  },
  {
    slug: 'electrical-inspection-testing',
    title: 'Electrical Inspection & Testing',
    tagline: 'Know the real condition of your wiring',
    icon: ClipboardCheck,
    image: '/images/service-inspection.jpg',
    imageAlt:
      'Electrician testing a distribution board with a multimeter and test certificate beside it',
    short:
      'Condition reports and periodic testing that show exactly where your installation stands.',
    intro:
      'Testing turns assumptions into facts. An inspection looks at the visible condition of the installation, and the test results show how the circuits perform under load — including the issues that are invisible from the outside.',
    overview: [
      'An inspection usually starts with the consumer unit and works outwards: accessories, cable routes, earthing, bonding and the condition of anything in a damp or high-use area. Every observation is recorded rather than remembered.',
      'Testing is carried out circuit by circuit, with the results written into a clear report. Findings are grouped by urgency so you know what needs attention now, what can be planned, and what is purely observational.',
      'Reports are written for people, not just electricians. If you are a homeowner, a landlord or a property manager, you get a plain summary alongside the technical detail.',
    ],
    situations: [
      {
        title: 'Buying or selling a property',
        text: 'Understand the installation before you commit, and budget for anything that needs attention.',
      },
      {
        title: 'Landlord safety checks',
        text: 'Regular inspection keeps rented properties documented and reduces the risk of surprise faults.',
      },
      {
        title: 'After a fault or flood',
        text: 'Testing confirms whether circuits are safe to return to service after water damage or a fault.',
      },
      {
        title: 'Aged installations',
        text: 'Properties rewired decades ago benefit from a condition check before any new work is added.',
      },
    ],
    benefits: [
      'Circuit-by-circuit testing with recorded results',
      'Findings sorted into priority levels you can act on',
      'Plain-English summary alongside technical detail',
      'Clear photographs of anything that needs attention',
      'Practical next-step recommendations, not a sales pitch',
    ],
    process: [
      { title: 'Agree the scope', text: 'We confirm what is being inspected and whether access to every area is needed.' },
      { title: 'Visual inspection', text: 'Accessories, cabling, earthing and the consumer unit are checked.' },
      { title: 'Live testing', text: 'Circuits are tested and results recorded against expected values.' },
      { title: 'Report', text: 'You receive a written report with prioritised recommendations.' },
    ],
    faqs: [
      {
        q: 'How long does an inspection take?',
        a: 'A typical home takes a few hours. Larger or heavily extended properties take longer because each circuit is tested separately.',
      },
      {
        q: 'Will the power be off during testing?',
        a: 'Some tests require the supply to be isolated briefly. We plan this with you, especially if anyone works from home.',
      },
      {
        q: 'Do I have to fix everything in the report?',
        a: 'The report is advisory. It tells you what is urgent and what can be planned — the decision is yours.',
      },
    ],
    related: ['fuse-board-upgrades', 'electrical-repairs', 'electrical-installation'],
    meta: {
      title: 'Electrical Inspection & Testing in Manchester | SparkPro Electrical Services',
      description:
        'Condition reports, periodic inspection and circuit testing with clear written findings. Explore SparkPro Electrical Services testing support in Manchester.',
    },
  },
  {
    slug: 'emergency-electrical-services',
    title: 'Emergency Electrical Services',
    tagline: 'When the power goes, we pick up',
    icon: Siren,
    image: '/images/service-emergency.jpg',
    imageAlt:
      'Electrician with a head torch arriving at a home at dusk to restore power',
    short:
      'Urgent help for power loss, tripping circuits, burning smells and exposed wiring.',
    intro:
      'Some electrical problems cannot wait for a convenient appointment. A total loss of power, a burning smell or a sparking socket needs a calm, quick response and a clear decision about what is safe to use.',
    overview: [
      'Emergency work is about making the property safe first and diagnosing second. We isolate anything that is unsafe, identify whether the problem is inside the property or on the supply side, and give you an honest view of what can be restored immediately.',
      'If a repair cannot be completed on the first visit, we make the installation safe and give you a clear plan for the follow-up, including which circuits must stay off in the meantime.',
      'This page describes the emergency support offered by this concept project. It is illustrative content for a prototype website, not a live dispatch service.',
    ],
    situations: [
      {
        title: 'Total power loss',
        text: 'When the whole property is dark, the cause may be a tripped main switch, a supply issue or a fault on a circuit.',
      },
      {
        title: 'Repeated tripping',
        text: 'A breaker that will not stay on points to a specific fault that needs isolating to restore the rest of the property.',
      },
      {
        title: 'Burning smell or scorch marks',
        text: 'Isolate the circuit and treat this as urgent — heat at an accessory is a serious warning sign.',
      },
      {
        title: 'Exposed or damaged wiring',
        text: 'Cable damaged by building work, rodents or water should be made safe quickly.',
      },
    ],
    benefits: [
      'Priority response for genuinely urgent problems',
      'Safety-first approach with clear isolation',
      'Honest assessment of what can be restored the same day',
      'Straightforward next steps if parts are required',
      'Support for both residential and small commercial properties',
    ],
    process: [
      { title: 'Call and describe', text: 'Tell us what has happened and whether anything is sparking, hot or smoking.' },
      { title: 'Make safe', text: 'The affected circuit is isolated so the rest of the property can stay usable.' },
      { title: 'Diagnose', text: 'We trace the fault and confirm what is required to repair it.' },
      { title: 'Restore or plan', text: 'Power is restored where possible, otherwise a clear follow-up is agreed.' },
    ],
    faqs: [
      {
        q: 'What should I do before you arrive?',
        a: 'If anything is smoking, hot or sparking, isolate the circuit at the consumer unit and keep people away from it.',
      },
      {
        q: 'Can you restore part of the power?',
        a: 'Often yes. Isolating a single faulty circuit usually allows the rest of the property to stay on safely.',
      },
      {
        q: 'Is this a real emergency call-out service?',
        a: 'No. This is a concept project prototype built for portfolio purposes; the content is illustrative only.',
      },
    ],
    related: ['electrical-repairs', 'fuse-board-upgrades', 'electrical-inspection-testing'],
    meta: {
      title: 'Emergency Electrical Services in Manchester | SparkPro Electrical Services',
      description:
        'Urgent electrical support for power loss, tripping circuits, burning smells and damaged wiring. Explore SparkPro Electrical Services emergency content.',
    },
  },
]

export const getServiceBySlug = (slug) => services.find((service) => service.slug === slug)
