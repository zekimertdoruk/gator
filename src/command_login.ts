import { setUser } from "./config";


export function handlerLogin(cmdName: string, ...args:string[]){
    if(args.length !== 1){
        throw new Error(`usage: ${cmdName} <name>`);
    }
    setUser(args[0]);
    console.log("Logged in as " + args[0]);
}