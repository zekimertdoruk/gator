import { eq } from "drizzle-orm";
import { db } from "..";
import { feed_follows, feeds, users } from "../schema";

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