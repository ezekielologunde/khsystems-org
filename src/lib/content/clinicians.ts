// Source: clinician directory at https://www.khsystems.org/team/ (checked 2026-12-23).
// Ages, focus areas and availability come from each clinician's published profile.
export type Clinician = {
  name: string;
  credentials: string;
  ages: string;
  focus: string;
  availability?: string;
  /** KHS's own headshot (public/images/team). Absent when none is on file. */
  photo?: string;
};

export const clinicians: Clinician[] = [
  { name: "Alicia Clarke", credentials: "LMSW", ages: "Ages 6 and older", focus: "Depression, substance use concerns, LGBTQ+ affirming care, and older adults" },
  { name: "Amy West", credentials: "LCPC", ages: "Adults", focus: "Addiction, anxiety, depression, stress, and survivors of interpersonal violence" },
  { name: "Angela Latney", credentials: "LCSW-C", ages: "Ages 5 and older", focus: "Depression, OCD, grief, trauma, and more", availability: "Virtual & in-home", photo: "/images/team/angela-latney.jpg" },
  { name: "Angela Okororie", credentials: "LMSW", ages: "Ages 55 and older", focus: "Anxiety, depression, grief, and stress", availability: "Virtual only" },
  { name: "Bosede Owolabi", credentials: "LMSW", ages: "Ages 5–65", focus: "Anxiety, depression, posttraumatic stress, and pregnancy and postpartum concerns" },
  { name: "Brittany Jordan", credentials: "LCPC", ages: "Ages 16–45", focus: "Individual and family therapy", availability: "Virtual & in person", photo: "/images/team/brittany-jordan.jpg" },
  { name: "Danielle Miller", credentials: "LMSW", ages: "Ages 12 and older", focus: "Individual, family, and group therapy", availability: "Virtual only", photo: "/images/team/danielle-miller.jpg" },
  { name: "Dr. Felicia Onyenachi", credentials: "LMSW", ages: "Ages 18 and older", focus: "Life transitions, anxiety, depression, grief, and relationships" },
  { name: "Gwendolyn Bethel", credentials: "LGPC, CAC-AD", ages: "Ages 18–69", focus: "Substance use and recovery, trauma, anxiety, and depression", availability: "Virtual & in person (Baltimore), home visits in Randallstown" },
  { name: "LeAna Brown-Scott", credentials: "LMSW", ages: "Ages 5 and older", focus: "Pregnancy and postpartum support for teens and young adults, family relationships, and coping skills" },
  { name: "Lia Tafesse", credentials: "MSW, LMSW", ages: "Ages 13 and older", focus: "Grief and loss, life transitions, chronic illness and disability, and anxiety", availability: "Virtual & in person (Laurel)" },
  { name: "Marvin Cordon", credentials: "LMSW", ages: "Ages 5 and older", focus: "Challenges in children and teens, substance use concerns, anxiety, and life transitions" },
  { name: "Megan Bowman", credentials: "LMSW", ages: "Ages 10 and older", focus: "Individual, family, and couples therapy", availability: "Virtual & in person", photo: "/images/team/megan-bowman.jpg" },
  { name: "Monique L. Hill", credentials: "LMSW", ages: "Ages 9–41", focus: "Trauma-informed care, anxiety, depression, and self-esteem", availability: "Virtual & in person" },
  { name: "Paulan Lemley (Smith)", credentials: "LMSW", ages: "All ages", focus: "Individual therapy", availability: "Virtual only", photo: "/images/team/paulan-lemley.jpg" },
  { name: "Rhonda Caton", credentials: "LCPC", ages: "Ages 17 and older", focus: "Depression, grief, PTSD, and addiction", availability: "Virtual only", photo: "/images/team/rhonda-caton.jpg" },
  { name: "Salimatu Sillah", credentials: "M.S.Ed, LCPC", ages: "Ages 6–75", focus: "Depression, anxiety, adjustment disorders, family and adolescent care", availability: "Virtual & in person", photo: "/images/team/salimatu-sillah.jpg" },
  { name: "Sandra Obidiegwu", credentials: "LGPC", ages: "Ages 15 and older", focus: "Anxiety, depression, trauma, grief, and relationship concerns" },
  { name: "Shalisa Partee", credentials: "LCSW-C", ages: "Ages 5 and older", focus: "Anxiety, depression, panic attacks, stress, and spirituality", availability: "Virtual only", photo: "/images/team/shalisa-partee.jpg" },
  { name: "Will Strauss", credentials: "LCPC", ages: "Ages 5 and older", focus: "Supporting athletes and young adults", availability: "Virtual & in person", photo: "/images/team/will-strauss.jpg" },
];
