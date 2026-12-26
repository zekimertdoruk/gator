import { exit } from "node:process";
import { middlewareLoggedIn, registerCommand, runCommand, type CommandRegistry } from "./commands/commands";
import { handlerGetUsers, handlerLogin, handlerRegister } from "./commands/users";
import { handlerReset } from "./commands/reset";
import { handlerAddFeed, handlerAgg, handlerFeeds } from "./commands/feed";
import { handlerBrowse, handlerFollow, handlerFollowing, handlerUnfollow } from "./commands/follow";

async function main() {
  
  const commandRegistry:CommandRegistry = {};
  registerCommand(commandRegistry,"login",handlerLogin);
  registerCommand(commandRegistry,"register",handlerRegister);
  registerCommand(commandRegistry,"reset",handlerReset);
  registerCommand(commandRegistry,"users",handlerGetUsers);
  registerCommand(commandRegistry,"agg",handlerAgg);
  registerCommand(commandRegistry,"addfeed",middlewareLoggedIn(handlerAddFeed));
  registerCommand(commandRegistry,"feeds",handlerFeeds);
  registerCommand(commandRegistry,"follow",middlewareLoggedIn(handlerFollow));
  registerCommand(commandRegistry,"following",middlewareLoggedIn(handlerFollowing));
  registerCommand(commandRegistry,"unfollow",middlewareLoggedIn(handlerUnfollow));
  registerCommand(commandRegistry,"browse",middlewareLoggedIn(handlerBrowse));

  const args = process.argv.slice(2);
  if(args.length == 0){
    console.log("No arguments");
    exit(1);
  }

  const cmdName = args[0];
  const cmdArgs = args.slice(1);
  
  try{
    await runCommand(commandRegistry,cmdName,...cmdArgs);
  }
  catch (error){
    if (error instanceof Error) {
    console.error(error.message); // Safe to access .message
    } else {
      console.error("An unexpected error occurred:", error);
    }
    process.exit(1);
  }
  process.exit(0);
}

main();