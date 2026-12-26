import { XMLParser } from "fast-xml-parser";
import { User } from "./lib/db/queries/users";
import { Feed } from "./lib/db/queries/feeds";

type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export async function fetchFeed(feedURL: string){
    const response = await fetch(feedURL,{
        headers: {
            "User-Agent":"gator"
        }
    });
    const responseText = await response.text();

    const parser = new XMLParser({processEntities:false});
    const rss = parser.parse(responseText);

    const validatedRSS = validateRSSFeed(rss);
    return validatedRSS;
}

function validateRSSFeed(obj: any):RSSFeed{
    let rss = obj.rss;
    if(!rss){
        throw Error("Invalid feed, no rss");
    }
    let channel = rss.channel;
    if(!channel.title || !channel.link || !channel.description){
        throw Error("Invalid feed, couldnt parse channel");
    }
    let item:RSSItem[] = [];
    if(channel.item){
        if(typeof(channel.item) == "object"){
            let validatedItem = validateRSSItem(channel.item)
            if(validatedItem){
                item = [validatedItem];
            }
        }
        if(Array.isArray(channel.item)){
            for(let rssitem of channel.item){
                let validatedItem = validateRSSItem(rssitem)
                if(validatedItem){
                    item.push(validatedItem);
                }
            }
        }
    }
    return {
        channel:{
            title: channel.title,
            link: channel.link,
            description: channel.description,
            item:item
        }
    };
}

function validateRSSItem(obj: any):RSSItem | undefined{
    if(!obj.title || !obj.link || !obj.description || !obj.pubDate){
        return;
    }
    return {
        title:obj.title,
        link:obj.link,
        description:obj.description,
        pubDate:obj.pubDate
    }
}

export async function PrintFeed(user: User, feed: Feed){
    console.log("User: " + JSON.stringify(user));
    console.log("Feed: " + JSON.stringify(feed));
}