import { createUser, getUser, getUsers } from "src/lib/db/queries/users";
import { readConfig, setUser } from "../config";

export async function handlerLogin(cmdName: string, ...args:string[]){
    if(args.length !== 1){
        throw new Error(`usage: ${cmdName} <name>`);
    }
    const userName = args[0];
    let user = await getUser(userName);
    if(user === undefined) {throw Error("User " + userName + " not found in database")}
    setUser(userName);
    console.log("Logged in as " + userName);
}

export async function handlerRegister(cmdName: string, ...args:string[]){
    if(args.length !== 1){
        throw new Error(`usage: ${cmdName} <name>`);
    }
    const userName = args[0];
    await createUser(userName).catch((error) => {throw Error("Failed to register as " + userName,{cause:error})});
    setUser(userName);
    console.log("User " + userName + " was successfully created");
}

export async function handlerGetUsers(cmdName: string, ...args:string[]){
    if(args.length !== 0){
        throw new Error(`usage: ${cmdName}`);
    }
    const currentUserName = readConfig().currentUserName;
    const users = await getUsers().catch((error) => {throw Error("Failed to get users")});
    for(let user of users){
        console.log("* " + user.name + (user.name == currentUserName ? " (current)" : ""));
    }
}