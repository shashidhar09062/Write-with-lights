export interface CourseModule {
  title: string;
  topics: string[];
}

export interface CourseFAQ {
  question: string;
  answer: string;
}

export interface Course {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  /** AI-generated (or placeholder) illustration path served from /public. */
  image: string;
  whoShouldJoin: string[];
  outcomes: string[];
  modules: CourseModule[];
  activities: string[];
  learningMode: string;
  duration: string;
  fees: string;
  faqs: CourseFAQ[];
  enquiryType: string;
}

export const courses: Course[] = [
  {
    slug: "photography-fundamentals",
    title: "Photography Fundamentals",
    tagline: "The essential visual language of light, exposure and composition.",
    description:
      "A foundational course for anyone beginning their photography journey — covering exposure, light, composition and the practical craft of seeing and capturing images with intention.",
    image: "/photos/academy/Photography Workshop in a Warm Studio-1.webp",
    whoShouldJoin: [
      "Beginners picking up a camera for the first time.",
      "Photographers preparing for professional work.",
      "Creative storytellers who want stronger visual foundations.",
    ],
    outcomes: [
      "Confidently control exposure, focus and depth of field.",
      "Read and shape light in any environment.",
      "Compose images with intention and restraint.",
      "Build a reliable camera and workflow foundation.",
    ],
    modules: [
      {
        title: "The Exposure Triangle",
        topics: ["Aperture", "Shutter speed", "ISO", "Metering and exposure compensation"],
      },
      {
        title: "Light and White Balance",
        topics: ["Quality, direction and colour of light", "White balance fundamentals", "Working with natural and artificial light"],
      },
      {
        title: "Composition and Framing",
        topics: ["Composition rules and when to break them", "Perspective and negative space", "Portrait and landscape framing"],
      },
      {
        title: "Focus and Depth of Field",
        topics: ["Autofocus modes", "Single, continuous and manual focus", "Depth of field control"],
      },
      {
        title: "Camera and Workflow Foundations",
        topics: ["Camera modes and controls", "File management and culling", "Basic editing workflow"],
      },
    ],
    activities: [
      "Guided camera walkthroughs.",
      "Short practical exercises with feedback.",
      "Image review sessions focused on fundamentals.",
    ],
    learningMode: "Practical online learning sessions.",
    duration: "To be announced",
    fees: "To be announced",
    enquiryType: "academy",
    faqs: [
      {
        question: "Do I need a DSLR or interchangeable lens camera to begin?",
        answer:
          "A camera with manual controls is recommended. Full-frame and APS-C interchangeable lens cameras are suitable; smartphone photography fundamentals can also be covered as a starting point.",
      },
      {
        question: "How are the sessions delivered?",
        answer:
          "Course schedules, session format and access details will be shared directly by the academy team. Details are not yet confirmed.",
      },
    ],
  },
  {
    slug: "wedding-photography",
    title: "Wedding Photography",
    tagline: "Capture the story of your wedding with confidence and artistry.",
    description:
      "Wedding photography education for couples, photographers and storytellers covering coverage planning, lighting, storytelling and the craft of documenting weddings with sensitivity and style.",
    image: "/photos/academy/Golden Hour Photography Workshop-3.webp",
    whoShouldJoin: [
      "Couples preparing for their wedding coverage.",
      "Amateur photographers who want wedding-level guidance.",
      "Photographers developing wedding storytelling skills.",
    ],
    outcomes: [
      "Plan coverage for key moments of a wedding.",
      "Approach ceremonies and portraits with preparation.",
      "Build a coherent wedding photography style.",
      "Coordinate light, timing and storytelling on the day.",
    ],
    modules: [
      {
        title: "Wedding Coverage Planning",
        topics: ["Timeline and shot list creation", "Key moments and priority shots", "Coordination with other vendors"],
      },
      {
        title: "Lighting for Weddings",
        topics: ["Natural light windows", "Off-camera flash and continuous light", "Low-light celebration photography"],
      },
      {
        title: "Portrait Storytelling",
        topics: ["Bride, groom and couple portraits", "Posing without tension", "Editorial portrait techniques"],
      },
      {
        title: "Day-of Workflow",
        topics: ["Shot priorities", "Backup and delivery workflow", "Quick edits and album curation"],
      },
    ],
    activities: [
      "Wedding coverage scenario rehearsals.",
      "Portrait posing and lighting practice.",
      "Editorial album planning sessions.",
    ],
    learningMode: "Practical online learning sessions.",
    duration: "To be announced",
    fees: "To be announced",
    enquiryType: "academy",
    faqs: [
      {
        question: "Is this course suitable for beginner photographers?",
        answer:
          "The course begins with foundational concepts and can be adapted for photographers at different levels. Final cohort structure is to be confirmed.",
      },
      {
        question: "Will I receive a certificate?",
        answer:
          "Certificates, schedules and instructor qualifications are not yet announced and have not been claimed here.",
      },
    ],
  },
  {
    slug: "videography-cinematography",
    title: "Videography and Cinematography",
    tagline: "Cinema-grade capture for stories that move.",
    description:
      "Training for wedding and event videography — camera fundamentals, storytelling through motion, framing for video and planning shoots that capture emotion.",
    image: "/photos/academy/Cinematic Studio Portrait Workshop-2.webp",
    whoShouldJoin: [
      "Couples adding film to their wedding story.",
      "Photographers moving into moving images.",
      "Creators covering events and celebrations.",
    ],
    outcomes: [
      "Capture stable, cinematic video in varied light.",
      "Frame and move the camera with storytelling intent.",
      "Plan simple shoots with audio and lighting needs in mind.",
      "Understand basic exposure and codec considerations.",
    ],
    modules: [
      {
        title: "Video Camera Fundamentals",
        topics: ["Camera movement basics", "Framing for video", "Exposure and stabilisation"],
      },
      {
        title: "Storytelling Through Motion",
        topics: ["Shot types for narrative", "Coverage planning", "Emotion and pacing"],
      },
      {
        title: "Audio and Lighting for Video",
        topics: ["On-camera and ambient audio", "Lighting support for video", "Location planning"],
      },
    ],
    activities: [
      "Hands-on camera movement drills.",
      "Short video storytelling exercises.",
    ],
    learningMode: "Practical online learning sessions.",
    duration: "To be announced",
    fees: "To be announced",
    enquiryType: "academy",
    faqs: [
      {
        question: "Do I need a cinema camera to start?",
        answer:
          "Camera and lens recommendations will be shared as part of the course. Practical guidance will focus on widely accessible equipment.",
      },
    ],
  },
  {
    slug: "studio-photography-lighting",
    title: "Studio Photography and Lighting",
    tagline: "Studio control: light, modifiers and repeatable setups.",
    description:
      "Studio photography and lighting techniques — from basic continuous light setups to controlled artificial light for portraits, product and editorial work.",
    image: "/photos/academy/Cinematic Studio Portrait Workshop-2.webp",
    whoShouldJoin: [
      "Photographers building studio practices.",
      "Wedding and portrait photographers adding studio coverage.",
      "Creative professionals needing controlled light.",
    ],
    outcomes: [
      "Set up safe, repeatable studio lighting.",
      "Shape light for portraits and products.",
      "Balance flash, continuous light and ambient light.",
      "Create consistent studio looks.",
    ],
    modules: [
      {
        title: "Studio Setup and Safety",
        topics: ["Space planning", "Light placement basics", "Safety with electrical equipment"],
      },
      {
        title: "Light Shaping",
        topics: ["Modifiers and soft sources", "Direction and quality of light", "Background control"],
      },
      {
        title: "Controlled Light for Portraits",
        topics: ["Key, fill and rim light", "Light ratios and exposure", "Styling support"],
      },
    ],
    activities: [
      "Live studio setup demonstrations.",
      "Controlled lighting practice sessions.",
    ],
    learningMode: "Practical online learning sessions.",
    duration: "To be announced",
    fees: "To be announced",
    enquiryType: "academy",
    faqs: [
      {
        question: "Do I need studio lighting equipment to join?",
        answer:
          "Guidance will cover both available and additional equipment. Participants are encouraged to bring or plan access to suitable lighting tools.",
      },
    ],
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    tagline: "Story editing for moving images from shoot to final cut.",
    description:
      "Practical video editing training covering ingest, rough cut, colour-aware finishing and delivery for wedding films and creative video projects.",
    image: "/photos/academy/Golden Hour Photography Workshop-3.webp",
    whoShouldJoin: [
      "Wedding videographers and editors.",
      "Photographers adding editing to their service.",
      "Creators finishing their own footage.",
    ],
    outcomes: [
      "Organise footage and plan a cut.",
      "Create rhythm and pacing in a edit.",
      "Apply basic correction and finishing.",
      "Deliver final files responsibly.",
    ],
    modules: [
      {
        title: "Ingest and Rough Cut",
        topics: ["Media management", "Assembly and rough cut", "Audio cleanup basics"],
      },
      {
        title: "Cutting and Pacing",
        topics: ["Story structure", "Music and sound design basics", "Continuity and flow"],
      },
      {
        title: "Finishing and Delivery",
        topics: ["Colour correction basics", "Export settings", "Delivery and backup"],
      },
    ],
    activities: [
      "Edit scenario sessions with instructor feedback.",
      "Short-form and long-form cut exercises.",
    ],
    learningMode: "Practical online learning sessions.",
    duration: "To be announced",
    fees: "To be announced",
    enquiryType: "academy",
    faqs: [
      {
        question: "Which editing software is covered?",
        answer: "Software recommendations and workflows will be shared as part of course delivery.",
      },
    ],
  },
  {
    slug: "colour-grading",
    title: "Colour Grading",
    tagline: "Grade emotion into every frame.",
    description:
      "Colour grading education for photographers and videographers — understanding colour science, creative looks and finishing for a consistent visual signature.",
    image: "/photos/academy/Cinematic Studio Portrait Workshop-2.webp",
    whoShouldJoin: [
      "Photographers and videographers wanting a signature grade.",
      "Editors expanding into creative colour work.",
      "Studios building a cohesive visual identity.",
    ],
    outcomes: [
      "Understand colour theory and measurement.",
      "Create consistent creative looks.",
      "Grade footage with intent and restraint.",
      "Apply finishing discipline to deliverables.",
    ],
    modules: [
      {
        title: "Colour Science",
        topics: ["Colour spaces and profiles", "White balance and colour casts", "Measurement tools"],
      },
      {
        title: "Creative Looks",
        topics: ["Base grades", "Cinematic looks", "Brand-consistent finishes"],
      },
      {
        title: "Finishing",
        topics: ["Look development", "Skin tone and exposure balance", "Export and review"],
      },
    ],
    activities: [
      "Look development exercises.",
      "Before/after grade reviews.",
    ],
    learningMode: "Practical online learning sessions.",
    duration: "To be announced",
    fees: "To be announced",
    enquiryType: "academy",
    faqs: [
      {
        question: "Do I need paid software for colour grading training?",
        answer: "Software options and access will be shared during course communication.",
      },
    ],
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

export function getCourseImage(slug: string): string {
  const course = getCourseBySlug(slug);
  return course ? course.image : "/photos/academy/Photography Workshop in a Warm Studio-1.webp";
}
