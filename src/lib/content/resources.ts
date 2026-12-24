export type ResourceItem = {
  name: string;
  /** Area and who it is for. */
  audience?: string;
  description: string;
  phone?: string;
  shelterPhone?: string;
  url: string;
};

export type ResourceCategory = {
  /** Also the section's anchor on /resources. */
  key: string;
  title: string;
  subtitle?: string;
  description: string;
  items: ResourceItem[];
};

// Same entries, wording, phone numbers and links as khsystems.org/resources (December 2026).
export const resourceCategories: ResourceCategory[] = [
  {
    key: "crisis-support",
    title: "Crisis Support",
    description: "Immediate support and local crisis services.",
    items: [
      {
        name: "CarePoint Response (formerly BCRI)",
        description: "Baltimore-area behavioral health crisis services. Contact 988 for immediate support.",
        phone: "988",
        url: "https://carepointresponse.org/get-help-now",
      },
      {
        name: "Grassroots Crisis Intervention",
        description: "Crisis counseling and support for individuals and families in Howard County and Central Maryland.",
        phone: "410-531-6677",
        url: "https://grassrootscrisis.org/contact-us/",
      },
    ],
  },
  {
    key: "mental-health-recovery",
    title: "Mental Health & Recovery",
    description: "Information, peer support, advocacy, and tools for recovery.",
    items: [
      {
        name: "Behavioral Health System Baltimore",
        description: "Local mental health and substance use resources for Baltimore City. This number is for general inquiries.",
        phone: "410-637-1900",
        url: "https://www.bhsbaltimore.org/find-help/",
      },
      {
        name: "NAMI Metropolitan Baltimore",
        description: "Mental health information, support groups, education, and referrals.",
        phone: "410-435-2600",
        url: "https://namibaltimore.org/get-help-now/",
      },
      {
        name: "NAMI Maryland",
        audience: "Maryland · Individuals and families",
        description: "Statewide mental health education, advocacy, and family support.",
        url: "https://namimd.org/",
      },
      {
        name: "Mental Health Association of Maryland",
        description: "Mental health information and resources for children, adults, and older adults.",
        url: "https://www.mhamd.org/",
      },
      {
        name: "Mental Health America",
        description: "Mental health education and recovery resources.",
        url: "https://mhanational.org/",
      },
      {
        name: "National Institute of Mental Health (NIMH)",
        description: "Information about mental health conditions, treatment, and research.",
        url: "https://www.nimh.nih.gov/",
      },
      {
        name: "On Our Own of Maryland",
        description: "Peer support, education, and advocacy.",
        url: "https://www.onourownmd.org/s/",
      },
      {
        name: "Wellness Recovery Action Plan (WRAP)",
        description: "Tools for developing a personal wellness and recovery plan.",
        url: "https://www.wellnessrecoveryactionplan.com/",
      },
      {
        name: "Depression and Bipolar Support Alliance (DBSA)",
        description: "Education and peer support for people living with depression and bipolar disorder.",
        url: "https://www.dbsalliance.org/",
      },
      {
        name: "American Foundation for Suicide Prevention — Maryland",
        description: "Suicide prevention education and support for people affected by suicide loss.",
        url: "https://afsp.org/chapter/maryland",
      },
      {
        name: "Survivors of Incest Anonymous",
        description: "Peer support meetings for adults recovering from childhood sexual abuse.",
        url: "https://siawso.org/meetings/",
      },
      {
        name: "Survivors of Suicide — Baltimore",
        description: "A support group for people who have lost a loved one to suicide.",
        url: "https://sosbaltimore.org/",
      },
    ],
  },
  {
    key: "youth-families",
    title: "Youth & Families",
    description: "Support for young people, families, and people experiencing domestic violence.",
    items: [
      {
        name: "Baltimore Child & Adolescent Crisis Response",
        description: "In Baltimore City, call 988 to access specialized mobile crisis response for children under 18.",
        phone: "988",
        url: "https://www.bhsbaltimore.org/find-help3/greater-baltimore-crisis-response-system/",
      },
      {
        name: "Maryland Youth Crisis Hotline",
        description: "Crisis support for young people and families.",
        phone: "1-800-422-0009",
        url: "https://www.mhamd.org/immediate-help/",
      },
      {
        name: "Family Crisis Center of Baltimore County",
        description: "Domestic violence support, advocacy, and emergency shelter. Crisis helpline shown below.",
        phone: "410-828-6390",
        shelterPhone: "410-285-7496",
        url: "https://www.familycrisiscenter.net/about-us/contact/",
      },
      {
        name: "Family Service Foundation",
        description: "Behavioral health and disability services, with an emphasis on people who are Deaf or Deaf-Blind. General inquiries shown below.",
        phone: "301-459-2121",
        url: "https://fsfinc.org/contact-us",
      },
      {
        name: "Maryland Coalition of Families",
        audience: "Maryland · Families and caregivers",
        description: "Free family peer support and help finding resources for families affected by mental health, substance use, or gambling challenges.",
        phone: "410-730-8267",
        url: "https://www.mdcoalition.org/",
      },
    ],
  },
  {
    key: "substance-use",
    title: "Substance Use & Gambling Support",
    description: "Treatment referrals, recovery groups, and harm reduction resources.",
    items: [
      {
        name: "SAMHSA National Helpline",
        description: "Free, confidential treatment referrals and information, available 24 hours a day.",
        phone: "1-800-662-4357",
        url: "https://www.samhsa.gov/find-help/helplines",
      },
      {
        name: "SMART Recovery",
        description: "Recovery support meetings and tools for addictive behaviors.",
        url: "https://smartrecovery.org/",
      },
      {
        name: "Maryland Center of Excellence on Problem Gambling",
        description: "Gambling support, treatment resources, and a helpline. Call or text 1-800-GAMBLER.",
        phone: "1-800-426-2537",
        url: "https://www.mdproblemgambling.com/",
      },
      {
        name: "Baltimore City Community Risk Reduction Services",
        description: "Harm reduction, syringe services, overdose prevention, and connections to care.",
        url: "https://health.baltimorecity.gov/hiv-std-services/community-risk-reduction",
      },
    ],
  },
  {
    key: "community-services",
    title: "Benefits & Community Services",
    description: "Help with food, benefits, public services, and essential documents.",
    items: [
      {
        name: "211 Maryland",
        description: "Find local resources for food, housing, utilities, and other essential needs.",
        phone: "211",
        url: "https://211md.org/",
      },
      {
        name: "Social Security Administration",
        description: "Social Security, disability benefits, Supplemental Security Income, and replacement cards.",
        url: "https://www.ssa.gov/",
      },
      {
        name: "Maryland SNAP",
        description: "Information about food assistance and how to apply.",
        url: "https://dhs.maryland.gov/supplemental-nutrition-assistance-program/",
      },
      {
        name: "Baltimore City Department of Social Services",
        description: "Local benefits, family services, and assistance programs.",
        url: "https://dhs.maryland.gov/local-offices/baltimore-city/",
      },
      {
        name: "Maryland Motor Vehicle Administration",
        description: "Driver licenses, identification cards, and vehicle services.",
        url: "https://mva.maryland.gov/",
      },
      {
        name: "VitalChek",
        description: "Order birth, death, marriage, and other vital records.",
        url: "https://www.vitalchek.com/v/",
      },
      {
        name: "Maryland Department of Health",
        description: "State health information and public health services.",
        url: "https://health.maryland.gov/Pages/Home.aspx",
      },
      {
        name: "Maryland HIV Information",
        description: "HIV information and testing resources.",
        phone: "1-800-638-6252",
        url: "https://health.maryland.gov/phpa/pages/aids-hiv.aspx",
      },
      {
        name: "Temporary Cash Assistance (TCA)",
        description: "Information about cash assistance for eligible families with dependent children and how to apply.",
        url: "https://dhs.maryland.gov/weathering-tough-times/temporary-cash-assistance/",
      },
      {
        name: "Temporary Disability Assistance Program (TDAP)",
        description: "Information about temporary cash assistance for eligible people with disabilities and how to apply.",
        url: "https://dhs.maryland.gov/weathering-tough-times/temporary-disability-assistance/",
      },
      {
        name: "Office of Home Energy Programs (OHEP)",
        description: "Help with utility bills, energy assistance applications, and local assistance offices.",
        url: "https://dhs.maryland.gov/office-of-home-energy-programs/",
      },
      {
        name: "Emergency Assistance to Families with Children (EAFC)",
        description: "Information about emergency assistance with rent, utilities, and other urgent needs for eligible families.",
        url: "https://dhs.maryland.gov/weathering-tough-times/emergency-assistance/",
      },
      {
        name: "Maryland Health Connection",
        description: "Compare health coverage, apply for Medicaid, and find help with enrollment.",
        url: "https://www.marylandhealthconnection.gov/",
      },
    ],
  },
  {
    key: "employment-reentry",
    title: "Employment & Reentry Support",
    description: "Help with job training, employment, independent living, and returning to the community after incarceration.",
    items: [
      {
        name: "Maryland Division of Rehabilitation Services (DORS)",
        audience: "Maryland · Job seekers with disabilities",
        description: "Support for people with disabilities to prepare for work, find a job, and stay employed.",
        url: "https://dors.maryland.gov/consumers/Pages/default.aspx",
      },
      {
        name: "Goodwill of the Chesapeake",
        description: "Job training, career services, and employment support.",
        url: "https://goodwillches.org/programs/",
      },
      {
        name: "Returning Citizens Community Connections",
        description: "Health Care Access Maryland support for people transitioning back to their community after incarceration.",
        url: "https://www.healthcareaccessmaryland.org/our-programs/complex-care-social-needs/returning-citizens-community-connections/",
      },
    ],
  },
  {
    key: "professional-training",
    title: "For Professionals",
    subtitle: "Professional Training & Education",
    description: "Resources for clinicians, referral partners, and community members.",
    items: [
      {
        name: "Mental Health First Aid — Maryland",
        description: "Training to recognize mental health concerns and connect people with help.",
        url: "https://www.mhamd.org/what-we-do/training/mental-health-first-aid-maryland/",
      },
      {
        name: "LivingWorks — ASIST",
        description: "Suicide intervention skills training and related education.",
        url: "https://livingworks.net/",
      },
      {
        name: "Training Institute for Suicide Assessment & Clinical Interviewing",
        description: "Training resources for clinical interviewing and suicide assessment.",
        url: "https://suicideassessment.com/",
      },
      {
        name: "Suicide Prevention Resource Center",
        description: "Suicide prevention resources, training, and implementation tools.",
        url: "https://sprc.org/",
      },
      {
        name: "Harvard — Means Matter",
        description: "Research and education about reducing access to lethal means.",
        url: "https://hsph.harvard.edu/research/means-matter/",
      },
      {
        name: "Maryland Behavioral Health Administration",
        description: "State information about mental health and substance use services.",
        url: "https://health.maryland.gov/bha/Pages/index.aspx",
      },
    ],
  },
];

export type PrpResourceItem = {
  name: string;
  contact?: string;
  phone?: string;
  email?: string;
  address?: string;
  url?: string;
};

export const prpResourceCategories: { key: string; title: string; items: PrpResourceItem[] }[] = [
  {
    key: "benefits",
    title: "Benefits & Assistance Programs",
    items: [
      {
        name: "Food Supplement Program (FSP)",
        phone: "800-332-6347",
        url: "https://dhs.maryland.gov/",
      },
      { name: "Temporary Cash Assistance (TCA)", phone: "1-800-332-6347" },
      { name: "Medical Assistance", url: "https://dhs.maryland.gov/" },
      {
        name: "Temporary Disability Assistance Program (TDAP)",
        url: "https://dhs.maryland.gov/",
      },
      {
        name: "Office of Home Energy Programs (OHEP)",
        url: "https://dhs.maryland.gov/",
      },
      {
        name: "Emergency Assistance to Families with Children (EAFC)",
        url: "https://dhs.maryland.gov/",
      },
      { name: "Total Health Care Find Help", url: "https://c2c.findhelp.com/" },
      {
        name: "Maryland Health Connection",
        url: "https://www.marylandhealthconnection.gov/",
      },
    ],
  },
  {
    key: "employment",
    title: "Youth Services & Employment",
    items: [
      {
        name: "America Works of Maryland - Food Stamps / Full-Time Job Help",
        contact: "Kelly Meier",
        email: "kmeier@americaworks.com",
        phone: "410-625-9675 ext. 1016",
        address: "1 N Charles St, Suite 500, Baltimore, MD",
      },
      {
        name: "America Works of Maryland - Job Readiness Training",
        contact: "Orlyn Aaron",
        phone: "410-625-9675 ext. 1028",
        email: "oaaron@americaworks.com",
      },
      {
        name: "Division of Rehabilitation Services",
        phone: "410-557-9442 / 888-554-0334",
        contact: "Videophone: 443-798-2840",
        email: "dors@maryland.gov",
      },
      { name: "Freestate ChalleNGe Academy" },
      { name: "Goodwill Certified Training Opportunity" },
    ],
  },
];
