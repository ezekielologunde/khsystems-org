// WORD-FOR-WORD text of three printed sheets. Do not edit, correct, shorten or add to any string here.
// - quickFactSheet: King Health Systems' own Quick Medication Fact Sheet.
// - atomoxetine and escitalopram: AAPP and NAMI, Creative Commons Attribution-NoDerivatives 4.0. The licence
//   allows only the complete, unchanged text with its attribution, so replace a sheet whole or not at all.

export type SheetBlock =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "ul"; items: string[] };

export type LicensedSheet = {
  title: string;
  products: { name: string; forms: string[] }[];
  crisis: string;
  blocks: SheetBlock[];
  fdaNotice: string;
  disclosure: string;
  copyright: string;
};

export const quickFactSheet: SheetBlock[] = [
  {
    "type": "h2",
    "text": "Antipsychotic medication (example: aripiprazole, quetiapine, risperidone, olanzapine)."
  },
  {
    "type": "p",
    "text": "The client will need to complete periodic lab testing with the possibility of the medicine increasing serum glucose and lipids. Metabolic abnormalities could result from the treatment, including weight gain. If you are taking one of these medications, eating a proper diet and exercising are critical for your medical and mental health. The medication can also cause dyskinesias, including tardive dyskinesia and neuroleptic malignant syndrome ( a life-threatening neurologic emergency associated with cognitive status change, muscle rigidity, and a high fever). Possible antipsychotic medication side effects consist of the following symptoms: sedation, tremors, and akathisia (restlessness). Please notify your provider if you are experiencing possible medication side effects."
  },
  {
    "type": "h2",
    "text": "Anxiety Medication: Benzodiazepines (example: clonazepam, alprazolam, diazepam, lorazepam)."
  },
  {
    "type": "p",
    "text": "These medications may be potentially addictive. The prescription cannot be refilled early or replaced if lost or stolen. The client will need to avoid drugs and alcohol and be very cautious when using this medication with other sedating medicines, such as pain medication. The client must be careful and realize how the drug makes them feel before completing daily activities (do not operate machinery while taking these medications). Benzodiazepines can cause the following side effects: sedation, daytime grogginess, respiratory depression, and confusion, and you are at an increased risk of falling. Please notify your provider if you are experiencing any of these symptoms."
  },
  {
    "type": "h2",
    "text": "Valproic Acid (Depakote): Mood Stabilizer"
  },
  {
    "type": "p",
    "text": "Valproic Acid (Depakote) can affect hematologic, pancreatic, hepatic, and dermatologic systems. Periodic lab testing is needed to assess their valproic acid level, liver, and blood counts. Valproic Acid has the potential to cause teratogenic effects. While taking this medication, a female client should use hormonal contraception, a form of barrier contraception, or practice abstinence to prevent getting pregnant. If you take this medication, periodic lab testing must be completed. The following side effects may occur; dizziness, hair loss, fatigue, tremor, nausea, and hepatoxicity (an increase in liver enzymes)."
  },
  {
    "type": "h2",
    "text": "Lamotrigine (Lamictal): Mood Stabilizer"
  },
  {
    "type": "p",
    "text": "While taking lamotrigine, there is a risk of a severe rash called Stevens-Johnson syndrome due to taking the medication. Call your provider if you are experiencing these symptoms. The client must know to go to the emergency room if developing signs of a more severe rash. If the medication is stopped for five days, the drug will need to be restarted at a lower dosage. Please notify your provider of missed doses of medication."
  },
  {
    "type": "h2",
    "text": "Lithium: Mood Stabilizer"
  },
  {
    "type": "p",
    "text": "Lithium can affect the kidneys and thyroid functioning. The client will need to stay well hydrated, and periodic lab testing will need to be completed to monitor lithium levels. Symptoms of lithium toxicity: nausea, weakness, worsening tremor, increased urination, poor concentration, and an acne-like rash. The client needs to know how to recognize signs of increased lithium levels."
  },
  {
    "type": "h2",
    "text": "Mirtazapine (Remeron)"
  },
  {
    "type": "p",
    "text": "Mirtazapine can cause sedation and appetite stimulation resulting in weight gain. Although rare, mirtazapine has been associated with severe neutropenia (with or without infection). Appropriate lab monitoring will need to be completed periodically."
  },
  {
    "type": "h2",
    "text": "SSRIs: Treat depression and anxiety: (examples include: sertraline, escitalopram, fluoxetine)"
  },
  {
    "type": "p",
    "text": "SSRI medications target the neurotransmitter serotonin. Taking several drugs that affect this chemical can increase the risk of too much of the chemical resulting in serotonin syndrome. Always consult your provider before taking over-the-counter medications (for example, St. John's Wort can interfere with your prescription). The signs of serotonin syndrome include the following symptoms: rapid/irregular heartbeat, increased agitation, mental status changes, muscle rigidity, and what to do if this occurs. When taking SSRIs, you may experience side effects of medication: nausea, stomach upset, insomnia, anxiety, weight gain, headache, and sexual side effects."
  },
  {
    "type": "h2",
    "text": "Sleep Medications (example: Ambien)"
  },
  {
    "type": "p",
    "text": "Sleep medication can cause drowsiness the following day, and clients should be cautious when operating machinery or other tasks that require sustained attention. The client also understands that sleep medicines can cause parasomnias, including sleep driving. The client should not drink alcohol or use illegal drugs and be very careful with other over-the-counter or prescription drugs that can also cause sedation."
  },
  {
    "type": "h2",
    "text": "Stimulant Medication: Treatment of ADHD"
  },
  {
    "type": "p",
    "text": "Stimulants are Schedule II controlled medications. Stimulant medication should not be shared or taken in any manner outside of as prescribed. Stimulant medications have the potential to cause the following symptoms: anxiety, decreased appetite, weight loss, headache, and cardiac effects as well. Blood pressure should be monitored during treatment. If the client has cardiovascular disease, alternate medications should be discussed. Children's height and weight will need to be monitored frequently."
  },
  {
    "type": "h2",
    "text": "Carbamazepine (Tegretol): Mood Stabilizer"
  },
  {
    "type": "p",
    "text": "Tegretol can affect the body's hepatic, hematologic, and dermatologic systems. The client knows how to recognize signs and symptoms of dysfunction in those areas and watch for benign and severe rashes. The client must be aware of the need for periodic lab testing to assess the Tegretol level, liver function, and CBC. Tegretol can interfere with certain types of hormonal contraception, and how the client needs to have a form of barrier contraception or practice abstinence to prevent getting pregnant because of the risk of possible teratogenic effects with Tegretol."
  },
  {
    "type": "h2",
    "text": "Topiramate (Topamax): Mood Stabilizer"
  },
  {
    "type": "p",
    "text": "While the client is taking Topamax, there is the possibility of metabolic acidosis, decreased sweating, fever, increased intraocular pressure, and kidney stones. The client will need to stay hydrated, recognize the signs of these potential side effects, and know what to do if these symptoms occur. The client also understands that using Topamax in this indication is considered off-label for mood stabilization. Topamax can interfere with certain types of hormonal contraception, and how the client needs to have a form of barrier contraception or practice abstinence to prevent getting pregnant because of the risk of possible teratogenic effects of Topamax."
  },
  {
    "type": "h2",
    "text": "Trazodone"
  },
  {
    "type": "p",
    "text": "Trazodone can be sedating in low doses, and the client must not take this medication if they are going to operate machinery. If trazodone is used for sleep, it is considered off-label usage. In males, trazodone may cause priapism(prolonged erection). Priapism can be a life-threatening emergency, and the client must go to the hospital if priapism occurs. The most common side effects of trazodone include the following: sedation, dry mouth, hypotension (low blood pressure), headache, and blurred vision."
  },
  {
    "type": "h2",
    "text": "Oxcarbazepine (Trileptal): Mood Stabilization"
  },
  {
    "type": "p",
    "text": "Utilizing Trileptal as a mood stabilizer is considered off-label, as it is primarily used for seizure disorders; however, research shows efficacy in treating cycling mood disorders. Trileptal can interfere with certain types of hormonal contraception. If the client is using contraception, they need to have a form of barrier contraception or abstinence to prevent getting pregnant because of the risk of potential teratogenic effects of Trileptal."
  },
  {
    "type": "h2",
    "text": "Under 25 FDA BLACK BOX WARNING FOR ALL SSRIs (example: sertraline, fluoxetine, escitalopram)"
  },
  {
    "type": "p",
    "text": "There is an FDA warning that medications used to treat depression may cause an increase in suicidal thoughts or behaviors in people under age 25. If the client or family notices any onset or worsening of symptoms, the client needs to notify the clinic or crisis line or present to an emergency department for immediate treatment."
  },
  {
    "type": "h2",
    "text": "Pregnancy Risk"
  },
  {
    "type": "p",
    "text": "If the client is planning to get pregnant, please notify your provider immediately to discuss treatment options and risks associated with treatment."
  }
];

export const atomoxetineSheet: LicensedSheet = {
  "title": "Atomoxetine (AT oh mox e teen)",
  "products": [
    {
      "name": "Strattera®",
      "forms": [
        "Capsules: 10 mg, 18 mg, 25 mg, 40 mg, 60 mg, 80 mg, 100 mg"
      ]
    }
  ],
  "crisis": "If you or someone you know is in crisis, call/text 988 to speak with a trained crisis counselor 24/7 and/or call 911 for emergency services. A help line and other resources are also available through the National Alliance on Mental Illness at nami.org.",
  "blocks": [
    {
      "type": "h2",
      "text": "What is atomoxetine and what does it treat?"
    },
    {
      "type": "p",
      "text": "Atomoxetine is a prescription medication that is used to treat attention-deficit hyperactivity disorder (ADHD)."
    },
    {
      "type": "p",
      "text": "Symptoms of ADHD interfere can affect a person’s ability to function at school, work or in social settings. Symptoms can include:"
    },
    {
      "type": "ul",
      "items": [
        "Inattention (e.g., making careless mistakes, losing things necessary for tasks)",
        "Hyperactivity (e.g., inability to sit still)",
        "Impulsivity (e.g., interrupting or intruding on others)"
      ]
    },
    {
      "type": "p",
      "text": "Hyperactivity is less common in adults. A person may have severe inattention without hyperactivity or impulsivity."
    },
    {
      "type": "p",
      "text": "Atomoxetine is used in addition to non-medication treatments to manage ADHD symptoms."
    },
    {
      "type": "h2",
      "text": "What is the most important information I should know about atomoxetine?"
    },
    {
      "type": "p",
      "text": "It may take several weeks before you notice the full benefits of this medication. It is important to continue taking atomoxetine as directed, even if you do not notice immediate improvement."
    },
    {
      "type": "h2",
      "text": "Are there specific concerns about atomoxetine and pregnancy?"
    },
    {
      "type": "p",
      "text": "If you are planning on becoming pregnant, notify your health care provider to best manage your medications. People living with ADHD who wish to become pregnant face important decisions. Untreated ADHD has risks for the fetus as well as the mother. It is important to discuss the risks and benefits of treatment with your doctor and caregivers."
    },
    {
      "type": "p",
      "text": "Caution is advised with breastfeeding since it is not known if atomoxetine passes into human breast milk."
    },
    {
      "type": "h2",
      "text": "What should I discuss with my health care provider before taking atomoxetine?"
    },
    {
      "type": "ul",
      "items": [
        "Symptoms of your condition that bother you the most",
        "If you have thoughts of suicide or harming yourself",
        "If you experience side effects from your medication as some side effects pass with time, but others may require changes in the medication.",
        "Any other psychiatric or medical problems you have, including heart or liver disease, narrow angle glaucoma or a rare tumor called pheochromocytoma",
        "All other medications you are currently taking (including over the counter products, herbal and nutritional supplements) and any medication allergies you have",
        "Other non-medication treatment you are receiving, such as talk therapy or substance abuse treatment. Your provider can explain how these different treatments work with the medication.",
        "If you are pregnant, plan to become pregnant, or are breastfeeding",
        "If you drink alcohol or use drugs"
      ]
    },
    {
      "type": "h2",
      "text": "How should I take atomoxetine?"
    },
    {
      "type": "p",
      "text": "Atomoxetine is usually taken one to two times per day with or without food."
    },
    {
      "type": "p",
      "text": "The dose usually ranges from 20 mg to 100 mg. Only your health care provider can determine the correct dose for you."
    },
    {
      "type": "p",
      "text": "Capsules should be swallowed whole, not crushed, chewed or opened."
    },
    {
      "type": "p",
      "text": "Use a calendar, pillbox, alarm clock, or cell phone alert to help you remember to take your medication. You may also ask a family member or friend to remind you or check in with you to be sure you are taking you medication."
    },
    {
      "type": "h2",
      "text": "What happens if I miss a dose of atomoxetine?"
    },
    {
      "type": "p",
      "text": "If you miss a dose of atomoxetine, take it as soon as you remember, unless it is closer to the time of your next dose. Discuss this with your health care provider. Do not double your next dose or take more than what is prescribed."
    },
    {
      "type": "h2",
      "text": "What should I avoid while taking atomoxetine?"
    },
    {
      "type": "p",
      "text": "Avoid drinking alcohol or using illegal drugs while you are taking this medication. They may decrease the benefits (e.g., worsen your condition) and increase adverse effects (e.g., sedation) of the medication."
    },
    {
      "type": "h2",
      "text": "What happens if I overdose with atomoxetine?"
    },
    {
      "type": "p",
      "text": "If an overdose occurs call your doctor or 911. You may need urgent medical care. You may also contact the poison control center at 1-800-222-1222."
    },
    {
      "type": "p",
      "text": "A specific treatment to reverse the effects of atomoxetine does not exist."
    },
    {
      "type": "h2",
      "text": "What are the possible side effects of atomoxetine?"
    },
    {
      "type": "h3",
      "text": "Common side effects"
    },
    {
      "type": "ul",
      "items": [
        "Upset stomach, nausea, vomiting, decreased appetite, constipation, dry mouth, headache",
        "Feeling sleepy during the day or trouble sleeping at night",
        "Decreased libido or sexual side effects"
      ]
    },
    {
      "type": "h3",
      "text": "Rare side effects"
    },
    {
      "type": "ul",
      "items": [
        "Increased heart rate and blood pressure",
        "Menstrual cycle changes, urinary retention or hesitancy, flushing/sweating, irritability, or mood swings",
        "Rarely, a painful prolonged erection has been reported in males. Seek medical help right away if this occurs.",
        "Risk of switching to hypomania and mania, particularly in individuals with bipolar disorder"
      ]
    },
    {
      "type": "h3",
      "text": "Serious side effects"
    },
    {
      "type": "ul",
      "items": [
        "Liver toxicity, increased suicidal thoughts, angioedema, and cardiovascular complications"
      ]
    },
    {
      "type": "h2",
      "text": "Are there any risks for taking atomoxetine for long periods of time?"
    },
    {
      "type": "p",
      "text": "There are no known problems associated with long term use of atomoxetine"
    },
    {
      "type": "h2",
      "text": "What other medications may interact with atomoxetine?"
    },
    {
      "type": "p",
      "text": "The following medications may increase the levels and effects of atomoxetine:"
    },
    {
      "type": "ul",
      "items": [
        "Paroxetine (Paxil®), Fluoxetine (Prozac®), and Quinidine (Quinidex®)"
      ]
    },
    {
      "type": "p",
      "text": "Atomoxetine should not be taken with or within 2 weeks of monoamine oxidase inhibitor antidepressants (MAOIs), including phenelzine (Nardil®), Tranylcypromine (Parnate®), selegiline (Emsam®), and isocarboxazid (Marplan®) or the antibiotic linezolid (Zyvox®). Taking atomoxetine with or within 2 weeks of MAOIs can result in seizures, fever or dangerously high blood pressure that can lead to death."
    },
    {
      "type": "p",
      "text": "Because of atomoxetine’s possible effect on blood pressure, it should be used cautiously with other medications that increase or decrease blood pressure. Medications for asthma/difficulty breathing (e.g., albuterol) can increase the risk of high blood pressure and rapid heart rate (tachycardia) when taking atomoxetine."
    },
    {
      "type": "h2",
      "text": "How long does it take for atomoxetine to work?"
    },
    {
      "type": "p",
      "text": "It may take 4 - 8 weeks to get the maximum benefit once the right dose is determined. However, improvements in some symptoms may occur sooner."
    },
    {
      "type": "h2",
      "text": "Summary of Black Box Warnings"
    },
    {
      "type": "h3",
      "text": "Suicidal Thoughts or Actions in Children, Teens, and Young Adults"
    },
    {
      "type": "ul",
      "items": [
        "Depression and certain other psychiatric disorders are themselves associated with increases in the risk of suicide.",
        "In short-term studies, atomoxetine increased the risk of suicidality in children, adolescents, and young adults when compared to placebo.",
        "Patients should be closely monitored for suicidality (suicidal thinking and behavior), worsening of symptoms, or changes in behavior especially when atomoxetine is first started or the dose is increased.",
        "Families and caregivers should be advised of the need for close observation and communication with the prescriber if any of these signs are seen."
      ]
    }
  ],
  "fdaNotice": "All FDA warnings are at the end of this fact sheet. Please consult them before taking this medication.",
  "disclosure": "Important Disclosure: This information is being provided as a community outreach effort of the American Association of Psychiatric Pharmacists. This information is for educational and informational purposes only and is not medical advice. This information contains a summary of important points and is not an exhaustive review of information about the medication. Always seek the advice of a physician or other qualified medical professional with any questions you may have regarding medications or medical conditions. Never delay seeking professional medical advice or disregard medical professional advice as a result of any information provided herein. The American Association of Psychiatric Pharmacists disclaims any and all liability alleged as a result of the information provided herein.",
  "copyright": "©2023 The American Association of Psychiatric Pharmacists (AAPP) and the National Alliance on Mental Illness (NAMI). AAPP and NAMI make this document available under the Creative Commons Attribution-NoDerivatives 4.0 International License. Last Updated: January 2016."
};

export const escitalopramSheet: LicensedSheet = {
  "title": "Escitalopram (es sye TAL oh pram)",
  "products": [
    {
      "name": "Lexapro®",
      "forms": [
        "Tablets: 5 mg, 10 mg, 20 mg"
      ]
    },
    {
      "name": "Escitalopram",
      "forms": [
        "Tablets: 5 mg, 10 mg, 20 mg",
        "Liquid: 1 mg/mL"
      ]
    }
  ],
  "crisis": "If you or someone you know is in crisis, please call 911 and/or the toll-free National Suicide Prevention Lifeline at 988 to speak with a trained crisis counselor 24/7. A help line and other resources are also available through the National Alliance on Mental Illness at nami.org.",
  "blocks": [
    {
      "type": "h2",
      "text": "What is escitalopram and what does it treat?"
    },
    {
      "type": "p",
      "text": "Escitalopram is an antidepressant medication that works in the brain. It is approved for the treatment of major depressive disorder (MDD) and generalized anxiety disorder (GAD)."
    },
    {
      "type": "p",
      "text": "Symptoms of depression include:"
    },
    {
      "type": "ul",
      "items": [
        "Depressed mood - feeling sad, empty, or tearful",
        "Feeling worthless, guilty, hopeless, and helpless",
        "Loss of interest or pleasure in your usual activities",
        "Sleep and eat more or less than usual (for most people it is less)",
        "Low energy, trouble concentrating, or thoughts of death (suicidal thinking)",
        "Psychomotor agitation (‘nervous energy’)",
        "Psychomotor retardation (feeling like you are moving and thinking in slow motion)",
        "Suicidal thoughts or behaviors"
      ]
    },
    {
      "type": "p",
      "text": "Generalized anxiety disorder (GAD) occurs when a person experiences excessive anxiety or worry for at least six months. Other symptoms include"
    },
    {
      "type": "ul",
      "items": [
        "Restlessness",
        "Fatigue (low energy, feeling tired all the time)",
        "Difficulty concentrating",
        "Irritability",
        "Muscle tension",
        "Sleep disturbance (difficulty falling asleep or waking up in the middle of the night)"
      ]
    },
    {
      "type": "p",
      "text": "Escitalopram may help some or all of these symptoms."
    },
    {
      "type": "p",
      "text": "Escitalopram may also be helpful when prescribed “off-label” for obsessive compulsive disorder (OCD), body dysmorphic disorder (BDD), eating disorders such as binge eating disorder or bulimia nervosa, panic disorder, posttraumatic stress disorder (PTSD), social phobia (also known as social anxiety disorder), premenstrual dysphoric disorder (PMDD), premature ejaculation, and vasomotor symptoms associated with menopause. “Off-label” means that it hasn’t been approved by the Food and Drug Administration for this condition. Your mental health provider should justify his or her thinking in recommending an “off-label” treatment. This medication may be prescribed for other uses; ask your healthcare provider for more information."
    },
    {
      "type": "h2",
      "text": "What is the most important information I should know about escitalopram?"
    },
    {
      "type": "p",
      "text": "Do not stop taking escitalopram, even when you feel better. With input from you, your healthcare provider will assess how long you will need to take the medicine."
    },
    {
      "type": "p",
      "text": "For escitalopram to work properly, it should be taken every day as ordered by your healthcare provider. Missing doses of escitalopram may increase your risk for relapse in your symptoms. Do not stop taking escitalopram or change your dose without talking to your healthcare provider."
    },
    {
      "type": "p",
      "text": "Stopping escitalopram abruptly may result in one or more of the following withdrawal symptoms: irritability, nausea, feeling dizzy, vomiting, nightmares, headache, and/or paresthesias (prickling, tingling sensation on the skin)."
    },
    {
      "type": "p",
      "text": "Depression is also a part of bipolar illness. People with bipolar disorder who take antidepressants may be at risk for \"switching\" from depression into mania. Symptoms of mania include \"high\" or irritable mood, very high self-esteem, decreased need for sleep, pressure to keep talking, racing thoughts, being easily distracted, frequently involved in activities with a large risk for bad consequences (for example, excessive buying sprees)."
    },
    {
      "type": "p",
      "text": "Medical attention should be sought if serotonin syndrome is suspected. Please refer to serious side effects for signs/symptoms."
    },
    {
      "type": "h2",
      "text": "Are there specific concerns about escitalopram and pregnancy?"
    },
    {
      "type": "p",
      "text": "If you are planning on becoming pregnant, notify your health care provider to best manage your medications. People living with MDD or certain other mental health conditions who wish to become pregnant face important decisions. This is a complex decision since untreated MDD or other mental health conditions has risks to the fetus, as well as the mother. It is important to discuss the risks and benefits of treatment with your doctor and caregivers. For women who take antidepressant medications during weeks 13 through the end of their pregnancy (second and third trimesters), there is a risk that the baby can be born before it is fully developed (before 37 weeks)."
    },
    {
      "type": "p",
      "text": "For mothers who have taken SSRIs during their pregnancy, there appears to be less than a 1% chance of infants developing persistent pulmonary hypertension. This is a potentially fatal condition that is associated with use of the antidepressant in the second half of pregnancy. However, women who discontinued antidepressant therapy were five times more likely to have a depression relapse than those who continued their antidepressant. If you are pregnant, please discuss the risks and benefits of antidepressant use with your health care provider."
    },
    {
      "type": "p",
      "text": "Caution is advised with breastfeeding since escitalopram does pass into breast milk."
    },
    {
      "type": "h2",
      "text": "What should I discuss with my health care provider before taking escitalopram?"
    },
    {
      "type": "ul",
      "items": [
        "Symptoms of your condition that bother you the most",
        "If you have thoughts of suicide or harming yourself",
        "Medications you have taken in the past for your condition, whether they were effective or caused any adverse effects",
        "If you experience side effects from your medications, discuss them with your provider. Some side effects may pass with time, but others may require changes in the medication.",
        "Any other psychiatric or medical problems you have, including a history of bipolar disorder",
        "All other medications you are currently taking (including over the counter products, herbal and nutritional supplements) and any medication allergies you have",
        "Other non-medication treatment you are receiving, such as talk therapy or substance abuse treatment. Your provider can explain how these different treatments work with the medication.",
        "If you are pregnant, plan to become pregnant, or are breastfeeding",
        "If you smoke, drink alcohol, use or ever used recreational drugs, or ever overused prescription medications"
      ]
    },
    {
      "type": "h2",
      "text": "How should I take escitalopram?"
    },
    {
      "type": "p",
      "text": "Escitalopram may help control your symptoms but will not cure your condition. Typically patients begin at a low dose of medicine and the dose is increased slowly over several weeks. It may take 2 weeks or longer before you feel the full effect of escitalopram."
    },
    {
      "type": "p",
      "text": "Escitalopram is usually taken one time per day with or without food. It is important to take your medication every day. Do not miss or skip a dose."
    },
    {
      "type": "p",
      "text": "The dose usually ranges from 5 mg to 20 mg. Only your health care provider can determine the correct dose for you. The liquid should be measured with a dosing spoon or oral syringe which you can get from your pharmacy."
    },
    {
      "type": "p",
      "text": "Use a calendar, pillbox, alarm clock, or cell phone alert to help you remember to take your medication. You may also ask a family member a friend to remind you or check in with you to be sure you are taking your medication."
    },
    {
      "type": "h2",
      "text": "What happens if I miss a dose of escitalopram?"
    },
    {
      "type": "p",
      "text": "If you miss a dose of escitalopram, take it as soon as you remember, unless it is closer to the time of your next dose. Discuss this with your health care provider. Do not double your next dose or take more than what is prescribed."
    },
    {
      "type": "h2",
      "text": "What should I avoid while taking escitalopram?"
    },
    {
      "type": "p",
      "text": "Avoid drinking alcohol or using illegal drugs while you are taking antidepressant medications. They may decrease the benefits (e.g., worsen your condition) and increase adverse effects (e.g., sedation) of the medication."
    },
    {
      "type": "h2",
      "text": "What happens if I overdose with escitalopram?"
    },
    {
      "type": "p",
      "text": "If an overdose occurs, call your doctor or 911. You may need urgent medical care. You may also contact the poison control center at 1-800-222-1222. A specific treatment to reverse the effects of escitalopram does not exist."
    },
    {
      "type": "h2",
      "text": "What are the possible side effects of escitalopram?"
    },
    {
      "type": "h3",
      "text": "Common side effects"
    },
    {
      "type": "p",
      "text": "Headache, nausea, diarrhea, dry mouth, increased sweating, feeling nervous, restless, fatigue, or having trouble sleeping (insomnia). These will often improve over the first week or two as you continue to take the medication. Sexual side effects, such as problems with orgasm or ejaculatory delay often do not diminish over time."
    },
    {
      "type": "h3",
      "text": "Rare/serious side effects"
    },
    {
      "type": "p",
      "text": "Low sodium blood levels (symptoms of low sodium levels may include headache, weakness, difficulty concentrating and remembering), teeth grinding, angle closure glaucoma (symptoms of angle closure glaucoma may include eye pain, changes in vision, swelling or redness in or around eye), serotonin syndrome (symptoms may include shivering, diarrhea, confusion, severe muscle tightness, fever, seizures, and death), and seizure."
    },
    {
      "type": "p",
      "text": "SSRI antidepressants including escitalopram may increase the risk of bleeding events. Combined use of aspirin, nonsteroidal anti-inflammatory drugs (e.g., ibuprofen, naproxen), warfarin, and other anti-coagulants may increase this risk. This may include symptoms such as gums that bleed more easily, nose bleed, or gastrointestinal bleeding. Some cases have been life threatening."
    },
    {
      "type": "p",
      "text": "SSRI antidepressants like escitalopram may be associated with low bone mineral density (a measure of bone strength) and an increased risk of fractures (bone breaks). This risk may be higher in older adults and with long-term use of the medication. However, depression itself may also cause these effects on bones."
    },
    {
      "type": "p",
      "text": "Heart rhythm abnormalities (including QT prolongation). Escitalopram use is discouraged in patients with congenital long QT syndrome or prolonged QT prior to initiation. Patients with low levels of potassium and magnesium in the blood are also at increased risk. Seek immediate care if you experience an irregular heartbeat, shortness of breath, dizziness, or fainting while taking escitalopram. Your healthcare professional may order an electrocardiogram (ECG, EKG) to monitor your heart rate and rhythm before and during treatment with escitalopram. Your healthcare provider may also order tests to check levels of potassium and magnesium in your blood."
    },
    {
      "type": "p",
      "text": "This is not a complete list. Talk with your healthcare provider for more information."
    },
    {
      "type": "h2",
      "text": "Are there any risks for taking escitalopram for long periods of time?"
    },
    {
      "type": "p",
      "text": "To date, there are no known problems associated with long term use of escitalopram. It is a safe and effective medication when used as directed."
    },
    {
      "type": "h2",
      "text": "What other medications may interact with escitalopram?"
    },
    {
      "type": "p",
      "text": "Tell your healthcare provider about all medicines that you take, have recently taken or plan to take including prescription and nonprescription medications, vitamins, herbal products and nutritional supplements. This may affect the way other medicines work, and other medicines may affect how this medicine works."
    },
    {
      "type": "p",
      "text": "If you are taking escitalopram, you should not take other medications that include citalopram (Celexa®)."
    },
    {
      "type": "p",
      "text": "Escitalopram should not be taken with or within 2 weeks of taking monoamine oxidase inhibitors (MAOIs). These include phenelzine (Nardil®), tranylcypromine (Parnate®), isocarboxazid (Marplan®), rasagiline (Azilect®), and selegiline (Emsam®)."
    },
    {
      "type": "p",
      "text": "Escitalopram should not be taken with pimozide, a medication usually used to treat Tourette syndrome."
    },
    {
      "type": "p",
      "text": "Although rare, there is an increased risk of serotonin syndrome when escitalopram is used with other medications that increase serotonin, such as other antidepressants, migraine medications called “triptans” (e.g., Imitrex®), some pain medications (e.g., tramadol (Ultram®), the antibiotic linezolid (Zyvox®), and amphetamines."
    },
    {
      "type": "p",
      "text": "Escitalopram may increase the effects of other medications that can cause bleeding (e.g., ibuprofen (Advil®, Motrin®), warfarin (Coumadin®) and aspirin)."
    },
    {
      "type": "p",
      "text": "Increased risk of QT prolongation when used with:"
    },
    {
      "type": "ul",
      "items": [
        "Certain antiarrhythmics: quinidine (Quinidex Extentabs®, Quinaglute®, Quinalan®), procainamide (Procanbid®, Pronestyl®, Pronestyl-SR®), amiodarone (Cordarone®, Pacerone®), sotalol (Betapace, Sorine)",
        "Certain antipsychotics: chlorpromazine (Thorazine), thioridazine (Mellaril))",
        "Certain antibiotics: gatifloxacin (Tequin®), moxifloxacin (Avelox®)",
        "Methadone"
      ]
    },
    {
      "type": "h2",
      "text": "How long does it take for escitalopram to work?"
    },
    {
      "type": "p",
      "text": "Sleep, energy, or appetite may show some improvement within the first 1-2 weeks. Improvement in these physical symptoms can be an important early signal that the medication is working. Depressed mood and lack of interest in activities may need up to 6-8 weeks to fully improve."
    },
    {
      "type": "h2",
      "text": "Summary of Black Box Warnings"
    },
    {
      "type": "h3",
      "text": "Suicidal Thoughts or Actions in Children and Adults"
    },
    {
      "type": "p",
      "text": "Depression and certain other psychiatric disorders are themselves associated with increases in the risk of suicide. Patients with major depressive disorder (MDD), both adult and pediatric, may experience worsening of their depression and/or the emergence of suicidal ideation and behavior (suicidality) or unusual changes in behavior, whether or not they are taking antidepressant medications. This risk may persist until significant remission occurs."
    },
    {
      "type": "p",
      "text": "In short-term studies, antidepressants increased the risk of suicidality in children, adolescents, and young adults when compared to placebo. Short-term studies did not show an increase in the risk of suicidality with antidepressants compared to placebo in adults beyond age 24. Adults age 65 and older taking antidepressants have a decreased risk of suicidality. Patients, their families, and caregivers should be alert to the emergence of anxiety, restlessness, irritability, aggressiveness and insomnia. If these symptoms emerge, they should be reported to the patient’s prescriber or health care professional. All patients being treated with antidepressants for any indication should watch for and notify their health care provider for worsening symptoms, suicidality and unusual changes in behavior, especially during the first few months of treatment."
    }
  ],
  "fdaNotice": "All FDA warnings are at the end of this fact sheet. Please consult them before taking this medication.",
  "disclosure": "Important Disclosure: This information is being provided as a community outreach effort of the American Association of Psychiatric Pharmacists. This information is for educational and informational purposes only and is not medical advice. This information contains a summary of important points and is not an exhaustive review of information about the medication. Always seek the advice of a physician or other qualified medical professional with any questions you may have regarding medications or medical conditions. Never delay seeking professional medical advice or disregard medical professional advice as a result of any information provided herein. The American Association of Psychiatric Pharmacists disclaims any and all liability alleged as a result of the information provided herein.",
  "copyright": "©2026 The American Association of Psychiatric Pharmacists (AAPP) and the National Alliance on Mental Illness (NAMI). AAPP and NAMI make this document available under the Creative Commons Attribution-NoDerivatives 4.0 International License. Last Updated: June 2026."
};
