import { components } from "./_generated/api";
import { query } from "./_generated/server";

// TEMPORARY debug helper (Phase 0 audit). Remove after diagnosis.
export const jwks = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.runQuery(components.betterAuth.adapter.findMany, {
      model: "jwks",
      paginationOpts: { numItems: 10, cursor: null },
    });
  },
});

export const sessions = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.runQuery(components.betterAuth.adapter.findMany, {
      model: "session",
      paginationOpts: { numItems: 5, cursor: null },
    });
  },
});
