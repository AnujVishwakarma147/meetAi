import "server-only";

import { TRPCError, initTRPC } from "@trpc/server";

import { auth } from "@/lib/auth";

interface CreateTRPCContextOptions {
  headers: Headers;
  session?: Awaited<ReturnType<typeof auth.api.getSession>>;
}

export const createTRPCContext = async (options: CreateTRPCContextOptions) => {
  const session =
    "session" in options
      ? options.session
      : await auth.api.getSession({ headers: options.headers });

  return { session };
};

type TRPCContext = Awaited<ReturnType<typeof createTRPCContext>>;

const t = initTRPC.context<TRPCContext>().create({
  errorFormatter({ shape }) {
    return shape;
  },
});

export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const baseProcedure = t.procedure;
export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.session) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }

  return next({
    ctx: {
      ...ctx,
      session: ctx.session,
    },
  });
});
