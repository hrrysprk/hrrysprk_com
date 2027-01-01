/** Site-wide constants. Import from here instead of hard-coding values. */

/** Injected from package.json by vite.config.ts. */
declare const __APP_VERSION__: string;

export const APP_VERSION: string = __APP_VERSION__;
export const SITE_OWNER = 'Harpreet Singh';
export const SITE_URL = 'https://hrrysprk.com';

export const CONTACT = {
  location: 'Vancouver, BC, Canada',
  email: 'hrrysprk@gmail.com',
  githubUrl: 'https://github.com/hrrysprk',
  githubLabel: 'github.com/hrrysprk',
  linkedinUrl: 'https://linkedin.com/in/hrrysprk',
  linkedinLabel: 'linkedin.com/in/hrrysprk'
} as const;

/** Relative to the site base path; the query string busts the browser cache. */
export const RESUME_PATH = '/all_eyes_on_me_BI_v7_optimize.pdf';

export const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d83327.34088292407!2d-123.19394!3d49.257784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548673f143a94fb3%3A0xbb9196ea9b81f38b!2sVancouver%2C%20BC!5e0!3m2!1sen!2sca!4v1700000000000';
