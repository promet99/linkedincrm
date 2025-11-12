import { defineExtensionMessaging } from "@webext-core/messaging";

interface ProtocolMap {
  crawlAndLog(data: { count: number; offset: number }): void;
  continueCrawlAndLog(data: {
    name: string;
    profileUrlSubstring: string;
    count: number;
  }): void;
}

export const { sendMessage, onMessage } =
  defineExtensionMessaging<ProtocolMap>();
