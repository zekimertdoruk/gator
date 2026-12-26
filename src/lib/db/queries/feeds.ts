import { db } from "..";
import { feeds } from "../schema";
import { and , eq } from "drizzle-orm";

export type Feed = typeof feeds.$inferSelect; // feeds is the table object in schema.ts

export async function createFeed(name: string, url : string, user_id : string) {
  const [result] = await db.insert(feeds).values({ name: name , url: url, user_id: user_id}).returning();
  return result;
}

export async function getFeed(name: string,user_id : string){
  const [result] = await db.select().from(feeds).where(and(eq(feeds.name,name),eq(feeds.user_id,user_id))).limit(1);;
  return result;
}

export async function getFeedFromURL(url : string){
  const [result] = await db.select().from(feeds).where(eq(feeds.url,url)).limit(1);;
  return result;
}

export async function getFeeds() {
  return await db.select().from(feeds);
}