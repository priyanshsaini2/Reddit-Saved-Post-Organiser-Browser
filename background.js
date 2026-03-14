// Use Promises for Manifest V3 background script reliably
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "savePost") {
        console.log("Background received savePost:", request.data);
        const { subreddit, title, url, timestamp } = request.data;
        
        // Ensure subName is always a valid string
        let subName = "unknown";
        if (typeof subreddit === 'string') {
            subName = subreddit.replace(/^r\//i, '').toLowerCase();
        }

        // Fetch current storage
        chrome.storage.local.get(["savedPosts"]).then((result) => {
            let savedPosts = result.savedPosts || {};
            
            // Create array if new subreddit
            if (!savedPosts[subName]) {
                savedPosts[subName] = [];
            }
            
            // Verify duplicate
            const isDuplicate = savedPosts[subName].some(post => post.url === url);
            if (!isDuplicate) {
                savedPosts[subName].push({ title, url, timestamp });
                
                // Save it back
                chrome.storage.local.set({ savedPosts }).then(() => {
                    console.log(`Successfully saved post to subreddit: ${subName}`);
                    sendResponse({ success: true, status: "saved" });
                }).catch(err => {
                    console.error("Storage Set Error:", err);
                    sendResponse({ success: false, status: "error" });
                });
            } else {
                console.log("Post already saved.");
                sendResponse({ success: true, status: "duplicate" });
            }
        }).catch(err => {
            console.error("Storage Get Error:", err);
            sendResponse({ success: false, status: "error" });
        });
        
        // Required to keep message channel open for async responses if needed
        return true; 
    }
});
