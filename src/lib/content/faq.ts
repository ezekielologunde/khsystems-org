import { company } from "@/lib/content/company";

export type FaqItem = { question: string; answer: string };
export type FaqCategory = { key: string; title: string; items: FaqItem[] };

export const faqCategories: FaqCategory[] = [
  {
    key: "getting-started",
    title: "Getting Started",
    items: [
      {
        question: "How do I become a client?",
        answer:
          `For outpatient mental health care, you can refer yourself or have someone make a referral on your behalf. Call ${company.phone}, or use our Set an Appointment or Referrals form. The Psychiatric Rehabilitation Program (PRP) requires a clinician referral: ask your treating mental health clinician to complete the PRP referral form. We review eligibility, clinical need, and authorization as part of that referral.`,
      },
      {
        question: "What's the difference between the Referrals form and the Appointment form?",
        answer:
          "Use Set an Appointment if you're the client (or a family member) requesting care directly. Use Referrals to refer someone else for outpatient care, or if you are a licensed clinician referring your own client to PRP.",
      },
      {
        question: "Do I need a referral from my doctor to be seen?",
        answer:
          "Not for outpatient mental health care. You can refer yourself, or someone can make a referral on your behalf. The Psychiatric Rehabilitation Program (PRP) is different: it requires a referral from the mental health clinician who treats you.",
      },
    ],
  },
  {
    key: "insurance",
    title: "Insurance & Payment",
    items: [
      {
        question: "What insurance do you accept?",
        answer:
          "We accept Maryland Medicaid only, at no cost to eligible clients, through all major managed care organizations. We do not accept self-pay or private insurance.",
      },
      {
        question: "What if I don't have Medicaid?",
        answer:
          "Our services are for people who have Medicaid. We do not accept self-pay or private insurance. If you are not sure whether you are covered, call us and we can help verify your eligibility.",
      },
      {
        question: "Do you handle billing paperwork for me?",
        answer:
          "Yes. We bill Medicaid directly on your behalf and handle all prior authorization and billing paperwork.",
      },
    ],
  },
  {
    key: "services",
    title: "Services",
    items: [
      {
        question: "What services do you offer?",
        answer:
          "Three core programs: an Outpatient Mental Health Clinic (individual, family, and group therapy), a Psychiatric Rehabilitation Program (PRP) for clients needing support beyond standard therapy, and Medication Management with licensed Psychiatric Nurse Practitioners.",
      },
      {
        question: "Do you offer telehealth?",
        answer:
          "Yes. Most services, including therapy and medication management, are available via telehealth Monday through Friday, 9:00 AM to 5:00 PM, in addition to in-person appointments at our Baltimore, Laurel, and Cockeysville offices.",
      },
      {
        question: "Does King Health Systems administer medication?",
        answer:
          "No. Our medication management program prescribes medication but does not directly administer it through any of our programs.",
      },
    ],
  },
  {
    key: "logistics",
    title: "Locations & Logistics",
    items: [
      {
        question: "Where are your offices located?",
        answer:
          "We have three offices: 3502 West Rogers Avenue, Ste. 1, Baltimore, MD 21215 (main office, 410-578-4340); 14201 Laurel Park Drive, Suite 206, Laurel, MD 20707 (Greater Laurel Professional Building, 301-725-5464); and 10400 Ridgland Rd, Suite 3, Cockeysville, MD 21030 (443-689-1100).",
      },
      {
        question: "What are your hours?",
        answer: "Monday through Friday, 9:00 AM to 5:00 PM.",
      },
      {
        question: "Do you offer transportation assistance?",
        answer:
          "We offer a limited number of free transportation slots to and from our clinic for therapy sessions, for clients located in the 21215 zip code. See our Community Engagement page for details.",
      },
    ],
  },
];
