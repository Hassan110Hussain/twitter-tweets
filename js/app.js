// Sample data
const samplePosts = [
  {
    id: 1,
    author: "non aesthetics pictures",
    handle: "@PicturesFolder",
    avatar: "https://imgs.search.brave.com/POofddtZjHt16vvvwh8kmVlMbQAjLyTUFXIMPQmosVM/rs:fit:500:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzA5LzQ2/L2NiLzA5NDZjYjZi/ZjdiYTk3YmQ0OTZh/ZGJjNmYzNDBmMWJh/LmpwZw",
    content: "legend",
    image: "https://imgs.search.brave.com/bDowUAPcOLHimGO7SE5UWo7PQSmZ9QwO_1wGkXpoYV4/rs:fit:500:0:0/g:ce/aHR0cHM6Ly9pbWcx/LmhzY2ljZG4uY29t/L2ltYWdlL3VwbG9h/ZC9mX2F1dG8sdF9k/c19zcXVhcmVfd182/NDAscV81MC9sc2Np/L2RiL1BJQ1RVUkVT/L0NNUy8zMTY2MDAv/MzE2NjQ3LnBuZw",
    timestamp: "6h",
    likes: 1200,
    retweets: 450,
    replies: 1000,
    views: 15000,
    liked: false,
    retweeted: false,
    bookmarked: false
  },
  {
    id: 2,
    author: "Hassan",
    handle: "@HassanOfficial",
    avatar: "https://lh3.googleusercontent.com/ogw/AF2bZyhCNrXIhGkFVZkixjlnfoV4HHc77Q_NosHxFB88770xAw=s64-c-mo",
    content: "King Kohli",
    image: "https://cdn.zeebiz.com/sites/default/files/2022/11/05/209096-virat-kohli-7-pti.jpg",
    timestamp: "10h",
    likes: 5600,
    retweets: 2100,
    replies: 13000,
    views: 89000,
    liked: false,
    retweeted: false,
    bookmarked: false
  },
  {
    id: 3,
    author: "Hassan",
    handle: "@HassanOfficial",
    avatar: "https://lh3.googleusercontent.com/ogw/AF2bZyhCNrXIhGkFVZkixjlnfoV4HHc77Q_NosHxFB88770xAw=s64-c-mo",
    content: "Dodge Viper",
    image: "https://imgs.search.brave.com/mKuWZPyBpULOpU2H1uHDF9Vw7YPFb9AuhNsw7MBqxes/rs:fit:500:0:0/g:ce/aHR0cHM6Ly9kaS11/cGxvYWRzLXBvZDcu/ZGVhbGVyaW5zcGly/ZS5jb20vcGV0ZXJz/Y2hldnljaHJ5c2xl/cmplZXBkb2RnZXJh/bS91cGxvYWRzLzIw/MjAvMDYvMjAyMC1E/b2RnZS1DaGFyZ2Vy/LXRydW5rLmpwZw",
    timestamp: "6h",
    likes: 3400,
    retweets: 1200,
    replies: 7000,
    views: 45000,
    liked: false,
    retweeted: false,
    bookmarked: false
  },
  {
    id: 4,
    author: "Cars Info",
    handle: "@CarsInfoDaily",
    avatar: "https://imgs.search.brave.com/ikIWIA1Pn56iPD-CCHvgdTU0TqR8xWKxrQRJw1TzoIs/rs:fit:500:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE0/OTIxNDQ1MzQ2NTUt/YWU3OWM5NjRjOWQ3/P3E9ODAmdz0xMDAw/JmF1dG89Zm9ybWF0/JmZpdD1jcm9wJml4/bGliPXJiLTQuMC4z/Jml4aWQ9TTN3eE1q/QTNmREI4TUh4elpX/RnlZMmg4TW54OFky/RnljM3hsYm53d2ZI/d3dmSHg4TUE9PQ.jpeg",
    content: "Nissan GTR",
    image: "https://imgs.search.brave.com/fnWTr50V92l7x-BHlD3lf4sWsxRKnWGRfA5wCeUrMz0/rs:fit:500:0:0/g:ce/aHR0cHM6Ly93d3cu/bmlzc2FudXNhLmNv/bS9jb250ZW50L2Rh/bS9OaXNzYW4vdXMv/ZXhwZXJpZW5jZV9u/aXNzYW4vbmV3c2V2/ZW50cy9za3lsaW5l/LXRvLWd0LXIvMjAw/OS1uaXNzYW4tZ3Ry/LmpwZy54aW1nLmxf/MTJfbS5zbWFydC5q/cGc",
    timestamp: "6h",
    likes: 2800,
    retweets: 950,
    replies: 5000,
    views: 32000,
    liked: false,
    retweeted: false,
    bookmarked: false
  }
];

const trendingTopics = [
  { tag: "#ViratKohli", posts: "40.30k", category: "Trending in Pakistan" },
  { tag: "#ImranKhan", posts: "35.6k", category: "Trending in Pakistan" },
  { tag: "#BabarAzam", posts: "34.8k", category: "Trending in Pakistan" },
  { tag: "#Cricket", posts: "20.41k", category: "Trending Worldwide" }
];

const followSuggestions = [
  { name: "Lionel Messi", handle: "@leomessi", avatar: "https://imgs.search.brave.com/ikIWIA1Pn56iPD-CCHvgdTU0TqR8xWKxrQRJw1TzoIs/rs:fit:500:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE0/OTIxNDQ1MzQ2NTUt/YWU3OWM5NjRjOWQ3/P3E9ODAmdz0xMDAw/JmF1dG89Zm9ybWF0/JmZpdD1jcm9wJml4/bGliPXJiLTQuMC4z/Jml4aWQ9TTN3eE1q/QTNmREI4TUh4elpX/RnlZMmg4TW54OFky/RnljM3hsYm53d2ZI/d3dmSHg4TUE9PQ.jpeg" },
  { name: "Virat Kohli", handle: "@imVkohli", avatar: "https://cdn.zeebiz.com/sites/default/files/2022/11/05/209096-virat-kohli-7-pti.jpg" },
  { name: "Usain Bolt", handle: "@usainbolt", avatar: "https://imgs.search.brave.com/POofddtZjHt16vvvwh8kmVlMbQAjLyTUFXIMPQmosVM/rs:fit:500:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzA5LzQ2/L2NiLzA5NDZjYjZi/ZjdiYTk3YmQ0OTZh/ZGJjNmYzNDBmMWJh/LmpwZw" }
];

let currentTab = "for-you";
let posts = [...samplePosts];
let userPosts = [];

// DOM Elements
const postInput = document.getElementById("postInput");
const submitPostBtn = document.getElementById("submitPostBtn");
const postsFeed = document.getElementById("postsFeed");
const feedTabs = document.querySelectorAll(".feed-tab");
const postBtn = document.getElementById("postBtn");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const closeMobileMenuBtn = document.getElementById("closeMobileMenu");
const mobileMenu = document.getElementById("mobileMenu");
const searchInput = document.getElementById("searchInput");
const trendingList = document.getElementById("trendingList");
const followList = document.getElementById("followList");

// Initialize app
function init() {
  renderPosts();
  renderTrending();
  renderFollowSuggestions();
  setupEventListeners();
}

// Setup event listeners
function setupEventListeners() {
  // Post submission
  submitPostBtn.addEventListener("click", submitPost);
  postInput.addEventListener("input", updateSubmitButtonState);
  postInput.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.key === "Enter") submitPost();
  });

  // Post button
  postBtn.addEventListener("click", () => {
    postInput.focus();
  });

  // Feed tabs
  feedTabs.forEach(tab => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab(tab.dataset.tab);
    });
  });

  // Mobile menu
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("hidden");
  });

  closeMobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });

  mobileMenu.addEventListener("click", (e) => {
    if (e.target === mobileMenu) {
      mobileMenu.classList.add("hidden");
    }
  });

  // Search
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    filterTrending(query);
  });

  // Navigation
  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const nav = item.dataset.nav;
      handleNavigation(nav);
      mobileMenu.classList.add("hidden");
    });
  });
}

// Submit post
function submitPost() {
  const content = postInput.value.trim();
  if (!content) return;

  const newPost = {
    id: posts.length + userPosts.length + 1,
    author: "You",
    handle: "@yourhandle",
    avatar: "https://lh3.googleusercontent.com/ogw/AF2bZyhCNrXIhGkFVZkixjlnfoV4HHc77Q_NosHxFB88770xAw=s64-c-mo",
    content: content,
    image: null,
    timestamp: "now",
    likes: 0,
    retweets: 0,
    replies: 0,
    views: 0,
    liked: false,
    retweeted: false,
    bookmarked: false
  };

  userPosts.unshift(newPost);
  postInput.value = "";
  updateSubmitButtonState();
  renderPosts();
}

// Update submit button state
function updateSubmitButtonState() {
  submitPostBtn.disabled = !postInput.value.trim();
}

// Switch feed tab
function switchTab(tab) {
  currentTab = tab;
  feedTabs.forEach(t => {
    t.classList.remove("active", "border-blue-500");
    t.classList.add("border-transparent");
  });
  document.querySelector(`[data-tab="${tab}"]`).classList.add("active", "border-blue-500");
  renderPosts();
}

// Render posts
function renderPosts() {
  const displayPosts = currentTab === "for-you" 
    ? [...userPosts, ...posts]
    : userPosts;

  postsFeed.innerHTML = displayPosts.map(post => createPostElement(post)).join("");
  attachPostEventListeners();
}

// Create post element
function createPostElement(post) {
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num;
  };

  return `
    <article class="border-b border-gray-700 p-4 hover:bg-gray-900 hover:bg-opacity-50 transition cursor-pointer" data-post-id="${post.id}">
      <div class="flex gap-4">
        <img src="${post.avatar}" alt="${post.author}" class="w-12 h-12 rounded-full flex-shrink-0">
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <a href="#" class="font-bold hover:underline">${post.author}</a>
            <span class="text-gray-500">${post.handle}</span>
            <span class="text-gray-500">·</span>
            <span class="text-gray-500">${post.timestamp}</span>
          </div>
          <p class="text-base mt-2 break-words">${post.content}</p>
          ${post.image ? `<img src="${post.image}" alt="Post image" class="mt-3 rounded-2xl max-w-full h-auto max-h-96 object-cover">` : ""}
          <div class="flex justify-between mt-3 text-gray-500 max-w-md text-sm">
            <button class="reply-btn flex items-center gap-2 hover:text-blue-500 transition group" aria-label="Reply">
              <span class="p-2 group-hover:bg-blue-500 group-hover:bg-opacity-10 rounded-full transition">
                <span class="material-symbols-outlined text-base">chat_bubble</span>
              </span>
              <span class="group-hover:text-blue-500">${formatNumber(post.replies)}</span>
            </button>
            <button class="retweet-btn flex items-center gap-2 hover:text-green-500 transition group" aria-label="Retweet" data-retweeted="${post.retweeted}">
              <span class="p-2 group-hover:bg-green-500 group-hover:bg-opacity-10 rounded-full transition">
                <span class="material-symbols-outlined text-base">repeat</span>
              </span>
              <span class="group-hover:text-green-500">${formatNumber(post.retweets)}</span>
            </button>
            <button class="like-btn flex items-center gap-2 hover:text-red-500 transition group" aria-label="Like" data-liked="${post.liked}">
              <span class="p-2 group-hover:bg-red-500 group-hover:bg-opacity-10 rounded-full transition">
                <span class="material-symbols-outlined text-base ${post.liked ? "fill-current text-red-500" : ""}" data-icon="favorite">favorite</span>
              </span>
              <span class="group-hover:text-red-500">${formatNumber(post.likes)}</span>
            </button>
            <button class="bookmark-btn flex items-center gap-2 hover:text-blue-500 transition group" aria-label="Bookmark" data-bookmarked="${post.bookmarked}">
              <span class="p-2 group-hover:bg-blue-500 group-hover:bg-opacity-10 rounded-full transition">
                <span class="material-symbols-outlined text-base ${post.bookmarked ? "fill-current text-blue-500" : ""}" data-icon="bookmark">bookmark</span>
              </span>
            </button>
            <button class="share-btn flex items-center gap-2 hover:text-blue-500 transition group" aria-label="Share">
              <span class="p-2 group-hover:bg-blue-500 group-hover:bg-opacity-10 rounded-full transition">
                <span class="material-symbols-outlined text-base">share</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

// Attach post event listeners
function attachPostEventListeners() {
  document.querySelectorAll(".like-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleLike(btn);
    });
  });

  document.querySelectorAll(".retweet-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleRetweet(btn);
    });
  });

  document.querySelectorAll(".bookmark-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleBookmark(btn);
    });
  });

  document.querySelectorAll(".reply-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      showReplyNotification();
    });
  });

  document.querySelectorAll(".share-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      showShareNotification();
    });
  });
}

// Toggle like
function toggleLike(btn) {
  const isLiked = btn.dataset.liked === "true";
  btn.dataset.liked = !isLiked;
  
  const icon = btn.querySelector("[data-icon='favorite']");
  if (!isLiked) {
    icon.classList.add("fill-current", "text-red-500");
  } else {
    icon.classList.remove("fill-current", "text-red-500");
  }
}

// Toggle retweet
function toggleRetweet(btn) {
  const isRetweeted = btn.dataset.retweeted === "true";
  btn.dataset.retweeted = !isRetweeted;
  
  if (!isRetweeted) {
    btn.classList.add("text-green-500");
  } else {
    btn.classList.remove("text-green-500");
  }
}

// Toggle bookmark
function toggleBookmark(btn) {
  const isBookmarked = btn.dataset.bookmarked === "true";
  btn.dataset.bookmarked = !isBookmarked;
  
  const icon = btn.querySelector("[data-icon='bookmark']");
  if (!isBookmarked) {
    icon.classList.add("fill-current", "text-blue-500");
  } else {
    icon.classList.remove("fill-current", "text-blue-500");
  }
}

// Show notifications
function showReplyNotification() {
  alert("Reply feature coming soon!");
}

function showShareNotification() {
  alert("Share feature coming soon!");
}

// Render trending topics
function renderTrending() {
  trendingList.innerHTML = trendingTopics.map(topic => `
    <div class="hover:bg-gray-800 p-3 rounded cursor-pointer transition" role="button" tabindex="0">
      <div class="text-sm text-gray-500">${topic.category}</div>
      <div class="font-bold text-lg">${topic.tag}</div>
      <div class="text-sm text-gray-500">${topic.posts} Posts</div>
    </div>
  `).join("");
}

// Filter trending
function filterTrending(query) {
  const filtered = trendingTopics.filter(topic => 
    topic.tag.toLowerCase().includes(query) || 
    topic.category.toLowerCase().includes(query)
  );
  
  trendingList.innerHTML = filtered.length > 0 
    ? filtered.map(topic => `
        <div class="hover:bg-gray-800 p-3 rounded cursor-pointer transition" role="button" tabindex="0">
          <div class="text-sm text-gray-500">${topic.category}</div>
          <div class="font-bold text-lg">${topic.tag}</div>
          <div class="text-sm text-gray-500">${topic.posts} Posts</div>
        </div>
      `).join("")
    : '<div class="text-gray-500 text-center py-4">No results found</div>';
}

// Render follow suggestions
function renderFollowSuggestions() {
  followList.innerHTML = followSuggestions.map(user => `
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2 flex-1">
        <img src="${user.avatar}" alt="${user.name}" class="w-10 h-10 rounded-full">
        <div class="min-w-0">
          <div class="font-bold text-sm">${user.name}</div>
          <div class="text-gray-500 text-sm">${user.handle}</div>
        </div>
      </div>
      <button class="follow-btn bg-white text-black font-bold px-4 py-1 rounded-full hover:bg-gray-200 transition text-sm">
        Follow
      </button>
    </div>
  `).join("");

  document.querySelectorAll(".follow-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      btn.textContent = btn.textContent === "Follow" ? "Following" : "Follow";
      btn.classList.toggle("bg-white");
      btn.classList.toggle("text-black");
      btn.classList.toggle("bg-gray-900");
      btn.classList.toggle("text-white");
      btn.classList.toggle("border");
      btn.classList.toggle("border-gray-700");
    });
  });
}

// Handle navigation
function handleNavigation(nav) {
  console.log("Navigating to:", nav);
  // Add navigation logic here
}

// Initialize app on load
document.addEventListener("DOMContentLoaded", init);
