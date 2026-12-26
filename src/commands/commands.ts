
type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;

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