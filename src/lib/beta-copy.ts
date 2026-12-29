import { APP_URL } from "@/lib/contact";

/** The hosted app's address without the scheme, for copy. */
export const APP_HOST = APP_URL.replace("https://", "");

/** What the beta costs, worded the same on every page that says it. */
export const BETA_FREE = "Free while it’s in beta";

/** Where beta testers use takewon: hosted, nothing to install. */
export const HOSTED_BETA = "Beta testers use takewon hosted: we run it for them, so there’s nothing to install.";

/** The exception to every "no AI on each video" line: steps that pick or write use AI. */
export const AI_EXCEPTION = "Steps that pick or write, like Best Moments, use AI once per video.";
