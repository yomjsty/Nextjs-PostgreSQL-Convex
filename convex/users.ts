import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const add = mutation({
    args: {
        userId: v.string(),
    },
    handler: async (ctx, args) => {
        if (
            await ctx.db
                .query("users")
                .filter((q) => q.eq(q.field("userId"), args.userId))
                .first()
        ) {
            return;
        }
        const userId = await ctx.db.insert("users", {
            userId: args.userId,
        });

        return userId;
    },
});
