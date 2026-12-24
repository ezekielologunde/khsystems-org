// Copied word for word from the live notice at khsystems.org/privacy-policy (updated 2026-12-08).
// Legal text: change it only when King Health Systems changes the notice. The SMS and contact
// sections have links, so they are in src/app/privacy-policy/page.tsx.

/** A paragraph, a subheading, or a list whose items have one or more paragraphs. */
export type PolicyBlock = string | { subheading: string } | { list: string[][] };

export const privacyPolicyIntro = {
  title: "Notice of Policies and Practices to Protect the Privacy of Your Health Information",
  notice: "THIS NOTICE DESCRIBES HOW PSYCHOLOGICAL, PSYCHIATRIC REHABILITATION AND MEDICAL INFORMATION ABOUT YOU MAY BE USED AND DISCLOSED AND HOW YOU CAN GET ACCESS TO THIS INFORMATION. PLEASE REVIEW IT CAREFULLY.",
};

export const privacyPolicySections: { heading: string; blocks: PolicyBlock[] }[] = [
  {
    heading: "1. Uses and Disclosures for Treatment, Payment, and Health Care Operations",
    blocks: [
      "King Health Systems, Inc., may use or disclose your protected health information (PHI), for treatment, payment, and health care operations purposes with your written authorization. To help clarify these terms, here are some definitions:",
      {
        list: [
          ["“PHI” refers to information in your health record that could identify you."],
          ["“Treatment, Payment, and Health Care Operations”-Treatment is when we provide, coordinate, or manage your health care and other services related to your health care. An example would be when we consult with another health care provider, such as your family physician or another mental health provider.", "-Payment- is when we obtain reimbursement for your healthcare. Examples of payments are when we disclose your PHI to your health insurer to obtain reimbursement for your health care or to determine eligibility or coverage.", "-Health Care Operations are activities that relate to the performance and operation of the King Health Systems. Examples of health care operations are quality assessment and improvement activities, business-related matters such as audits and administrative services, and case management and care coordination."],
          ["“Use” applies only to activities within the clinic such as sharing, employing, applying, utilizing, examining, and analyzing information that identifies you."],
          ["“Disclosure” applies to activities outside of the clinic, such as releasing, transferring, or providing access to information about you to other parties."],
          ["“Authorization” is your written permission to disclose confidential mental health information. All other authorizations to disclose must be on a specific legally required form."],
        ],
      },
    ],
  },
  {
    heading: "2. Other Uses and Disclosures Requiring Authorization",
    blocks: [
      "King Health Systems may use or disclose PHI for purposes outside of treatment, payment, or health care operations when your appropriate authorization is obtained. In those instances when we are asked for information for purposes outside of treatment, payment, or health care operations, we will obtain an authorization from you before releasing this information.",
      "The King Health Systems will also need to obtain authorization before releasing your Psychotherapy Notes. “Psychotherapy Notes” are notes that have been made about a conversation during a private, group, joint, or family counseling session, which have been kept separate from the rest of your medical record. These notes are given a greater degree of protection than PHI.",
      "You may revoke all such authorizations at any time, provided each revocation is in writing. You may not revoke an authorization to the extent that (1) we have relied on that authorization; or (2) If the authorization was obtained as a condition of obtaining insurance coverage, law provides the insurer the right to contest the claim under the policy.",
    ],
  },
  {
    heading: "3. Uses and Disclosures without Authorization",
    blocks: [
      "King Health Systems may use or disclose PHI without your consent or authorization in the following circumstances:",
      {
        list: [
          ["Child Abuse- If there is reason to believe that a child has been subjected to abuse or neglect; we must report this belief to the appropriate authorities."],
          ["Adult and Domestic Abuse- King Health Systems may disclose protected health information regarding you if there is reasonable belief that you are a victim of abuse, neglect, self-neglect or exploitation."],
          ["Health Oversight Activities- If King Health Systems receives a subpoena from the Maryland Board of Examiners of Physicians, Psychologists, Social Workers, Professional Counselors, or any other Mental Health Board because they are investigating the Clinic or any staff member, we must disclose any PHI requested by the Board."],
          ["Judicial and Administrative Proceedings- If you are involved in a court proceeding and a request is made for information about your diagnosis and treatment or the records thereof, such information is privileged under state law, and King Health Systems will not release your information without your written authorization or a court order. The privilege does not apply when you are being evaluated for a third party or where the evaluation is court ordered. You will be informed in advance if this is the case."],
          ["Serious Threat to Health or Safety- If you communicate a specific threat of imminent harm against another individual or if any King Health Systems staff member believes that there is a clear, imminent risk of physical or mental injury being inflicted against another individual, we may make disclosures that we believe are necessary to protect that individual from harm. If King Health Systems staff believes that you present an imminent, serious risk of physical or mental injury or death to yourself, we may make disclosures that we consider necessary to protect you from harm."],
        ],
      },
    ],
  },
  {
    heading: "4. Patient’s Rights and Clinical Staff’s Duties",
    blocks: [
      { subheading: "Patient’s Rights:" },
      {
        list: [
          ["Right to Request Restrictions – You have the right to request restrictions on certain uses and disclosures of protected health information. However, King Health Systems is not required to agree to a restriction you request."],
          ["Right to Receive Confidential Communications by Alternative Means and at Alternative Locations – You have the right to request and receive confidential communications of PHI by alternative means and at alternative locations. (For example, you may not want a family member to know that you are being seen at the Clinic. On your request, we will send your bills or other information to another address)"],
          ["Right to Inspect and Copy – You have the right to inspect or obtain a copy ( or both) of PHI in the mental health and billing records used to make decisions about you as long as the PHI is maintained in the record. King Health Systems may deny your access to PHI under certain circumstances, but in some cases you may have this decision reviewed. You have the right to obtain a copy (or both) of Psychotherapy Notes unless we believe disclosure of the record will be injurious to your health. On your request, your mental health provider will discuss with you the details of the request and denial process for both PHI and Psychotherapy Notes."],
          ["Right to Amend – You have the right to request an amendment of PHI for as long as the PHI is maintained in the record. King Health Systems may deny your request. On your request, a staff member will discuss the details of the amendment process."],
          ["Right to Accounting – You generally have the right to receive an accounting of disclosures of PHI. On your request, a staff member will discuss the details of the accounting process with you."],
          ["Right to a Paper Copy – You have the right to obtain a paper copy of the notice upon request, even if you have agreed to receive the notice electronically."],
        ],
      },
      { subheading: "King Health Systems Staff Duties" },
      {
        list: [
          ["King Health Systems is required by law to maintain the privacy of PHI and to provide you with a notice of our legal duties and privacy practices with respect to PHI."],
          ["We reserve the right to change the privacy policies and practices described in this notice. Unless we notify you of such changes, however, we are required to abide by the terms currently in effect."],
          ["If we revise our policies and procedures, we will inform you verbally and/or in writing during the session following the revision."],
        ],
      },
    ],
  },
  {
    heading: "5. Questions and Complaints",
    blocks: [
      {
        list: [
          ["If you have questions about this notice, disagree with a decision made about access to your records, or have other concerns about your privacy rights, you may contact the Clinical Director at 410-578-4340."],
          ["If you believe that your privacy rights have been violated and wish to file a complaint with the clinic, you may send your written complaint to King Health Systems, Inc., 3502 W Rogers Avenue, Suite 1, Baltimore, MD 21215."],
          ["You may also send a written complaint to the Secretary of the U.S. Department of Health and Human Services. The person listed above can provide you with the appropriate address upon request."],
          ["You have specific rights under the Privacy Rule. King Health Systems will not retaliate against you for exercising your right to file a complaint."],
        ],
      },
    ],
  },
  {
    heading: "6. Effective Date, Restrictions, and Changes to Privacy Policy",
    blocks: [
      "This notice took effect in February 2005. King Health Systems reserves the right to change the terms of this notice provisions effective for all PHI that we maintain. We will provide you with a revised notice either verbally and/or in writing by, at the latest, during the session following the time of the revision.",
    ],
  },
];
