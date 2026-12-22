import { exit } from "node:process";
import { registerCommand, runCommand, type CommandRegistry } from "./command";
import { handlerLogin } from "./command_login";

function main() {
  
  const commandRegistry:CommandRegistry = {};
  registerCommand(commandRegistry,"login",handlerLogin);

  const args = process.argv.slice(2);
  if(args.length == 0){
    console.log("No arguments");
    exit(1);
  }

  const cmdName = args[0];
  const cmdArgs = args.slice(1);
  
  try{
    runCommand(commandRegistry,cmdName,...cmdArgs);
  }
  catch (error){
    if (error instanceof Error) {
    console.error(error.message); // Safe to access .message
    } else {
      console.error("An unexpected error occurred:", error);
    }
    exit(1);
  }
}

main();