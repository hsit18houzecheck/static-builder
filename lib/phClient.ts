import { PostHog } from "posthog-node";

export const phClient = new PostHog(process.env.POSTHOG_KEY || "", {
  host: "https://us.i.posthog.com",
  featureFlagsRequestTimeoutMs: 10000,
});
