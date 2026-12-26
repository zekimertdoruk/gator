import { and, asc, desc, eq, sql } from "drizzle-orm";
import { db } from "..";
import { feed_follows, feeds, posts } from "../schema";

export type Post =  typeof posts.$inferSelect;

export async function createPost(title: string, url: string, feed_id: string, description? : string, publishedAt? : Date){
    await db.insert(posts).values({title,url,feed_id,description,publishedAt}).onConflictDoNothing();
}

export async function getPostsForUser(user_id: string, numOfPosts : number){
    const userPosts = await db.select({
        id: posts.id,
        createdAt: posts.createdAt,
        updatedAt: posts.updatedAt,
        title: posts.title,
        url: posts.url,
        description: posts.description,
        publishedAt: posts.publishedAt,
        feedId: posts.feed_id,
    }).
    from(posts)
    .innerJoin(feed_follows,and(eq(posts.feed_id,feed_follows.feed_id),eq(feed_follows.user_id,user_id)))
    .orderBy(sql`${posts.publishedAt} DESC NULLS LAST`)
    .limit(numOfPosts);
    return userPosts;
}