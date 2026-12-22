import { createUser, getUser } from "./lib/db/queries/users";

async function test(){
    let user = await createUser("haha");
    console.log(user);
    user = await getUser("haha");
    let user2 = await getUser("haha2");
    console.log("test");
    console.log(user);
    console.log(user2);
    return;
}

await test();