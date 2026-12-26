import { readConfig } from "src/config";
import { getUser, User } from "src/lib/db/queries/users";

type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;

type UserCommandHandler = (
  cmdName: string,
  user: User,
  ...args: string[]
) => Promise<void>;

export function middlewareLoggedIn(handler: UserCommandHandler):CommandHandler{
    return async (cmdName:string,...args:string[]) => {
        const currentUserName = readConfig().currentUserName;
        const user = await getUser(currentUserName);
        return handler(cmdName,user,...args);
    }
};

export type CommandRegistry = Record<string,CommandHandler>

export function registerCommand(registry: CommandRegistry, cmdName: string, handler: CommandHandler){
    registry[cmdName] = handler;
}

export async function runCommand(registry: CommandRegistry, cmdName: string, ...args: string[]){
    if(!registry[cmdName]){
        throw Error("No command called " + cmdName);
    }
    await registry[cmdName](cmdName, ...args);
}