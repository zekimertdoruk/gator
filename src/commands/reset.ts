import { resetUsers } from "src/lib/db/queries/reset";

export async function handlerReset(cmdName: string, ...args:string[]){
    if(args.length !== 0){
        throw new Error(`usage: ${cmdName}`);
    }
    await resetUsers().catch((error) => {throw Error("Failed to reset users")});
    console.log("Reset users successfully");
}