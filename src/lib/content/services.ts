import type { Metadata } from "next";
import { clinicianCredentials, company } from "@/lib/content/company";
import { faqCategories, type FaqItem } from "@/lib/content/faq";

export type ServiceCategory = "omhc" | "prp" | "medication";

export type ServicePageContent = {
  slug: string;
  title: string;
  category: ServiceCategory;
  /** One sentence, used on the services list and in search results. */
  summary: string;
  /** Page headline when it says more than the title. */
  heroTitle?: string;
  heroText: string;
  heroImage: string;
  heroImageAlt: string;
  /** Browser tab and search result title, when different from the title. */
  metaTitle?: string;
  introTitle: string;
  body: string[];
  topics?: { label: string; href: string }[];
  facts: { label: string; value: string }[];
  bullets?: string[];
  steps: { title: string; text: string }[];
  /** Main button, when the service does not start with an appointment request. */
  cta?: { label: string; href: string };
  /** Shows the clinicians with a photo whose own profile matches. */
  therapists?: RegExp;
  compare?: {
    title: string;
    text: string;
    columns: string[];
    rows: { label: string; values: string[] }[];
    link: { label: string; href: string };
  };
  faq: FaqItem[];
  relatedLink?: { label: string; href: string };
};

export const programs = [
  {
    key: "omhc",
    title: "Outpatient Mental Health Clinic (OMHC)",
    description:
      "Individual, family, and group therapy for children, adolescents, and adults dealing with anxiety, depression, trauma, grief, and relationship, school, or work challenges.",
  },
  {
    key: "prp",
    title: "Psychiatric Rehabilitation Program (PRP)",
    description:
      "Hands-on rehabilitation counseling that builds independent living, self-care, and community-integration skills for clients who need support beyond standard therapy. A clinician referral is required.",
  },
  {
    key: "medication",
    title: "Medication Management",
    description:
      "Psychiatric evaluations and ongoing medication management provided by licensed Psychiatric Nurse Practitioners, in person or via telehealth.",
  },
] as const;

// ---------- shared pieces ----------

// Answers shared with /faq come from there, so the pages cannot disagree.
function fromFaq(question: string): FaqItem {
  const item = faqCategories.flatMap((c) => c.items).find((i) => i.question === question);
  if (!item) throw new Error(`No FAQ item: ${question}`);
  return item;
}

const INSURANCE = fromFaq("What insurance do you accept?");
const NO_MEDICAID = fromFaq("What if I don't have Medicaid?");
const REFERRAL = fromFaq("Do I need a referral from my doctor to be seen?");
const TELEHEALTH = fromFaq("Do you offer telehealth?");
const BILLING = fromFaq("Do you handle billing paperwork for me?");

const HOURS = { label: "Hours", value: company.hours };
const COST = { label: "Cost", value: "No cost to eligible Maryland Medicaid clients" };
const LICENSES = { label: "Therapist licenses", value: clinicianCredentials.join(", ") };
const IN_PERSON_OR_TELEHEALTH = "In person or by telehealth";

const REACH_OUT = {
  title: "Reach out",
  text: `Call ${company.phone} or request an appointment online. We confirm your Maryland Medicaid coverage with you.`,
};
const TALK = {
  title: "Talk with a clinician",
  text: "A licensed clinician asks what is going on, about your history, and what you want from care. You can ask questions at any time.",
};
const PLAN = {
  title: "Make a plan together",
  text: "You and your clinician set goals that matter to you. The plan is reviewed as things change.",
};

const THERAPY_TYPES = {
  title: "Which kind of therapy fits?",
  text: "You do not have to decide before you call. A clinician can help you choose, and your plan can include more than one.",
  columns: ["Individual", "Family", "Group"],
  rows: [
    { label: "Who is there", values: ["You and a therapist", "You, family members, and a therapist", "People facing similar challenges, with a guide"] },
    { label: "Good for", values: ["Working on your own goals", "Communication and conflict at home", "Feeling less alone and building coping skills"] },
  ],
  link: { label: "Help me find the right service", href: "/find-your-service" },
};

const EVALUATION_STEP = {
  title: "Have your evaluation",
  text: "We go over your medical and psychiatric history and do a mental status exam. Lab work may be needed for some medications.",
};
const FOLLOW_UP_STEP = {
  title: "Follow up monthly",
  text: "If medication is part of your care, you meet monthly to check your progress and adjust treatment as needed.",
};

// ---------- the services ----------

export const services: ServicePageContent[] = [
  {
    slug: "individual-therapy",
    title: "Individual Therapy",
    category: "omhc",
    summary:
      "One-on-one therapy for children, adolescents, and adults working through anxiety, depression, trauma, grief, and life transitions.",
    metaTitle: "Individual Therapy in Baltimore, Laurel & Cockeysville, MD",
    heroTitle: "Individual therapy in Baltimore, Laurel and Cockeysville",
    heroText: "One-on-one support for children, teens, and adults, in person or by telehealth.",
    heroImage: "/images/live/individual-therapy.jpg",
    heroImageAlt: "A woman in an armchair talking with a therapist who is taking notes",
    introTitle: "A private place to talk it through",
    body: [
      "You meet one-on-one with a licensed therapist. You can come with a clear goal, or just a sense that something is not right.",
      "People come to us for anxiety, depression, trauma, grief, and big life changes. We can also bring in family or couples sessions when that fits your goals.",
    ],
    topics: [
      { label: "Anxiety", href: "/conditions/anxiety-treatment-maryland" },
      { label: "Depression", href: "/conditions/depression-treatment-maryland" },
      { label: "Trauma and PTSD", href: "/conditions/trauma-and-ptsd-treatment-maryland" },
      { label: "ADHD", href: "/conditions/adhd-evaluation-and-treatment-maryland" },
      { label: "Children and teens", href: "/conditions/child-and-teen-mental-health-care-maryland" },
      { label: "Adults 55 and older", href: "/conditions/older-adult-mental-health-care-maryland" },
    ],
    facts: [
      { label: "How we meet", value: IN_PERSON_OR_TELEHEALTH },
      HOURS,
      { label: "How often", value: "Usually weekly, more often when clinically appropriate" },
      COST,
      LICENSES,
    ],
    steps: [REACH_OUT, TALK, PLAN],
    therapists: /\bindividual\b/i,
    compare: {
      title: "Therapy or medication?",
      text: "We offer both. You do not have to know which one you need before you call.",
      columns: ["Individual therapy", "Medication management"],
      rows: [
        { label: "What it is", values: ["Talking one-on-one with a therapist", "An evaluation and ongoing medication care"] },
        { label: "Who you see", values: ["A licensed therapist", "A Psychiatric Nurse Practitioner"] },
        { label: "Medication", values: ["Not prescribed by your therapist", "Medication may be prescribed"] },
        { label: "How you meet", values: [IN_PERSON_OR_TELEHEALTH, IN_PERSON_OR_TELEHEALTH] },
      ],
      link: { label: "About medication management", href: "/services/medication-management" },
    },
    faq: [
      INSURANCE,
      NO_MEDICAID,
      REFERRAL,
      TELEHEALTH,
      {
        question: "Do you see children and teens?",
        answer:
          "Yes. We offer individual therapy for children, adolescents, and adults. Some therapists work with certain ages, so tell us the client's age when you call.",
      },
      {
        question: "How often are therapy sessions?",
        answer:
          "Sessions can be scheduled weekly, with more frequent sessions available when clinically appropriate. You and your clinician decide together.",
      },
    ],
  },
  {
    slug: "family-therapy",
    title: "Family Therapy",
    category: "omhc",
    summary:
      "Structured sessions that help family members improve communication and resolve conflict together.",
    metaTitle: "Family Therapy in Baltimore, Laurel & Cockeysville, MD",
    heroTitle: "Family therapy in Baltimore, Laurel and Cockeysville",
    heroText: "Sessions that help your family talk, listen, and work through conflict together.",
    heroImage: "/images/live/services-intro.webp",
    heroImageAlt: "A smiling father holding his laughing child outdoors",
    introTitle: "Help for the whole family",
    body: [
      "Family therapy helps family members communicate better and resolve conflict. Some sessions include the whole family. Others include only the people who matter most to the client's goals.",
      "Your therapist shapes each session around your family and the goals in the client's Individualized Treatment Plan.",
    ],
    topics: [
      { label: "Children and teens", href: "/conditions/child-and-teen-mental-health-care-maryland" },
      { label: "ADHD", href: "/conditions/adhd-evaluation-and-treatment-maryland" },
      { label: "Trauma and PTSD", href: "/conditions/trauma-and-ptsd-treatment-maryland" },
    ],
    facts: [
      { label: "Who comes", value: "The whole family, or the members who fit the client's goals" },
      { label: "How we meet", value: IN_PERSON_OR_TELEHEALTH },
      HOURS,
      COST,
      LICENSES,
    ],
    steps: [REACH_OUT, TALK, PLAN],
    therapists: /\bfamily\b.*\btherapy\b/i,
    compare: THERAPY_TYPES,
    faq: [
      {
        question: "Does everyone in the family have to come?",
        answer:
          "No. Depending on the situation, sessions may include the entire family or only the members whose participation is most relevant to the client's treatment goals.",
      },
      INSURANCE,
      NO_MEDICAID,
      REFERRAL,
      TELEHEALTH,
      BILLING,
    ],
  },
  {
    slug: "group-therapy",
    title: "Group Therapy",
    category: "omhc",
    summary:
      "Guided group sessions that connect clients with others facing similar challenges.",
    metaTitle: "Group Therapy in Baltimore, Laurel & Cockeysville, MD",
    heroTitle: "Group therapy in Baltimore, Laurel and Cockeysville",
    heroText: "Guided sessions with people who are facing some of the same things you are.",
    heroImage: "/images/bento-community-support.jpg",
    heroImageAlt: "A diverse group of people stacking hands together in support",
    introTitle: "You are not the only one",
    body: [
      "Our groups bring together clients with similar diagnoses, such as depression or anxiety.",
      "Working beside people with similar challenges can help you feel less alone. You also build coping skills in a supportive, guided setting.",
    ],
    topics: [
      { label: "Anxiety", href: "/conditions/anxiety-treatment-maryland" },
      { label: "Depression", href: "/conditions/depression-treatment-maryland" },
    ],
    facts: [
      { label: "Who comes", value: "Clients who share similar diagnoses, such as depression or anxiety" },
      HOURS,
      COST,
      LICENSES,
    ],
    steps: [REACH_OUT, TALK, PLAN],
    compare: THERAPY_TYPES,
    faq: [
      {
        question: "Who is in the group?",
        answer:
          "Clients who share similar diagnoses, such as depression or anxiety. A clinician guides each session.",
      },
      INSURANCE,
      NO_MEDICAID,
      REFERRAL,
      TELEHEALTH,
      BILLING,
    ],
  },
  {
    slug: "psychiatric-evaluation",
    title: "Psychiatric Evaluation",
    category: "medication",
    summary:
      "A comprehensive medical and psychiatric history plus mental status exam to guide treatment planning.",
    metaTitle: "Psychiatric Evaluation in Baltimore, Laurel & Cockeysville, MD",
    heroText: "A careful look at your history and how you are doing now, so your care starts in the right place.",
    heroImage: "/images/live/service-evaluation.webp",
    heroImageAlt: "A man on a couch talking with a clinician",
    introTitle: "The first step to medication care",
    body: [
      "Your evaluation covers your general medical and psychiatric history and a mental status exam. Depending on your medication needs, lab work may also be required.",
      "Every client in our Medication Management program starts here.",
    ],
    facts: [
      { label: "What it covers", value: "Medical history, psychiatric history, and a mental status exam" },
      { label: "Overseen by", value: `${company.medicalDirector.name}, ${company.medicalDirector.credentials}, ${company.medicalDirector.title}` },
      HOURS,
      COST,
    ],
    steps: [REACH_OUT, EVALUATION_STEP, FOLLOW_UP_STEP],
    faq: [
      {
        question: "Will I need lab work?",
        answer: "Maybe. It depends on your medication needs. Your provider will tell you if lab work is required.",
      },
      INSURANCE,
      NO_MEDICAID,
      REFERRAL,
    ],
    relatedLink: { label: "About medication management", href: "/services/medication-management" },
  },
  {
    slug: "medication-management",
    title: "Medication Management",
    category: "medication",
    summary:
      "Ongoing psychiatric medication management from licensed Psychiatric Nurse Practitioners.",
    metaTitle: "Medication Management in Baltimore, Laurel & Cockeysville",
    heroTitle: "Medication management in Baltimore, Laurel and Cockeysville",
    heroText: "Psychiatric medication care from licensed Psychiatric Nurse Practitioners.",
    heroImage: "/images/telehealth-video-call.jpg",
    heroImageAlt: "A person having a telehealth video call from home",
    introTitle: "Someone keeping track with you",
    body: [
      "A Psychiatric Nurse Practitioner works out your medication needs at your first evaluation. After that, you meet monthly to check your progress and adjust treatment as needed.",
      "Telehealth appointments are available Monday through Friday. In-person appointments are offered on select days each month at our Baltimore, Laurel, and Cockeysville offices.",
    ],
    topics: [
      { label: "Depression", href: "/conditions/depression-treatment-maryland" },
      { label: "Anxiety", href: "/conditions/anxiety-treatment-maryland" },
      { label: "ADHD", href: "/conditions/adhd-evaluation-and-treatment-maryland" },
      { label: "Medication side effects", href: "/medication-side-effects" },
    ],
    facts: [
      { label: "Who you see", value: "A Psychiatric Nurse Practitioner (CRNP-PMH)" },
      { label: "How often", value: "Monthly follow-up appointments" },
      { label: "Telehealth", value: company.hours },
      { label: "In person", value: "Select days each month at each office" },
      COST,
    ],
    steps: [REACH_OUT, EVALUATION_STEP, FOLLOW_UP_STEP],
    compare: {
      title: "Medication or therapy?",
      text: "We offer both. You do not have to know which one you need before you call.",
      columns: ["Medication management", "Individual therapy"],
      rows: [
        { label: "What it is", values: ["An evaluation and ongoing medication care", "Talking one-on-one with a therapist"] },
        { label: "Who you see", values: ["A Psychiatric Nurse Practitioner", "A licensed therapist"] },
        { label: "Medication", values: ["Medication may be prescribed", "Not prescribed by your therapist"] },
        { label: "How often", values: ["Monthly follow-ups", "Usually weekly"] },
      ],
      link: { label: "About individual therapy", href: "/services/individual-therapy" },
    },
    faq: [
      fromFaq("Does King Health Systems administer medication?"),
      {
        question: "Will I need lab work?",
        answer: "Maybe. It depends on your medication needs. Your provider will tell you if lab work is required.",
      },
      INSURANCE,
      NO_MEDICAID,
      REFERRAL,
      TELEHEALTH,
    ],
    relatedLink: { label: "About the psychiatric evaluation", href: "/services/psychiatric-evaluation" },
  },
  {
    slug: "psychosocial-assessment",
    title: "Psychosocial Assessment",
    category: "prp",
    summary:
      "An evaluation of a client's mental health, social status, and functional capacity within their community.",
    metaTitle: "Psychosocial Assessment in Baltimore, Laurel & Cockeysville",
    heroText: "A conversation about your mental health, your daily life, and the support you have.",
    heroImage: "/images/stock/stock-talk.jpg",
    heroImageAlt: "Two people sitting on the grass in a park, talking",
    introTitle: "Your needs and your strengths",
    body: [
      "A licensed clinical social worker or counselor looks at your mental health, your social situation, and how you manage day to day in your community.",
      "The assessment builds a full picture of your needs and strengths. We use it to set the goals in your Individualized Treatment Plan.",
    ],
    facts: [
      { label: "Who you see", value: "A licensed clinical social worker or counselor" },
      { label: "What comes next", value: "Your Individualized Treatment Plan" },
      HOURS,
      COST,
    ],
    steps: [
      REACH_OUT,
      { title: "Have your assessment", text: "You talk about your mental health, your social situation, and your daily life." },
      PLAN,
    ],
    faq: [INSURANCE, NO_MEDICAID, REFERRAL, BILLING],
    relatedLink: { label: "About the treatment plan", href: "/services/individualized-treatment-plan" },
  },
  {
    slug: "individualized-treatment-plan",
    title: "Individualized Treatment Plan",
    category: "prp",
    summary:
      "A comprehensive, personalized plan defining each client's goals, objectives, and the resources needed to reach them.",
    heroText: "Your goals, written down, with clear steps to reach them.",
    heroImage: "/images/stock/stock-journal.jpg",
    heroImageAlt: "Hands writing in a journal with a cup of coffee",
    introTitle: "A plan made for you",
    body: [
      "Every client has an Individualized Treatment Plan (ITP). It sets out your goals, the steps to reach them, the resources you need, and the people involved in your care.",
      "Goals may cover family relationships, education, substance use, health issues, and daily living skills. Each one is written to be achievable and measurable, so you can see your progress over time.",
    ],
    facts: [
      { label: "Who has one", value: "Every client" },
      { label: "What it includes", value: "Goals, objectives, resources, and the people involved in your care" },
      COST,
    ],
    steps: [REACH_OUT, TALK, PLAN],
    faq: [INSURANCE, NO_MEDICAID, REFERRAL, BILLING],
    relatedLink: { label: "About the assessment", href: "/services/psychosocial-assessment" },
  },
  {
    slug: "psychiatric-rehabilitation",
    title: "Psychiatric Rehabilitation Services (PRP)",
    category: "prp",
    summary:
      "Up to six visits a month with a Rehabilitation Counselor for clients who need support beyond standard therapy.",
    metaTitle: "Psychiatric Rehabilitation Program (PRP) in Baltimore, MD",
    heroTitle: "Psychiatric rehabilitation (PRP) in the Baltimore area",
    heroText: "Hands-on support with daily life, at our office, at home, or in your community.",
    heroImage: "/images/stock/stock-community.jpg",
    heroImageAlt: "A diverse group of friends laughing together outdoors",
    introTitle: "Support beyond therapy",
    body: [
      "PRP is for clients who need more than standard therapy alone. You get up to six visits a month with your own Rehabilitation Counselor.",
      "Your counselor helps you build and follow your Individualized Treatment Plan. We serve Baltimore City, Baltimore County, and Prince George's County.",
    ],
    topics: [
      {
        label: "Adult PRP eligibility and qualifying diagnoses",
        href: "/eligibility-and-payment#adult-prp-eligibility",
      },
    ],
    bullets: [
      "Crisis intervention",
      "Self-care skills",
      "Independent living skills",
      "Symptom management skills",
      "Referrals for mobility services",
      "Budgeting and money management coaching",
      "Help applying for entitlements",
      "Conflict resolution",
      "Anger management",
      "Social skills training",
      "Assistance maintaining a personal living space",
      "Referrals to housing",
      "Time management",
      "Assistance with hygiene and grooming skills",
    ],
    facts: [
      { label: "How to join", value: "A referral from the mental health clinician who treats you" },
      { label: "Visits", value: "Up to 6 a month" },
      { label: "Where", value: "Our office, your home, or in the community" },
      { label: "Counselor training", value: "Minimum 40 hours, high school diploma or equivalent" },
      HOURS,
      COST,
    ],
    steps: [
      { title: "Get a clinician referral", text: "Ask the mental health clinician who treats you to complete the PRP referral form and send the supporting clinical information." },
      { title: "We review the referral", text: "We look at your Medicaid eligibility, your clinical need, and the authorization PRP requires." },
      { title: "Start your visits", text: "Once PRP is authorized, you and your Rehabilitation Counselor work on the goals in your plan, one visit at a time." },
    ],
    cta: { label: "Make a PRP referral", href: "/referrals" },
    compare: {
      title: "PRP or therapy?",
      text: "They do different jobs. PRP adds support for clients who need more than therapy alone.",
      columns: ["PRP", "Individual therapy"],
      rows: [
        { label: "What it is", values: ["Hands-on help with daily living skills", "Talking one-on-one with a therapist"] },
        { label: "Who you see", values: ["A Rehabilitation Counselor", "A licensed therapist"] },
        { label: "Where", values: ["Office, home, or community", IN_PERSON_OR_TELEHEALTH] },
        { label: "How often", values: ["Up to 6 visits a month", "Usually weekly"] },
      ],
      link: { label: "About individual therapy", href: "/services/individual-therapy" },
    },
    faq: [
      {
        question: "Where do PRP visits happen?",
        answer:
          "In person at our office, in your home, or out in the community, across Baltimore City, Baltimore County, and Prince George's County.",
      },
      {
        question: "Is PRP for adults and children?",
        answer:
          "Yes. King Health Systems is licensed by the Maryland Department of Health as an adult and child psychiatric rehabilitation program.",
      },
      {
        question: "How do I join PRP?",
        answer: `A clinician referral is required. Ask your treating mental health clinician, someone who already has an established clinical relationship with you, to complete the PRP referral form. We review eligibility, clinical need, and authorization as part of the referral. Questions? Call ${company.phone}.`,
      },
      INSURANCE,
      NO_MEDICAID,
      BILLING,
    ],
    relatedLink: {
      label: "View PRP resources",
      href: "/services/psychiatric-rehabilitation/resources",
    },
  },
  {
    slug: "community-resource-linkages",
    title: "Linkages to Community Resources",
    category: "prp",
    summary:
      "Connecting clients to the community resources and support programs they need alongside clinical care.",
    heroText: "Help finding rides, housing, and other support alongside your care.",
    heroImage: "/images/stock/stock-walk.jpg",
    heroImageAlt: "A mother and son walking together on a sunny tree-lined path",
    introTitle: "Support outside our offices",
    body: [
      "Our therapists and counselors connect clients to community resources beyond our own programs, based on each client's goals.",
      "That can include medical assistance transportation, transitional housing, PRP services, and other social services.",
    ],
    facts: [
      { label: "Who helps", value: "Your therapist or counselor" },
      { label: "Examples", value: "Transportation, transitional housing, PRP, and social services" },
      HOURS,
    ],
    steps: [REACH_OUT, TALK, { title: "Get connected", text: "Your therapist or counselor links you to resources that fit your goals." }],
    faq: [fromFaq("Do you offer transportation assistance?"), INSURANCE, NO_MEDICAID, REFERRAL],
    relatedLink: { label: "See our resource list", href: "/resources" },
  },
];

/** Search result text: what it is, then the insurance answer people look for. */
export function serviceDescription(service: ServicePageContent): string {
  return `${service.summary} Maryland Medicaid accepted.`;
}

export function serviceMetadata(service: ServicePageContent): Metadata {
  return {
    alternates: { canonical: `/services/${service.slug}` },
    title: service.metaTitle ?? service.title,
    description: serviceDescription(service),
  };
}

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory) {
  return services.filter((s) => s.category === category);
}
