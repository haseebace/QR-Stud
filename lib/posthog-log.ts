import posthog from "posthog-js";

type LogAttribute = string | number | boolean;

export const posthogLog = {
  info(body: string, attributes: Record<string, LogAttribute>) {
    posthog.logger.info(body, attributes);
  },
};
