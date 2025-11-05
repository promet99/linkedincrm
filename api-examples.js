// Examples of how to send requests to the /api/crawl endpoint

// ============================================
// 1. Browser Console (for LinkedIn crawling)
// ============================================

// Example 1: Send a single conversation
async function sendSingleConversation() {
    const data = {
        index: 1,
        profile: {
            name: "John Doe",
            intro: "Software Engineer",
            profile_url: "https://www.linkedin.com/in/johndoe",
        },
        msg: [
            {
                sender: "Sang Joon Park",
                date: "Monday",
                time: "10:30 AM",
                message: "Hello!",
            },
        ],
        crawled_at: new Date().toISOString(),
    };

    const response = await fetch("http://localhost:3030/api/crawl", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    const result = await response.json();
    console.log(result);
}

// Example 2: Send multiple conversations (array)
async function sendMultipleConversations() {
    const data = [
        {
            index: 1,
            profile: {
                name: "John Doe",
                intro: "Engineer",
                profile_url: "...",
            },
            msg: [{
                sender: "You",
                date: "Today",
                time: "10:00 AM",
                message: "Hi",
            }],
            crawled_at: new Date().toISOString(),
        },
        {
            index: 2,
            profile: {
                name: "Jane Smith",
                intro: "Designer",
                profile_url: "...",
            },
            msg: [{
                sender: "You",
                date: "Today",
                time: "11:00 AM",
                message: "Hello",
            }],
            crawled_at: new Date().toISOString(),
        },
    ];

    const response = await fetch("http://localhost:3030/api/crawl", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    const result = await response.json();
    console.log(result);
}

// ============================================
// 2. Node.js (for testing or scripts)
// ============================================

// Example: Using fetch (Node.js 18+)
async function sendFromNodeJS() {
    const data = {
        index: 1,
        profile: {
            name: "Test User",
            intro: "Test",
            profile_url: "https://linkedin.com/in/test",
        },
        msg: [
            {
                sender: "You",
                date: "Today",
                time: "12:00 PM",
                message: "Test message",
            },
        ],
        crawled_at: new Date().toISOString(),
    };

    const response = await fetch("http://localhost:3030/api/crawl", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    const result = await response.json();
    console.log(result);
}

// ============================================
// 3. Using curl (command line)
// ============================================
/*
curl -X POST http://localhost:3030/api/crawl \
  -H "Content-Type: application/json" \
  -d '{
    "index": 1,
    "profile": {
      "name": "John Doe",
      "intro": "Engineer",
      "profile_url": "https://linkedin.com/in/johndoe"
    },
    "msg": [
      {
        "sender": "You",
        "date": "Today",
        "time": "10:00 AM",
        "message": "Hello"
      }
    ],
    "crawled_at": "2025-11-04T10:00:00.000Z"
  }'
*/

// ============================================
// 4. Export for use in other files
// ============================================
export { crawlAndSend, sendMultipleConversations, sendSingleConversation };
