import { readConfig } from "src/config";
import { fetchFeed } from "src/feed";
import { createFeedFollow } from "src/lib/db/queries/feed_follows";
import { createFeed, getFeeds } from "src/lib/db/queries/feeds";
import { getUser, getUserFromID } from "src/lib/db/queries/users";

export async function handlerAgg(cmdName: string, ...args: string[]){
    if(args.length !== 0){
        throw new Error(`usage: ${cmdName}`);
    }
    const feed = await fetchFeed("https://www.wagslane.dev/index.xml");
    console.log(JSON.stringify(feed));
}

export async function handlerAddFeed(cmdName: string, ...args: string[]){
    if(args.length !== 2){
        throw new Error(`usage: ${cmdName} <name> <url>`);
    }
    const name = args[0];
    const url = args[1];
    const currentUserName = readConfig().currentUserName;
    const currentUser = await getUser(currentUserName).catch(() => {throw Error("Couldnt get user")});
    const feed = await createFeed(name,url,currentUser.id).catch(() => {throw Error("Couldnt create feed")});
    await createFeedFollow(currentUser.id,feed.id).catch(() => {throw Error("Couldnt create follow record")});
    console.log("Created feed with name " + name + " and url " + url);
}

export async function handlerFeeds(cmdName: string, ...args: string[]){
    if(args.length !== 0){
        throw new Error(`usage: ${cmdName}`);
    }
    const feeds = await getFeeds().catch(() => {throw Error("Failed to get feeds")});
    for(let feed of feeds){
        const user = await getUserFromID(feed.user_id);
        console.log(` * ${feed.name} , ${feed.url} , ${user.name}`);
    }
}