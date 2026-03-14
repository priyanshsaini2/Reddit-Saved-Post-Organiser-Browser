document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('folders-container');

    // Retrieve storage list
    chrome.storage.local.get(["savedPosts"], (result) => {
        const savedPosts = result.savedPosts || {};
        const subreddits = Object.keys(savedPosts).sort();

        // If no posts have been saved yet
        if (subreddits.length === 0) {
            container.innerHTML = '<div class="empty-message">No saved posts found yet.</div>';
            return;
        }

        subreddits.forEach(sub => {
            const posts = savedPosts[sub];
            if (!posts || posts.length === 0) return;

            // Create the visible folder row
            const folderDiv = document.createElement('div');
            folderDiv.className = 'folder';
            
            const nameSpan = document.createElement('span');
            nameSpan.className = 'folder-name';
            nameSpan.textContent = `r/${sub}`; 
            
            const countSpan = document.createElement('span');
            countSpan.className = 'folder-count';
            countSpan.textContent = posts.length;
            
            folderDiv.appendChild(nameSpan);
            folderDiv.appendChild(countSpan);
            
            // Create the hidden list of posts for that subreddit
            const listDiv = document.createElement('div');
            listDiv.className = 'post-list';
            
            posts.forEach(post => {
                const a = document.createElement('a');
                a.href = post.url;
                a.target = '_blank';
                a.textContent = post.title;
                listDiv.appendChild(a);
            });

            // Toggle logic when clicking the folder row
            folderDiv.addEventListener('click', () => {
                if (listDiv.style.display === 'block') {
                    listDiv.style.display = 'none';
                    folderDiv.classList.remove('active');
                } else {
                    listDiv.style.display = 'block';
                    folderDiv.classList.add('active');
                }
            });
            
            // Append both to the container
            container.appendChild(folderDiv);
            container.appendChild(listDiv);
        });
    });
});
