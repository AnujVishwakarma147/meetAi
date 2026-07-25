import { useQueryStates } from "nuqs";

import { agentsFilterParsers } from "../params";

export const useAgentsFilters = () => {
  return useQueryStates(agentsFilterParsers, {
    clearOnDefault: true,
    history: "replace",
    scroll: false,
    shallow: true,
  });
};
