/* Blog posts, from the client's Google Docs (December 2026).
 * Inside strings, [label](href) is a link and **text** is bold (see
 * app/blog/Rich.tsx). Bracketed placeholders in the docs (instructor name,
 * reviewer, instructor notes) are left out until the client supplies them. */
type Faq = { q: string; a: string };

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id?: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "summary"; items: string[] }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  /** Title tag, used as is (no site suffix). */
  seoTitle: string;
  description: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  image: string;
  imageAlt: string;
  readMinutes: number;
  body: Block[];
  faqs: Faq[];
};

const AHA_BLS = "https://cpr.heart.org/en/cpr-courses-and-kits/healthcare-professional/basic-life-support-bls-training";

export const POSTS: Post[] = [
  {
    "slug": "cpr-for-childcare-providers-california",
    "title": "CPR and First Aid for Childcare Providers in California",
    "seoTitle": "CPR for Childcare Providers in California | DRZ",
    "description": "CPR for childcare providers in California: who needs pediatric first aid and CPR, which cards count, 2-year renewal and the October 2027 change.",
    "excerpt": "Who needs pediatric CPR and first aid in California childcare, which cards count, the 2026 anaphylaxis rule and the October 2027 change for all staff.",
    "category": "Childcare & Schools",
    "date": "2026-12-11",
    "image": "/images/childcare.webp",
    "imageAlt": "A childcare teacher reading a book to preschool children in a classroom",
    "readMinutes": 8,
    "body": [
      {
        "type": "note",
        "text": "DRZ Emergency Response Training teaches American Heart Association (AHA) courses, including Pediatric First Aid CPR AED. This is general information, not legal or licensing advice. Rules checked December 11, 2026."
      },
      {
        "type": "p",
        "text": "CPR for childcare providers in California means current pediatric CPR and pediatric first aid cards, renewed every two years. Licensed centers and family child care homes must meet this rule, and it expands to far more staff on October 1, 2027."
      },
      {
        "type": "summary",
        "items": [
          "**What you need:** Pediatric first aid and pediatric CPR, with anaphylaxis covered",
          "**Who needs it now:** At least one director or teacher per center, and family child care home licensees who provide care",
          "**Coming October 1, 2027:** All staff who provide care in licensed facilities",
          "**Renewal:** Every 2 years, with no lapse"
        ]
      },
      {
        "type": "h2",
        "text": "CPR for childcare providers: who needs it"
      },
      {
        "type": "p",
        "text": "The answer depends on the date. A 2026 law widened the rule, and a second law pushed that wider rule back to October 2027."
      },
      {
        "type": "table",
        "head": [
          "Setting",
          "Until September 30, 2027",
          "From October 1, 2027"
        ],
        "rows": [
          [
            "Child care center",
            "At least one director or teacher",
            "All staff who provide care"
          ],
          [
            "Family child care home",
            "Licensees who provide care",
            "Licensees and all staff who provide care"
          ],
          [
            "Substitute adults in family child care homes",
            "Not named in the interim training rule",
            "Required"
          ]
        ]
      },
      {
        "type": "p",
        "text": "The Department of Social Services explains the dates in [Provider Information Notice 26-11-CCP](https://cdss.ca.gov/Portals/9/CCLD/PINs/2026/CCP/PIN%2026-11-CCP.pdf). Staff covered by the new rule need their training by October 1, 2027."
      },
      {
        "type": "p",
        "text": "There is also a daily coverage rule. At least one staff member with current pediatric CPR and first aid cards must be present whenever children are at the facility, and must be with them on offsite activities."
      },
      {
        "type": "p",
        "text": "That rule appears in [Health and Safety Code section 1596.866](https://law.justia.com/codes/california/code-hsc/division-2/chapter-3-4/article-2/section-1596-866/) and, for centers, in [Title 22 section 101216](https://www.law.cornell.edu/regulations/california/22-CCR-101216). Plan your schedule around breaks, sick days and field trips, not only a normal day."
      },
      {
        "type": "h2",
        "text": "California childcare licensing requirements for health training"
      },
      {
        "type": "p",
        "text": "CPR and first aid are part of a larger package. State law calls for at least 15 hours of health and safety training."
      },
      {
        "type": "table",
        "head": [
          "Training",
          "How often",
          "Accepted source"
        ],
        "rows": [
          [
            "Pediatric first aid",
            "Every 2 years",
            "See the card rules below"
          ],
          [
            "Pediatric CPR",
            "Every 2 years",
            "See the card rules below"
          ],
          [
            "Preventive health practices",
            "Once",
            "EMS Authority (EMSA) approved program or accredited college"
          ],
          [
            "Childhood nutrition, 1 hour",
            "Applies to licenses issued on or after January 1, 2016",
            "Part of the health and safety training"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Preventive health practices covers infectious disease, childhood injury prevention and, for newer licenses, lead exposure. A pediatric CPR and first aid class does not replace it."
      },
      {
        "type": "p",
        "text": "From October 1, 2027, covered staff must also complete 12 hours of continuing education each year. This is separate from your CPR and first aid renewal."
      },
      {
        "type": "h2",
        "text": "Which pediatric CPR and first aid cards count"
      },
      {
        "type": "p",
        "text": "State law names three sources for course completion cards: the American Red Cross, the American Heart Association and programs approved by EMSA. Courses offered or approved by an accredited college or university also count."
      },
      {
        "type": "p",
        "text": "One detail needs care. A state regulation, [Title 22 section 100016](https://www.law.cornell.edu/regulations/california/22-CCR-100016), lists the AHA for pediatric CPR but not for pediatric first aid."
      },
      {
        "type": "p",
        "text": "The statute, section 1596.866, names the AHA for both. Because the two texts differ, confirm with your licensing office before you book, especially if you are applying for a new license."
      },
      {
        "type": "p",
        "text": "Hours can differ too. [EMSA](https://emsa.ca.gov/Childcare_Provider/) describes its child care renewal training as 4 hours of pediatric first aid plus 4 hours of pediatric CPR, while other accepted courses may run shorter."
      },
      {
        "type": "p",
        "text": "Format matters as well. The statute bars home study courses, and it names approved online courses only for pediatric first aid and preventive health."
      },
      {
        "type": "p",
        "text": "Use this checklist before you pay for any class:"
      },
      {
        "type": "ul",
        "items": [
          "The course says pediatric, and covers both infants and children",
          "You will practice CPR on manikins and pass a skills test with an instructor",
          "Both first aid and CPR appear on the card or cards",
          "Anaphylaxis and epinephrine auto-injectors are covered",
          "Your licensing office or employer accepts that issuer and format"
        ]
      },
      {
        "type": "h2",
        "text": "The anaphylaxis rule that started in 2026"
      },
      {
        "type": "p",
        "text": "Since January 1, 2026, covered providers must get a pediatric first aid or pediatric CPR course that teaches how to prevent and treat anaphylaxis. This includes emergency use of an epinephrine auto-injector."
      },
      {
        "type": "p",
        "text": "Did you finish your course on or before December 31, 2025 without that topic? You need it at your next renewal."
      },
      {
        "type": "p",
        "text": "From January 1, 2028, pediatric first aid and CPR courses must include this instruction. The [AHA Heartsaver Pediatric course](https://cpr.heart.org/en/cpr-courses-and-kits/heartsaver/heartsaver-pediatric-training/heartsaver-pediatric-first-aid-cpr-aed-resources) already lists allergic reactions and how to use an epinephrine pen."
      },
      {
        "type": "h2",
        "text": "What our pediatric course covers"
      },
      {
        "type": "p",
        "text": "Our [Pediatric First Aid, CPR and AED class](/courses/pediatric-first-aid-cpr-aed) takes about 5 to 7 hours. You practice on manikins, finish a hands-on skills test and receive an AHA card that is valid for two years."
      },
      {
        "type": "p",
        "text": "Topics include:"
      },
      {
        "type": "ul",
        "items": [
          "Infant and child CPR, and AED use",
          "Choking relief",
          "Allergic reactions and asthma",
          "Bleeding, burns, bites and stings",
          "Seizures, fever and dehydration",
          "Preventing childhood injuries"
        ]
      },
      {
        "type": "p",
        "text": "You can take it in a classroom, as blended learning or onsite. If you want to avoid questions about online study, choose the full classroom or onsite format."
      },
      {
        "type": "h2",
        "text": "Pediatric CPR and first aid renewal"
      },
      {
        "type": "p",
        "text": "Both parts must be renewed every two years and stay current at all times. Book one to two months early so a full class or a sick day does not leave a gap."
      },
      {
        "type": "p",
        "text": "Take these steps for each staff member:"
      },
      {
        "type": "ol",
        "items": [
          "Write down the issuer and expiry date on each card.",
          "Note whether the last course covered anaphylaxis.",
          "Set a reminder 60 days before expiry.",
          "Keep a copy of the new card ready for your licensing analyst."
        ]
      },
      {
        "type": "p",
        "text": "Preventive health practices does not need this two-year renewal. Keep that certificate on file anyway, since it is your proof."
      },
      {
        "type": "h2",
        "text": "Preparing your whole team for October 2027"
      },
      {
        "type": "p",
        "text": "October 2027 sounds far away, but a center with many staff cannot train everyone in one week. Spreading sessions across the year keeps classrooms covered."
      },
      {
        "type": "p",
        "text": "Start with a roster. Mark who has no card, whose card expires before October 2027 and who still needs anaphylaxis training."
      },
      {
        "type": "p",
        "text": "Then group those people into one or two training dates. Our [onsite group training](/group-training) brings manikins and AED trainers to your center, for up to 18 people per day."
      },
      {
        "type": "p",
        "text": "Travel within Los Angeles County is included, and a fee may apply outside it. Pricing is per person, and you receive a written quote before you book."
      },
      {
        "type": "h2",
        "text": "Book your childcare CPR class"
      },
      {
        "type": "p",
        "text": "CPR for childcare providers is a licensing rule and a practical skill you hope never to use. Check your card dates this week, and confirm your format and issuer before you book."
      },
      {
        "type": "p",
        "text": "[Reserve a seat in a pediatric class](/schedule#reserve), or ask for a [group quote](/group-training) for your center."
      }
    ],
    "faqs": [
      {
        "q": "Do nannies and babysitters need this training by law?",
        "a": "The rules above apply to licensed centers and family child care homes. Families and agencies often set their own requirements for private caregivers, so ask before you book."
      },
      {
        "q": "Does an adult CPR card from my last job count?",
        "a": "Not for this requirement. Childcare licensing asks for pediatric CPR and pediatric first aid."
      },
      {
        "q": "I took these courses at college. Do they count?",
        "a": "They can, if an accredited college or university offered or approved them. Keep your certificate, card or certified transcript, and check that your certification is still current."
      },
      {
        "q": "Can parents join the pediatric class?",
        "a": "Yes. The class suits parents and caregivers as well as childcare staff."
      },
      {
        "q": "What should I bring to class?",
        "a": "Bring a photo ID and wear clothes you can kneel in. Blended students should also bring the online completion certificate."
      },
      {
        "q": "How do I find out the class price?",
        "a": "Call (626) 786-3632 for current rates. Groups get discounts, and businesses can request an invoice."
      }
    ]
  },
  {
    "slug": "cpr-for-dental-assistants-bls-requirements",
    "title": "CPR for Dental Assistants: BLS Requirements for Dental Offices",
    "seoTitle": "CPR for Dental Assistants: BLS Requirements | DRZ",
    "description": "CPR for dental assistants in California: which BLS card counts, when new hires need it, 2-year renewal and onsite training for dental teams.",
    "excerpt": "Which BLS card California dental assistants need, the one-year rule for new hires, what the Dental Board accepts, 2-year renewal and onsite team training.",
    "category": "Nursing & Healthcare",
    "date": "2026-12-11",
    "image": "/images/dental-team.webp",
    "imageAlt": "A dentist and dental assistant treating a patient in a dental office",
    "readMinutes": 7,
    "body": [
      {
        "type": "note",
        "text": "DRZ Emergency Response Training teaches American Heart Association (AHA) courses, including BLS. This is general information, not legal or licensing advice."
      },
      {
        "type": "p",
        "text": "CPR for dental assistants in California means Basic Life Support (BLS) with an in-person skills test. Unlicensed assistants, registered dental assistants (RDAs) and the offices that employ them each have duties to meet."
      },
      {
        "type": "summary",
        "items": [
          "**Course to take:** BLS, such as the AHA BLS Provider course",
          "**Hands-on:** Required for license renewal. Online-only courses do not count.",
          "**Renewal:** Every 2 years",
          "**Office duty:** Employers must make sure unlicensed assistants keep BLS current"
        ]
      },
      {
        "type": "h2",
        "text": "CPR for dental assistants: what California requires"
      },
      {
        "type": "p",
        "text": "The rule depends on your role. Find yours below."
      },
      {
        "type": "table",
        "head": [
          "Role",
          "BLS requirement",
          "When"
        ],
        "rows": [
          [
            "Unlicensed dental assistant",
            "Current BLS certification",
            "Evidence due within one year of first employment, then kept current"
          ],
          [
            "RDA and RDA in Extended Functions",
            "BLS course for license renewal",
            "Each 2-year renewal period"
          ],
          [
            "Dental Sedation Assistant and Orthodontic Assistant permit holders",
            "BLS course for permit renewal",
            "Each 2-year renewal period"
          ],
          [
            "Staff directly caring for moderate sedation patients",
            "Current basic cardiac life support (CPR) certification",
            "Renewed every 2 years"
          ]
        ]
      },
      {
        "type": "p",
        "text": "For unlicensed assistants, [Business and Professions Code section 1750](https://california.public.law/codes/business_and_professions_code_section_1750) splits the duty. The assistant keeps the certification current, and the employer makes sure that happens."
      },
      {
        "type": "p",
        "text": "One year is the outer limit in state law, and your office can ask for a card sooner. You also need current BLS before you take a board-approved coronal polishing course."
      },
      {
        "type": "p",
        "text": "Sedation raises the stakes for the dentist. Under [section 1682](https://california.public.law/codes/business_and_professions_code_section_1682), it is unprofessional conduct to use uncertified staff in the direct care of moderate sedation patients."
      },
      {
        "type": "h2",
        "text": "Which BLS courses count"
      },
      {
        "type": "p",
        "text": "The [Dental Board of California](https://www.dbc.ca.gov/licensees/assistant_continuing_education.shtml) accepts BLS from the American Heart Association or the American Red Cross. It also accepts courses approved by the American Safety and Health Institute, ADA CERP or AGD PACE."
      },
      {
        "type": "p",
        "text": "The provider name is only half the test. Under [16 CCR 1016](https://www.law.cornell.edu/regulations/california/16-CCR-1016), the course must include a live, in-person skills practice session, a skills test and a written exam."
      },
      {
        "type": "p",
        "text": "It must also cover these skills:"
      },
      {
        "type": "ul",
        "items": [
          "Adult and pediatric CPR, including two-rescuer scenarios",
          "Choking relief for adults, children and infants",
          "Using an automated external defibrillator (AED) with CPR"
        ]
      },
      {
        "type": "p",
        "text": "Blended learning can meet the hands-on rule because it ends with an in-person session. With the AHA option, you finish HeartCode BLS online and then complete your skills with an instructor."
      },
      {
        "type": "p",
        "text": "Not sure why a general CPR class may fall short? Our guide to [BLS vs Heartsaver](/blog/cpr-for-nurses-aha-bls-vs-heartsaver) explains the difference."
      },
      {
        "type": "p",
        "text": "If you also hold Dental Assisting National Board (DANB) certification, check its list of [accepted CPR providers](https://danb.org/certification/cpr-providers). DANB requires a hands-on exam too."
      },
      {
        "type": "h2",
        "text": "What dental offices must track for compliance"
      },
      {
        "type": "p",
        "text": "A missed expiry date is easy to avoid with one shared list. Keep these details for every team member:"
      },
      {
        "type": "table",
        "head": [
          "Track this",
          "Why it matters"
        ],
        "rows": [
          [
            "Hire date",
            "Starts the one-year clock for unlicensed assistants"
          ],
          [
            "Role and permits",
            "Decides which rule applies"
          ],
          [
            "Course name and issuer",
            "Shows the course is one the Board accepts"
          ],
          [
            "Card expiry date",
            "Prevents a lapse"
          ],
          [
            "Copy of the card",
            "Gives you proof on file"
          ],
          [
            "Sedation duties",
            "Flags who must be certified before assisting"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Employers must keep evidence that an unlicensed assistant meets certification requirements for as long as they work there. Licensees have their own duty to keep continuing education certificates for three renewal periods."
      },
      {
        "type": "p",
        "text": "Set a reminder 60 days before each expiry date. That leaves room to find a class date without pulling people off a full schedule."
      },
      {
        "type": "h2",
        "text": "Dental assistant BLS renewal every 2 years"
      },
      {
        "type": "p",
        "text": "An AHA BLS Provider card is valid for two years. Book your renewal one to two months before it expires."
      },
      {
        "type": "p",
        "text": "Watch two dates, because your BLS card and your dental license may not expire in the same month. Your renewal course must fall within the license period, and your certification should stay current."
      },
      {
        "type": "p",
        "text": "BLS can count for up to four continuing education units toward the 25 units that RDAs need. Check what your certificate shows and confirm unit questions with the Board."
      },
      {
        "type": "h2",
        "text": "Onsite BLS training for dental teams"
      },
      {
        "type": "p",
        "text": "Onsite training puts your whole team on one date, in your own space. It also gives everyone the same expiry month, which makes tracking far simpler."
      },
      {
        "type": "p",
        "text": "Our [onsite group training](/group-training) works like this:"
      },
      {
        "type": "ul",
        "items": [
          "We bring the manikins, AED trainers and supplies",
          "Up to 18 people can train in a day",
          "Travel within Los Angeles County is included, and a fee may apply outside it",
          "Pricing is per person, and you get a written quote before booking"
        ]
      },
      {
        "type": "p",
        "text": "The [BLS Provider course](/courses/bls) takes about 3 to 4 hours. It covers high-quality CPR, AED use, bag-mask ventilation and team response."
      },
      {
        "type": "p",
        "text": "Before class day, settle a few office basics. Decide who calls 911, who gets the AED and oxygen, and how you will reach a patient in the chair."
      },
      {
        "type": "h2",
        "text": "Get your dental team certified"
      },
      {
        "type": "p",
        "text": "CPR for dental assistants comes down to the right BLS course, real hands-on practice and a date you do not miss. Check your card today, then add its expiry to the office calendar."
      },
      {
        "type": "p",
        "text": "[Reserve a BLS seat](/schedule#reserve) or call [(626) 786-3632](tel:+16267863632). Dental offices can request a group quote for onsite training."
      }
    ],
    "faqs": [
      {
        "q": "Do front desk staff in a dental office need BLS?",
        "a": "The state rules above focus on dental assistants and staff involved in sedation care. For front office roles, follow office policy, and ask whether a Heartsaver CPR AED class is enough."
      },
      {
        "q": "Can an ACLS card replace my BLS card?",
        "a": "Do not assume it will. The Board's renewal rule names BLS courses, so keep a current BLS card even if you hold advanced training."
      },
      {
        "q": "What if my BLS card has already expired?",
        "a": "Tell your employer and book a class right away. The rules ask for current certification, so do not count on a grace period."
      },
      {
        "q": "What should I bring to class?",
        "a": "Bring a photo ID and wear clothes you can kneel in. Blended students should also bring the online completion certificate."
      },
      {
        "q": "Will I get my card the same day?",
        "a": "We issue the card after class once the roster is processed. We will tell you when to expect it."
      },
      {
        "q": "How do dental assisting students meet the requirement?",
        "a": "Start with your program handbook. Schools can set their own deadlines and accepted providers, which may be stricter than the state rule."
      }
    ]
  },
  {
    slug: "cpr-for-nursing-students-bls-before-clinicals",
    title: "CPR for Nursing Students: What Your Program Requires Before Clinicals",
    seoTitle: "CPR for Nursing Students: What Your Program Requires | DRZ",
    description:
      "Nursing students usually need AHA BLS Provider before clinicals. See what programs require, when to book, and BLS class options in LA County.",
    excerpt:
      "Most nursing programs require the AHA BLS Provider card before clinicals. Here is what programs ask for, which formats count and when to book.",
    category: "Nursing & Healthcare",
    date: "2026-12-09",
    image: "/images/cpr-practice.webp",
    imageAlt: "Nursing students practicing CPR compressions on manikins in a BLS class",
    readMinutes: 7,
    body: [
      { type: "note", text: "Disclosure: DRZ teaches AHA BLS classes in Los Angeles County. Every program rule below links to the school's own page, so you can check it yourself." },
      { type: "p", text: "Most nursing programs require the American Heart Association (AHA) BLS Provider card before you start clinicals. It is the healthcare-provider CPR course, and it includes a hands-on skills test. A general CPR or Heartsaver card usually will not count, and an online-only card is often rejected. Your program handbook has the final word, so read its exact wording before you book a class." },
      {
        type: "summary",
        items: [
          "**Usual requirement:** AHA BLS Provider (also called BLS for Healthcare Providers).",
          "**Format:** classroom, or blended with an in-person skills session. Online-only is often rejected.",
          "**Validity:** two years, so check that it covers your whole program.",
          "**Timing:** deadlines vary, from two months before the semester to day one.",
        ],
      },
      { type: "h2", text: "What nursing programs usually require" },
      { type: "p", text: "Programs publish the card they accept, who must issue it and when it is due. The examples below are the ones we could read directly. Policies change, so treat these as examples and confirm yours." },
      {
        type: "table",
        head: ["Program", "What it says", "Source"],
        rows: [
          ["University of Pittsburgh School of Nursing", "AHA BLS for Healthcare Providers before clinicals; Heartsaver and online-only courses not accepted; Red Cross BLS accepted", "[CPR requirements](https://www.nursing.pitt.edu/sites/default/files/cpr_requirements.pdf)"],
          ["Mt. San Antonio College, ADN", "BLS Health Care Provider card from the AHA only, valid two years, submitted two months before the semester", "[BLS information](https://www.mtsac.edu/nursing/pdf/ADA-BLS-Info.pdf)"],
          ["Cerritos College, RN", "CPR for the healthcare provider backed by the AHA, current by day one, cannot be fully online", "[CPR and LA Fire Card](https://www.cerritos.edu/academics/divisions/health-occupations/registered-nurse/la-fire-card.htm)"],
          ["Glendale-area nursing page (glendale.edu)", "AHA BLS Provider card plus the LA County blue Fire Card", "[Health requirements](https://glendale.edu/academics/academic-divisions/health-sciences-division/nursing/nursing-resource-lab/health-requirements)"],
        ],
      },
      { type: "p", text: "The pattern is consistent: a healthcare-provider card, usually AHA, usually with a hands-on component. The details are not. Some programs accept Red Cross, others name the AHA only. Your handbook or clinical compliance checklist is the document to follow." },
      { type: "h2", text: "Why BLS and not Heartsaver" },
      { type: "p", text: "Heartsaver is the AHA course for people with little or no medical training. BLS is built for healthcare professionals and teaches two-rescuer team CPR and bag-mask ventilation, which patient care requires. Pitt's policy names Heartsaver as not accepted. We explain the skills difference in [CPR for Nurses: Why You Need AHA BLS, Not Heartsaver](/blog/cpr-for-nurses-aha-bls-vs-heartsaver)." },
      { type: "h2", text: "Online, blended or classroom: what counts" },
      { type: "p", text: `The AHA offers BLS as a [full classroom course or as blended learning](${AHA_BLS}), which pairs the online HeartCode BLS portion with a hands-on skills session. Programs that publish a rule on this, such as Pitt and Cerritos, do not accept courses completed entirely online. For the blended path:` },
      {
        type: "ol",
        items: [
          "Complete the online HeartCode BLS portion and keep the completion certificate.",
          "Book an in-person skills session with an authorized AHA instructor.",
          "Practice and pass the skills test, and bring photo ID.",
          "Receive your AHA course completion card (eCard) and submit it the way your program asks.",
        ],
      },
      { type: "p", text: "If you are not sure which format your school accepts, ask the clinical coordinator before you pay for either one." },
      { type: "h2", text: "When to get certified" },
      { type: "p", text: "Deadlines differ, so work backward from yours. Cerritos asks for a current card by day one of the program. Mt. SAC asks for it two months before the semester starts." },
      {
        type: "ol",
        items: [
          "Find the exact wording in your handbook or compliance checklist: card name, accepted issuers, format and due date.",
          "Book your class a few weeks before the deadline, which leaves room for a retake or a rescheduled session.",
          "Submit the card through the system your program uses.",
          "Note the expiration date. A two-year card can lapse before you graduate, and you may need to renew mid-program.",
        ],
      },
      { type: "h3", text: "The LA County Fire Card is a separate requirement" },
      { type: "p", text: "Los Angeles-area programs often list a second card next to BLS. The Cerritos page describes the LA Fire Card as a four-year blue card, certified by the Los Angeles Fire Department, from a hospital fire and life safety class for healthcare providers working in Los Angeles County. The Glendale-area page also lists the blue card. It is not the same as BLS, and a BLS class does not replace it. Ask your program where to take it. This post covers BLS only." },
      { type: "h3", text: "How to choose a BLS class" },
      {
        type: "ul",
        items: [
          "The instructor teaches through an authorized AHA training center, and you receive an AHA eCard.",
          "The course name matches your program's wording, such as BLS Provider or BLS for Healthcare Providers.",
          "The class includes an in-person skills test.",
          "A card issued on that date stays valid through your program dates.",
          "The class date lets you submit the card before your deadline.",
        ],
      },
      { type: "h2", text: "BLS for nursing students in Los Angeles County" },
      { type: "p", text: "DRZ Emergency Response Training teaches official AHA BLS Provider classes across Los Angeles County. You can choose a classroom class of about 3 to 4 hours, or a blended option that pairs the online portion with a shorter hands-on skills session. You pass a skills test with an AHA-certified instructor and receive an AHA course completion card. Nursing cohorts and student groups can ask us about group sessions, and we will confirm what is possible for your size and location." },
      {
        type: "ul",
        items: [
          "See the [BLS Provider course](/courses/bls) and the [class schedule](/schedule)",
          "Ask about [group training](/group-training) for your cohort",
          "Send your program's requirement through the [contact page](/contact) or call [(626) 786-3632](tel:+16267863632), and we will confirm the course that matches",
        ],
      },
    ],
    faqs: [
      { q: "Do nursing students need BLS or just CPR?", a: "Most programs name a healthcare-provider card, usually AHA BLS Provider. A general CPR card may not be accepted, so check your handbook for the exact course name." },
      { q: "Is Heartsaver accepted for nursing school?", a: "Often not. Pitt's School of Nursing says it will not accept AHA Heartsaver. Programs usually ask for a BLS card, so confirm with your clinical coordinator." },
      { q: "Can I take BLS online?", a: "Programs that publish a rule on this, such as Pitt and Cerritos, do not accept courses completed entirely online. The AHA's blended option includes an in-person skills session, which is the usual way to combine online learning with a valid card." },
      { q: "When should I get my BLS card?", a: "Before your first clinical rotation, and by your program's deadline. Cerritos asks for a current card by day one, and Mt. SAC asks for it two months before the semester. Check your own date." },
      { q: "Does Red Cross BLS count?", a: "It depends on the program. Pitt accepts American Red Cross BLS, and Mt. SAC accepts the AHA only. Ask which issuers your program lists." },
      { q: "Is the LA County Fire Card the same as BLS?", a: "No. The Fire Card is a separate card from a hospital fire and life safety class. Programs that require it list it separately from the BLS card." },
    ],
  },
  {
    slug: "cpr-for-nurses-aha-bls-vs-heartsaver",
    title: "CPR for Nurses: Why You Need AHA BLS, Not Heartsaver",
    seoTitle: "CPR for Nurses: Why You Need AHA BLS, Not Heartsaver | DRZ",
    description:
      "Nurses need AHA BLS Provider, not Heartsaver. See the skills difference, who requires it, renewal rules and LA County class options.",
    excerpt:
      "Nurses need the AHA BLS Provider course, not Heartsaver. See how the two differ, who actually requires BLS and how renewal works.",
    category: "Nursing & Healthcare",
    date: "2026-12-09",
    image: "/images/bls.webp",
    imageAlt: "A nurse practicing bag-mask ventilation on a manikin in an AHA BLS class",
    readMinutes: 8,
    body: [
      { type: "note", text: "Disclosure: DRZ teaches AHA BLS classes in Los Angeles County. We link every requirement below to its source so you can check it yourself." },
      { type: "p", text: "Nurses need the American Heart Association (AHA) BLS Provider course, not Heartsaver CPR. BLS is the AHA's course for healthcare professionals. Heartsaver is built for people with little or no medical training, such as teachers, coaches and office staff. When an employer, clinic or nursing program asks for \"CPR\" or \"BLS,\" a current AHA BLS Provider card is the safest answer. Confirm the exact wording with whoever asked for it." },
      {
        type: "summary",
        items: [
          "**Take:** AHA BLS Provider, with an in-person hands-on skills session (classroom or blended).",
          "**Valid for:** two years.",
          "**Heartsaver:** meant for the public, and some nursing programs reject it.",
          "**Who decides:** your employer, school or facility. The BRN's renewal requirements do not list the card.",
        ],
      },
      { type: "h2", text: "BLS vs Heartsaver: what nurses need to know" },
      { type: "p", text: `Both courses teach high-quality CPR and AED use, and both cards last two years. The difference is the audience and the depth. The AHA describes its [BLS course](${AHA_BLS}) as training for healthcare professionals, and its [Heartsaver CPR AED course](https://cpr.heart.org/en/cpr-courses-and-kits/heartsaver/heartsaver-cpr-aed-training) as training for people with limited or no medical training who need a card for work or other requirements.` },
      {
        type: "table",
        head: ["", "AHA BLS Provider", "AHA Heartsaver CPR AED"],
        rows: [
          ["Built for", "Nurses and other healthcare providers", "Teachers, coaches, workplace responders, the public"],
          ["Rescuer model", "Single rescuer and two-rescuer team CPR", "Mainly single rescuer"],
          ["Pulse check", "Taught as a healthcare-provider skill", "Not part of the lay-rescuer approach"],
          ["Bag-mask ventilation", "Yes", "No"],
          ["AED use", "Yes, in a healthcare setting", "Yes"],
          ["Accepted by nursing programs", "The usual standard", "Often rejected"],
          ["Card validity", "2 years", "2 years"],
        ],
        caption: "Course details can change with each AHA update, so check the current course description with your instructor.",
      },
      { type: "h2", text: "Who actually requires BLS for nurses" },
      { type: "p", text: "Many articles say the California Board of Registered Nursing (BRN) requires a BLS card. We could not find that in the Board's own rules. The BRN's [renewal page](https://www.rn.ca.gov/licensees/lic-renewal) lists 30 contact hours of continuing education, a fee, fingerprints and discipline reporting, and it does not mention a CPR or BLS card. The Washington State nursing board [says](https://nursing.wa.gov/node/729) its rules do not require RNs to hold CPR certification, and that employers and facilities decide. In practice, the requirement comes from three places:" },
      {
        type: "ul",
        items: [
          "**Your employer.** Hospitals, clinics and staffing agencies usually make a current BLS card a condition of hire. Read the exact wording in the job posting.",
          "**Your nursing program.** Programs name the card they accept. The University of Pittsburgh School of Nursing, for example, [accepts](https://www.nursing.pitt.edu/?p=99740) AHA BLS for Healthcare Providers and rejects Heartsaver and online-only courses.",
          "**Facility rules.** Licensing and accreditation rules for hospitals and surgical facilities can require CPR or ACLS training in specific units.",
        ],
      },
      { type: "p", text: "If your school gave you a CPR/AED card and a job posting asks for BLS, ask HR for the exact course name before you book a class. This is general information, not licensing advice. For questions about your California license, contact the BRN." },
      { type: "h2", text: "When Heartsaver can be enough" },
      { type: "p", text: "Some nurses hold roles that are not patient-facing, such as administration or education. If the job description does not mention BLS and the employer confirms that a CPR/AED card is enough, Heartsaver may be accepted. Get that in writing. If anyone says \"BLS,\" a Heartsaver card will not substitute." },
      { type: "h2", text: "What the AHA BLS class covers" },
      { type: "p", text: "The AHA BLS Provider course teaches you to work as a single rescuer and as part of a team. At DRZ, the [BLS course](/courses/bls) covers:" },
      {
        type: "ul",
        items: [
          "High-quality CPR for adults, children and infants",
          "AED use in a healthcare setting",
          "Bag-mask ventilation",
          "Two-rescuer and team-based resuscitation",
          "Choking relief for all ages",
          "Opioid-associated emergencies",
        ],
      },
      { type: "p", text: "The AHA updated the BLS course to reflect its [2025 guidelines](https://cpr.heart.org/-/media/CPR-Files/2025-documents-for-cpr-heart-edits-posting/Resources/2025-BLS-PI-Sheet-(1).pdf?sc_lang=en), so ask any provider which course version they teach." },
      { type: "h2", text: "Classroom or blended: both need hands-on skills" },
      { type: "p", text: "The AHA offers BLS as a full classroom course or as blended learning, which pairs the online HeartCode BLS portion with a hands-on skills session. Either way, you practice and prove your skills in person. Many employers and nursing programs reject cards earned entirely online, and the Pitt policy above is one example. DRZ offers BLS in the classroom (about 3 to 4 hours) and as a blended option that shortens your time in the room." },
      { type: "h2", text: "How long BLS lasts and when to renew" },
      { type: "p", text: `An AHA BLS card is [valid for two years](${AHA_BLS}). Book your renewal a month or two before it expires so a full shift schedule does not push you past the date. If your card has already lapsed, ask the training center whether it offers a renewal class or requires the full course, because policies vary.` },
      { type: "h2", text: "Does BLS count toward California RN continuing education?" },
      { type: "p", text: "Don't assume it does. California RNs need 30 contact hours of continuing education to renew. The BRN's [continuing education provider page](https://rn.ca.gov/applicants/cep-lic.shtml) lists basic CPR and BLS courses as unacceptable content, and it lists CPR and BLS instructor courses as acceptable. The AHA says CE credit may be available for some course options, but that does not mean the BRN accepts it for your license. Check with the Board before you count any hours." },
      { type: "h2", text: "BLS for nurses in Los Angeles County" },
      { type: "p", text: "DRZ Emergency Response Training teaches official AHA BLS Provider classes across Los Angeles County and neighboring counties. You complete a hands-on skills session with an AHA-certified instructor, and you receive an AHA course completion card when you pass. Clinics, dental offices and home-health teams can book onsite training for up to 18 people in a day, and we bring the manikins and AED trainers." },
      {
        type: "ul",
        items: [
          "See the [BLS Provider course](/courses/bls) and the [class schedule](/schedule)",
          "Ask about [onsite group training](/group-training) for your team",
          "Not sure which course your employer wants? Send us the requirement through the [contact page](/contact) or call [(626) 786-3632](tel:+16267863632), and we will confirm the match",
        ],
      },
    ],
    faqs: [
      { q: "Do nurses need BLS or just CPR?", a: "Nurses should take the AHA BLS Provider course. A general CPR or Heartsaver card does not cover the healthcare-provider skills that hospitals and nursing programs ask for, and some programs reject it outright." },
      { q: "Is Heartsaver CPR accepted for nursing school?", a: "Usually not. Programs commonly name AHA BLS for Healthcare Providers, and some, such as the University of Pittsburgh School of Nursing, say they will not accept Heartsaver. Check your program handbook before you book." },
      { q: "Does the California BRN require BLS to renew my RN license?", a: "The BRN's published renewal requirements list 30 hours of continuing education, a fee, fingerprints and discipline reporting, and they do not mention a BLS card. Your employer or school will usually be the one that requires it. Confirm with the Board for your own situation." },
      { q: "How long is an AHA BLS card valid?", a: "Two years. Plan your renewal before the expiration date." },
      { q: "Can I take BLS completely online?", a: "The AHA's blended option puts the online lesson together with an in-person skills session. A card earned with no hands-on component is rejected by many employers and nursing programs." },
      { q: "Does BLS count as continuing education for my RN license?", a: "The BRN lists basic CPR and BLS courses as unacceptable for continuing education, so do not count them toward your 30 hours unless the Board confirms." },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
