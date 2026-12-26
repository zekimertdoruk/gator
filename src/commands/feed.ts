import { scrapeFeeds } from "src/feed";
import { createFeedFollow } from "src/lib/db/queries/feed_follows";
import { createFeed, getFeeds } from "src/lib/db/queries/feeds";
import {  getUserFromID, User } from "src/lib/db/queries/users";

function parseDuration(durationStr: string){
    const regex = /^(\d+)(ms|s|m|h)$/;
    const match = durationStr.match(regex);
    if(!match){throw Error("invalid duration expression,expected <time><ms|s|m|h>");}
    const num = parseInt(match[1]);
    const unit = match[2];
    switch (unit) {
        case "ms":
            return num;
        case "s":
            return num * 1000;
        case "m":
            return num * 1000 * 60;
        case "h":
            return num * 1000 * 60 * 60;
        default:
            return -1;//Not possible
    }
}

function handleError(err: unknown) {
  console.error(
    `Error scraping feeds: ${err instanceof Error ? err.message : err}`,
  );
}

export async function handlerAgg(cmdName: string, ...args: string[]){
    if(args.length !== 1){
        throw new Error(`usage: ${cmdName} <time_between_reqs>`);
    }
    const time_between_reqs = args[0];
    const timeBetweenRequests = parseDuration(time_between_reqs);
    console.log(`Collecting feeds every ${time_between_reqs}...`)

    console.log(`Collecting feeds...`)
    scrapeFeeds().catch(handleError);
    const interval = setInterval(() => {
        console.log(`Collecting feeds...`)
        scrapeFeeds().catch(handleError);
    }, timeBetweenRequests);

    await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
        console.log("Shutting down feed aggregator...");
        clearInterval(interval);
        resolve();
    });
    });
}

export async function handlerAddFeed(cmdName: string,user:User, ...args: string[]){
    if(args.length !== 2){
        throw new Error(`usage: ${cmdName} <name> <url>`);
    }
    const name = args[0];
    const url = args[1];
    const feed = await createFeed(name,url,user.id).catch(() => {throw Error("Couldnt create feed")});
    await createFeedFollow(user.id,feed.id).catch(() => {throw Error("Couldnt create follow record")});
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