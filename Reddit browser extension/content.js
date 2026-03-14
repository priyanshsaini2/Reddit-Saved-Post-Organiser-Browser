function showToast(message, isError = false) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.right = '20px';
    toast.style.backgroundColor = isError ? '#ff4500' : '#4CAF50';
    toast.style.color = 'white';
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '8px';
    toast.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    toast.style.zIndex = '999999';
    toast.style.fontFamily = 'Arial, sans-serif';
    toast.style.fontWeight = 'bold';
    toast.style.transition = 'opacity 0.3s ease';
    
    if (document.body) {
        document.body.appendChild(toast);
    } else {
        document.documentElement.appendChild(toast);
    }
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

document.addEventListener('click', (event) => {
    const path = event.composedPath();
    let isSaveAction = false;
    let postContainer = null;

    // First scan the click path to find if they clicked ANY element associated with "Save"
    for (let el of path) {
        if (!el || !el.tagName) continue;
        
        const tagName = el.tagName.toLowerCase();
        
        // 1. Identify Save action aggressively anywhere in the click tree
        if (!isSaveAction) {
            if (tagName === 'shreddit-save-button') {
                const state = el.getAttribute('state');
                if (state !== 'saved') isSaveAction = true;
            } else {
                // If the user clicks any span, div, or button with the word "Save"
                const text = (el.innerText || el.textContent || '').trim().toLowerCase();
                const ariaLabel = (el.getAttribute('aria-label') || '').toLowerCase();
                const titleAttr = (el.getAttribute('title') || '').toLowerCase();
                
                const hasSave = text === 'save' || ariaLabel.includes('save') || titleAttr.includes('save');
                const hasUnsave = text.includes('unsave') || ariaLabel.includes('unsave') || titleAttr.includes('unsave');
                
                if (hasSave && !hasUnsave) {
                    isSaveAction = true;
                }
            }
        }
        
        // 2. Identify the Post Container enclosing the button
        if (!postContainer) {
             if (tagName === 'shreddit-post' || tagName === 'article' || (el.classList && el.classList.contains('Post'))) {
                 postContainer = el;
             }
        }
        
        if (isSaveAction && postContainer) break;
    }

    if (!isSaveAction || !postContainer) return;

    // 3. Extract the Post Data 
    let subreddit = postContainer.getAttribute('subreddit-prefixed-name'); 
    let title = postContainer.getAttribute('post-title');
    let permalink = postContainer.getAttribute('permalink');

    // Failsafes to guarantee extraction never fails
    if (!subreddit) {
        const subLink = postContainer.querySelector('a[href^="/r/"]:not([href*="/comments/"])');
        if (subLink) subreddit = subLink.innerText.trim();
        else {
            // Find subreddit anywhere in the post
            const anySub = document.querySelector('a[href^="/r/"]');
            subreddit = anySub ? anySub.innerText.trim() : "r/Unknown";
        }
    }
    
    if (!title) {
        const titleElem = postContainer.querySelector('h1, h2, h3, [slot="title"], .title');
        if (titleElem) title = titleElem.innerText.trim();
        else title = "Reddit Post " + new Date().toLocaleTimeString(); 
    }
    
    if (!permalink) {
         const linkElem = postContainer.querySelector('a[data-click-id="comments"], a[slot="full-post-link"]');
         if (linkElem) permalink = linkElem.getAttribute('href');
         else permalink = window.location.pathname; 
    }

    if (subreddit && !subreddit.startsWith('r/')) {
        const match = subreddit.match(/(r\/[a-zA-Z0-9_]+)/);
        if (match) subreddit = match[0];
        else subreddit = "r/" + subreddit; 
    }

    // 4. Send Message to Background Script
    let fullUrl = permalink;
    if (!fullUrl.startsWith('http')) {
        fullUrl = window.location.origin + fullUrl;
    }

    const postData = {
        subreddit: subreddit,
        title: title,
        url: fullUrl,
        timestamp: new Date().toISOString()
    };

    console.log("Reddit Organizer Extensions Sending -> ", postData);

    try {
        console.log("Reddit Organizer Extensions Sending -> ", postData);
        chrome.runtime.sendMessage({ action: "savePost", data: postData }, (response) => {
            if (chrome.runtime.lastError) {
                console.warn("Reddit Organizer: Message Error:", chrome.runtime.lastError.message);
                showToast("Connection Error. Please reload extension.", true);
            } else {
                const niceSubName = subreddit.replace(/^r\//i, '');
                showToast(`Reddit Organizer: Saved strictly to ${niceSubName} folder!`);
            }
        });
    } catch (e) {
        console.error("Reddit Organizer Runtime Exception:", e);
        showToast("Fatal Error! Extension context invalidated. Please refresh the Reddit page.", true);
    }
    
}, true);
