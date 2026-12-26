import { ConsoleLogWriter } from "drizzle-orm";
import { readConfig } from "src/config";
import { createFeedFollow, getFeedFollowsForUser } from "src/lib/db/queries/feed_follows";
import { getFeedFromURL } from "src/lib/db/queries/feeds";
import { getUser } from "src/lib/db/queries/users";


export async function handlerFollow(cmdName: string, ...args: string[]){
    if(args.length !== 1){
        throw new Error(`usage: ${cmdName} <url>`);
    }
    const url = args[0];
    const currentUserName = readConfig().currentUserName;
    const currentUser = await getUser(currentUserName).catch(() => {throw Error("Failed to get user")});
    const feed = await getFeedFromURL(url).catch(() => {throw Error("Failed to get feed from url")});
    const feedFollow = await createFeedFollow(currentUser.id,feed.id).catch(() => {throw Error("Failed to create follow record")});
    console.log("Followed feed " + feedFollow.feed_name + " as user " + feedFollow.user_name);
}

export async function handlerFollowing(cmdName: string, ...args: string[]){
    if(args.length !== 0){
        throw new Error(`usage: ${cmdName}`);
    }
    const currentUserName = readConfig().currentUserName;
    const currentUser = await getUser(currentUserName).catch(() => {throw Error("Failed to get user")});
    const feedFollows = await getFeedFollowsForUser(currentUser.id).catch(() => {throw Error("Failed to get follow records")});
    for(let feedfollow of feedFollows){
        console.log("Following: " + feedfollow.feed_name);
    }
}