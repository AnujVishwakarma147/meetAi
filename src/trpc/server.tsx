import "server-only";

import { createTRPCOptionsProxy } from "@trpc/tanstack-react-query";
import { headers } from "next/headers";
import { cache } from "react";

import { getCurrentSession } from "@/lib/session";

import { createTRPCContext } from "./init";
import { makeQueryClient } from "./query-client";
import { appRouter } from "./routers/_app";

export const getQueryClient = cache(makeQueryClient);

const getTRPCContext = cache(async () =>
  createTRPCContext({
    headers: await headers(),
    session: await getCurrentSession(),
  }),
);

export const trpc = createTRPCOptionsProxy({
  ctx: getTRPCContext,
  router: appRouter,
  queryClient: getQueryClient,
});
