import { and, eq, sql } from "drizzle-orm";
import { db } from "..";
import { feed_follows, feeds, users } from "../schema";

export type FeedFollow = typeof feed_follows.$inferSelect; 

export async function createFeedFollow(user_id:string,feed_id:string) {
    const [newFeedFollow] = await db.insert(feed_follows).values({user_id:user_id,feed_id:feed_id}).returning();
    const [selectResult] = await db.select({
        id: feed_follows.id,
        createdAt: feed_follows.createdAt,
        updatedAt: feed_follows.updatedAt,
        user_name: users.name,
        feed_name: feeds.name,
    }).from(feed_follows)
    .where(eq(feed_follows.id,newFeedFollow.id))
    .innerJoin(users,eq(feed_follows.user_id,users.id))
    .innerJoin(feeds,eq(feed_follows.feed_id,feeds.id));
    return selectResult;
}

export async function getFeedFollowsForUser(user_id:string){
    return await db.select({
        id: feed_follows.id,
        createdAt: feed_follows.createdAt,
        updatedAt: feed_follows.updatedAt,
        user_name: users.name,
        feed_name: feeds.name,
    }
    ).from(feed_follows)
    .where(eq(feed_follows.user_id,user_id))
    .innerJoin(users,eq(feed_follows.user_id,users.id))
    .innerJoin(feeds,eq(feed_follows.feed_id,feeds.id));
}

export async function removeFeedFollow(user_id: string, feed_url: string){
    const [feed] = await db.select().from(feeds).where(eq(feeds.url,feed_url)).limit(1);
    await db.delete(feed_follows).where(and(eq(feed_follows.user_id,user_id),eq(feed_follows.feed_id,feed.id)));
}

export async function markFeedFetched(feed_id: string){
    await db.update(feeds).set({lastFetchedAt: new Date()}).where(eq(feeds.id,feed_id));
}

export async function getNextFeedToFetch(){
    const [result] = await db.select().from(feeds).orderBy(sql`${feeds.lastFetchedAt} ASC NULLS FIRST`).limit(1);
    return result;
}
