const postsData = [
    { id: 1, title: "10 JavaScript Tricks You Should Know", image: "assets/1.webp", description: "Discover some hidden gems and clever techniques to write more efficient JavaScript code.", date: "2025-07-30", category: "tech" },
    { id: 2, title: "My Solo Trip to the Swiss Alps", image: "assets/2.jpeg", description: "A breathtaking journey through the mountains, from hiking trails to scenic train rides.", date: "2025-07-28", category: "travel" },
    { id: 3, title: "The Best Homemade Pizza Recipe", image: "assets/3.webp", description: "Learn how to make a delicious, authentic pizza from scratch with this easy recipe.", date: "2025-07-25", category: "food" },
    { id: 4, title: "Getting Started with React Hooks", image: "assets/4.png", description: "An introductory guide to using state and effect hooks in your React applications.", date: "2025-07-22", category: "tech" },
    { id: 5, title: "Exploring the Ancient Ruins of Rome", image: "assets/5.webp", description: "A historical tour of the Colosseum, Roman Forum, and other iconic landmarks.", date: "2025-07-20", category: "travel" },
    { id: 6, title: "A Guide to Sourdough Baking", image: "assets/6.jpg", description: "Everything you need to know to start your sourdough starter and bake your first loaf.", date: "2025-07-18", category: "food" },
    { id: 7, title: "Understanding Asynchronous JavaScript", image: "assets/7.jpg", description: "Demystifying callbacks, promises, and async/await for cleaner code.", date: "2025-07-15", category: "tech" },
    { id: 8, title: "Top 5 Hiking Trails in Patagonia", image: "assets/8.webp", description: "A list of must-see hiking destinations in the beautiful region of Patagonia.", date: "2025-07-12", category: "travel" },
    { id: 9, title: "Healthy Smoothie Recipes for Breakfast", image: "assets/9.webp", description: "Quick and easy smoothie recipes to kickstart your day with a healthy boost.", date: "2025-07-10", category: "food" },
    { id: 10, title: "Building a Simple REST API with Node.js", image: "assets/10.png", description: "A step-by-step tutorial on creating a basic RESTful API using Node.js and Express.", date: "2025-07-08", category: "tech" },
    { id: 11, title: "A Week in Kyoto: Temples and Traditions", image: "assets/11.webp", description: "Immerse yourself in the rich culture and history of Japan's ancient capital.", date: "2025-07-05", category: "travel" },
    { id: 12, title: "My Favorite Vegan Dinners", image: "assets/12.webp", description: "Delicious and satisfying plant-based dinner ideas for any night of the week.", date: "2025-07-02", category: "food" },
];

const postsPerPage = 6;
let currentPage = 1;
let currentCategory = 'all';
let searchQuery = '';

const postGrid = document.getElementById('postGrid');
const paginationContainer = document.getElementById('pagination');
const categoryButtons = document.querySelectorAll('.category-filter button');
const searchInput = document.getElementById('searchInput');

function createPostCard(post) {
    return `
        <div class="post-card" data-category="${post.category}">
            <img src="${post.image}" alt="${post.title}">
            <div class="post-card-content">
                <h3>${post.title}</h3>
                <p>${post.description}</p>
                <span class="date">${post.date}</span>
            </div>
        </div>
    `;
}

function renderPosts() {
    const filteredPosts = postsData.filter(post => {
        const categoryMatch = currentCategory === 'all' || post.category === currentCategory;
        const searchMatch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
        return categoryMatch && searchMatch;
    });

    const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
    const start = (currentPage - 1) * postsPerPage;
    const end = start + postsPerPage;
    const paginatedPosts = filteredPosts.slice(start, end);

    postGrid.innerHTML = paginatedPosts.map(createPostCard).join('');

    // Add the 'visible' class to the newly rendered cards
    document.querySelectorAll('.post-card').forEach(card => card.classList.add('visible'));

    renderPagination(totalPages);
}

function renderPagination(totalPages) {
    paginationContainer.innerHTML = '';
    if (totalPages <= 1) return;

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement('button');
        button.textContent = i;
        button.classList.toggle('active', i === currentPage);
        button.addEventListener('click', () => {
            currentPage = i;
            renderPosts();
        });
        paginationContainer.appendChild(button);
    }
}

function handleCategoryClick(event) {
    categoryButtons.forEach(button => button.classList.remove('active'));
    event.target.classList.add('active');
    currentCategory = event.target.dataset.category;
    currentPage = 1; 
    renderPosts();
}

function handleSearchInput() {
    searchQuery = this.value;
    currentPage = 1; 
    renderPosts();
}

categoryButtons.forEach(button => {
    button.addEventListener('click', handleCategoryClick);
});

searchInput.addEventListener('input', handleSearchInput);

document.addEventListener('DOMContentLoaded', renderPosts);