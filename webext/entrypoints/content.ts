import { crawlFirstNConversations } from "../linkedinCrawl";

export default defineContentScript({
  matches: ["*://*.linkedin.com/*"],
  main() {
    console.log("Hello content.");
    setTimeout(async () => {
      const aa = await crawlFirstNConversations({ count: 3 });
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
    }, 5000);
  },
});
