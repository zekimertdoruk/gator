import { createFeedFollow, getFeedFollowsForUser, removeFeedFollow } from "src/lib/db/queries/feed_follows";
import { getFeedFromURL } from "src/lib/db/queries/feeds";
import { getPostsForUser } from "src/lib/db/queries/posts";
import { User } from "src/lib/db/queries/users";


export async function handlerFollow(cmdName: string, user: User , ...args: string[]){
    if(args.length !== 1){
        throw new Error(`usage: ${cmdName} <url>`);
    }
    const url = args[0];
    const feed = await getFeedFromURL(url).catch(() => {throw Error("Failed to get feed from url")});
    const feedFollow = await createFeedFollow(user.id,feed.id).catch(() => {throw Error("Failed to create follow record")});
    console.log("Followed feed " + feedFollow.feed_name + " as user " + feedFollow.user_name);
}

export async function handlerFollowing(cmdName: string, user: User, ...args: string[]){
    if(args.length !== 0){
        throw new Error(`usage: ${cmdName}`);
    }
    const feedFollows = await getFeedFollowsForUser(user.id).catch(() => {throw Error("Failed to get follow records")});
    for(let feedfollow of feedFollows){
        console.log("Following: " + feedfollow.feed_name);
    }
}

export async function handlerUnfollow(cmdName: string, user: User, ...args: string[]){
    if(args.length !== 1){
        throw new Error(`usage: ${cmdName} <url>`);
    }
    const url = args[0]
    await removeFeedFollow(user.id,url);
    console.log("Unfollowed " + url);   
}

export async function handlerBrowse(cmdName: string, user: User, ...args: string[]){
    if(args.length > 1){
        throw new Error(`usage: ${cmdName} or ${cmdName} <limit>`);
    }
    const limit = args.length == 1 ? parseInt(args[0]) : 2;
    const posts = await getPostsForUser(user.id,limit);
    for(let post of posts){
        console.log(post.url);  
        console.log(post.title);
        console.log(post.description);
        console.log();
    }
}