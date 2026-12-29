import { APP_URL } from "@/lib/contact";

/** The hosted app's address without the scheme, for copy. */
export const APP_HOST = APP_URL.replace("https://", "");

/** What the beta costs, worded the same on every page that says it. */
export const BETA_FREE = "Free while it’s in beta";

/** Where beta testers use takewon: hosted, team features on, nothing to install. */
export const HOSTED_BETA = "The beta runs on takewon hosted, with the team features on: we run it for you, so there’s nothing to install.";

/** What your own copy is without a licence key. */
export const OWN_COPY = "Your own copy runs as the free Community edition: one person per team and no team features, unless you add a licence key.";

/** The exception to every "no AI on each video" line: steps that pick or write use AI. */
export const AI_EXCEPTION = "Steps that pick or write, like Best Moments, use AI once per video.";
