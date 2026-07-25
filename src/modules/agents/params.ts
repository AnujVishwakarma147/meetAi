import { parseAsInteger, parseAsString } from "nuqs";

import { DEFAULT_PAGE } from "@/constants";

export const agentsFilterParsers = {
  page: parseAsInteger.withDefault(DEFAULT_PAGE),
  search: parseAsString.withDefault(""),
};
