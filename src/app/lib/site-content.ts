/**
 * Official PAM Network content — About Us.
 *
 * Single source of truth for the wording supplied for the About Us section
 * (who we are, our story, vision, mission, core values, slogan and motto).
 * Pages and shared components import from here so the wording never drifts
 * between the home page, About page, hero, navbar and footer.
 */

export const PAM_NAME = "PAM Network";
export const PAM_FULL_NAME = "Papas and Mamas Association";

export const PAM_SLOGAN = "No Papa or Mama Should Stand Alone";
export const PAM_MOTTO = "School Fellowships Matter";

/**
 * Fellowship sign-up link — PASTE THE LINK HERE when it's ready.
 *
 * - Paste a normal share link (e.g. a Google Form "copy link" URL):
 *   every "Sign here" button on the site opens it in a new tab.
 * - Paste an embed link instead (e.g. a Google Form link ending in
 *   "?embedded=true"): the form is embedded inline on /fellowship#join
 *   and the buttons take visitors there.
 * - Leave it empty ("") and the buttons use the built-in registration
 *   form on /fellowship#register until the real link arrives.
 */
export const PAM_FELLOWSHIP_SIGNUP_URL = "";

export const PAM_WHO_WE_ARE: string[] = [
  "PAM Network (Papas and Mamas Association) is a Christian leadership network that brings together former and current Christian Union, Scripture Union and Campus Fellowship leaders, alongside students, mentors, churches and other institutions. The association seeks to establish a continuing support system for Christian leaders, so that relationships, mentorship and spiritual development experienced during school and university can continue beyond graduation.",
  "PAM recognizes the important role Papas and Mamas play in providing spiritual guidance, mentorship, leadership and support to students. It seeks to provide a platform where these leaders can connect, share experiences, strengthen one another and work together to build spiritually mature and effective Christian fellowships.",
];

/** Key groups the network brings together — drawn from "Who We Are". */
export const PAM_WHO_WE_ARE_GROUPS: string[] = [
  "Christian Union leaders",
  "Scripture Union leaders",
  "Campus Fellowship leaders",
  "Students",
  "Mentors",
  "Churches & institutions",
];

export const PAM_OUR_STORY: string[] = [
  "PAM Network emerged from the recognition that many Christian fellowship leaders — commonly known as Papas and Mamas — serve students and fellowships without a sufficiently structured platform for connection, mentorship and shared growth. Experiences gained in one fellowship are not always passed on, and transitions from secondary school to university can create gaps in mentorship and spiritual guidance. PAM seeks to bridge these gaps by connecting Papas and Mamas, current and former fellowship leaders, churches and institutions into a lasting network.",
  "The network seeks to support a continuing journey in which students are nurtured in secondary school, strengthened at university, prepared for the marketplace and encouraged to mentor and raise another generation.",
];

/**
 * The continuing journey described in "Our Story", as four stages.
 */
export const PAM_JOURNEY: { stage: string; description: string }[] = [
  { stage: "Secondary School", description: "Nurtured in secondary school" },
  { stage: "University", description: "Strengthened at university" },
  { stage: "Marketplace", description: "Prepared for the marketplace" },
  {
    stage: "Raising Another Generation",
    description: "Encouraged to mentor and raise another generation",
  },
];

export const PAM_VISION =
  "To build a united, spiritually mature and effective network of Papas and Mamas that strengthens Christian fellowships in campuses and schools across Uganda.";

export const PAM_MISSION =
  "To connect, equip and strengthen Papas and Mamas, Christian leaders and fellowships through mentorship, leadership development, discipleship, prayer, collaboration and strategic partnerships, empowering them to make a lasting impact on the next generation.";

export type CoreValue = {
  name: string;
  body: string;
};

export const PAM_CORE_VALUES: CoreValue[] = [
  { name: "Unity", body: "Working together as one Christian family." },
  { name: "Love", body: "Caring for and supporting one another." },
  {
    name: "Faithfulness",
    body: "Remaining committed to God's calling and purpose.",
  },
  {
    name: "Servant Leadership",
    body: "Leading through service, humility and responsibility.",
  },
  { name: "Mentorship", body: "Guiding and strengthening emerging leaders." },
  {
    name: "Collaboration",
    body: "Sharing knowledge, experience and resources.",
  },
  { name: "Integrity", body: "Practising honesty and accountability." },
  { name: "Excellence", body: "Pursuing quality in service and ministry." },
];
