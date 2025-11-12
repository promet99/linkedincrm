import { onMessage } from "@/msg";
import {
  continueCrawlingConversationFromName,
  crawlFirstNConversations,
} from "../linkedinCrawl";

export default defineContentScript({
  matches: ["*://*.linkedin.com/*"],
  main() {
    console.log("Hello content.");

    const crawlAndLog = async ({
      count,
      offset,
    }: {
      count: number;
      offset: number;
    }) => {
      const aa = await crawlFirstNConversations({ count, offset });
      console.log(aa);

      fetch("http://localhost:3030/api/log", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(aa),
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          return response.json().catch(() => null);
        })
        .then((data) => {
          console.log("POST result:", data);
        })
        .catch((error) => {
          console.error("POST error:", error);
        });
    };

    setTimeout(async () => {
      await crawlAndLog({ count: 3, offset: 0 });
    }, 5000);

    onMessage("crawlAndLog", async ({ data: { count, offset } }) => {
      await crawlAndLog({ count, offset });
    });
    onMessage(
      "continueCrawlAndLog",
      async ({ data: { name, profileUrlSubstring, count } }) => {
        await continueCrawlingConversationFromName({
          count,
          name,
          profileUrlSubstring,
        });
      }
    );
  },
});
