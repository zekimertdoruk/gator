import fs from "fs";
import os from "os";
import path from "path";

type Config = {
    dbUrl:string;
    currentUserName:string;
}

function getConfigFilePath():string{
    return path.join(os.homedir(),"/.gatorconfig.json");
}

export function setUser(userName:string):void{
    const config = readConfig();
    config.currentUserName = userName;
    writeConfig(config);
}

export function readConfig():Config{
    const configString = fs.readFileSync(getConfigFilePath(),{encoding:"utf-8"});
    const configObj = JSON.parse(configString);
    return validateConfig(configObj);
}

function validateConfig(rawConfig: any): Config{
    if(!rawConfig.db_url || typeof rawConfig.db_url !== "string"){
        throw new Error("Invalid or missing db_url in " + getConfigFilePath());
    }
    return {
        dbUrl: rawConfig.db_url,
        currentUserName: rawConfig.current_user_name ?? "",
    }
}

function writeConfig(config:Config):void {
    const configString:string = JSON.stringify({db_url:config.dbUrl,current_user_name:config.currentUserName});
    fs.writeFileSync(getConfigFilePath(),configString);
}