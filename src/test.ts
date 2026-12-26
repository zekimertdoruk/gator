import { getViewSelectedFields } from "drizzle-orm";
import { readConfig } from "./config";
import { createUser, getUser } from "./lib/db/queries/users";
import { getFeed } from "./lib/db/queries/feeds";
import { PrintFeed } from "./feed";
import { exit } from "node:process";

async function test(){
    const user = await getUser(readConfig().currentUserName);
    const feed = await getFeed("adfgh",user.id);
    return PrintFeed(user,feed);
}

await test();
exit(0);