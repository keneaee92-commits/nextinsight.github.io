/* ============================================
   NEXT INSIGHT - SEARCH FUNCTIONALITY
   Article & Content Search
   ============================================ */

// ============================================
// 1. SEARCH DATA & INITIALIZATION
// ============================================

let searchData = [];
let searchIndex = {};

// Sample articles data (dapat diganti dengan API call)
const articlesDatabase = [
  {
    id: 1,
    title: 'Artificial Intelligence: Masa Depan Teknologi',
    excerpt: 'Eksplorasi mendalam tentang AI dan dampaknya terhadap masa depan',
    content: 'Artificial Intelligence telah menjadi salah satu teknologi paling transformatif...',
    category: 'Artificial Intelligence',
    tags: ['AI', 'teknologi', 'masa depan'],
    date: '2026-07-01',
    author: 'John Doe',
    image: '/assets/img/ai-future.jpg'
  },
  {
    id: 2,
    title: 'Cryptocurrency: Revolusi Keuangan Digital',
    excerpt: 'Memahami cryptocurrency dan blockchain technology',
    content: 'Cryptocurrency telah mengubah cara kita berpikir tentang uang...',
    category: 'Cryptocurrency',
    tags: ['crypto', 'blockchain', 'bitcoin'],
    date: '2026-06-28',
    author: 'Jane Smith',
    image: '/assets/img/crypto.jpg'
  },
  {
    id: 3,
    title: 'Investasi Cerdas di Era Digital',
    excerpt: 'Strategi investasi untuk pemula di pasar modern',
    content: 'Investasi bukan lagi privilege eksklusif untuk orang kaya...',
    category: 'Investment',
    tags: ['investasi', 'saham', 'portfolio'],
    date: '2026-06-25',
    author: 'Mike Johnson',
    image: '/assets/img/investment.jpg'
  },
  {
    id: 4,
    title: 'Psikologi Konsumen: Memahami Perilaku Pembeli',
    excerpt: 'Insight tentang psikologi di balik keputusan pembelian',
    content: 'Psikologi konsumen adalah studi tentang bagaimana individu...',
    category: 'Psychology',
    tags: ['psikologi', 'konsumen', 'perilaku'],
    date: '2026-06-22',
    author: 'Sarah Williams',
    image: '/assets/img/psychology.jpg'
  },
  {
    id: 5,
    title: 'Filsafat Modern: Pertanyaan Eksistensial',
    excerpt: 'Menjelajahi pertanyaan filosofis di era kontemporer',
    content: 'Filsafat modern menghadapi tantangan unik di abad ke-21...',
    category: 'Philosophy',
    tags: ['filsafat', 'eksistensi', 'pemikiran'],
    date: '2026-06-20',
    author: 'David Brown',
    image: '/assets/img/philosophy.jpg'
  }
];

// Initialize search
document.addEventListener('DOMContentLoaded', function() {
  initializeSearch();
});

function initializeSearch() {
  searchData = articlesDatabase;
  buildSearchIndex();
  setupSearchListeners();
  console.log('Search initialized with', searchData.length, 'articles');
}

// ============================================
// 2. BUILD SEARCH INDEX
// ============================================

function buildSearchIndex() {
  searchIndex = {};
  
  searchData.forEach(article => {
    const keywords = [
      article.title,
      article.excerpt,
      article.category,
      ...article.tags
    ].join(' ').toLowerCase().split(/\s+/);
    
    keywords.forEach(keyword => {
      if (!searchIndex[keyword]) {
        searchIndex[keyword] = [];
      }
      if (!searchIndex[keyword].includes(article.id)) {
        searchIndex[keyword].push(article.id);
      }
    });
  });
}

// ============================================
// 3. SEARCH LISTENERS
// ============================================

function setupSearchListeners() {
  const searchInput = document.querySelector('.search-box input');
  const searchBox = document.querySelector('.search-box');
  
  if (!searchInput) return;

  // Search on input
  searchInput.addEventListener('input', debounceSearch);
  
  // Close search results when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.search-box')) {
      closeSearchResults();
    }
  });
}

function debounceSearch(e) {
  const query = e.target.value.trim();
  
  if (query.length === 0) {
    closeSearchResults();
    return;
  }
  
  if (query.length < 2) {
    return;
  }
  
  const results = performSearch(query);
  displaySearchResults(results, query);
}

// ============================================
// 4. PERFORM SEARCH
// ============================================

function performSearch(query) {
  const queryLower = query.toLowerCase();
  const results = new Set();
  
  // Search in index
  Object.keys(searchIndex).forEach(keyword => {
    if (keyword.includes(queryLower) || queryLower.includes(keyword)) {
      searchIndex[keyword].forEach(id => results.add(id));
    }
  });
  
  // Search in content
  searchData.forEach(article => {
    if (
      article.title.toLowerCase().includes(queryLower) ||
      article.excerpt.toLowerCase().includes(queryLower) ||
      article.content.toLowerCase().includes(queryLower) ||
      article.category.toLowerCase().includes(queryLower)
    ) {
      results.add(article.id);
    }
  });
  
  // Convert to array and sort by relevance
  return Array.from(results)
    .map(id => searchData.find(a => a.id === id))
    .sort((a, b) => {
      const aTitle = a.title.toLowerCase();
      const bTitle = b.title.toLowerCase();
      const query_lower = query.toLowerCase();
      
      if (aTitle.startsWith(query_lower)) return -1;
      if (bTitle.startsWith(query_lower)) return 1;
      return 0;
    })
    .slice(0, 5); // Limit to 5 results
}

// ============================================
// 5. DISPLAY SEARCH RESULTS
// ============================================

function displaySearchResults(results, query) {
  let resultsContainer = document.querySelector('.search-results');
  
  if (!resultsContainer) {
    resultsContainer = document.createElement('div');
    resultsContainer.className = 'search-results';
    resultsContainer.style.cssText = `
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background-color: var(--color-white);
      border: 1px solid var(--color-border);
      border-radius: 8px;
      margin-top: 8px;
      box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
      max-height: 400px;
      overflow-y: auto;
      z-index: 1000;
    `;
    
    const searchBox = document.querySelector('.search-box');
    searchBox.parentElement.style.position = 'relative';
    searchBox.parentElement.appendChild(resultsContainer);
  }
  
  if (results.length === 0) {
    resultsContainer.innerHTML = `
      <div style="padding: 15px; text-align: center; color: var(--color-text-secondary);">
        Tidak ada hasil untuk "${query}"
      </div>
    `;
    resultsContainer.style.display = 'block';
    return;
  }
  
  resultsContainer.innerHTML = results.map(article => `
    <a href="/article.html?id=${article.id}" class="search-result-item" style="
      display: block;
      padding: 12px 15px;
      border-bottom: 1px solid var(--color-border);
      text-decoration: none;
      color: var(--color-text);
      transition: background-color 0.2s;
    " onmouseover="this.style.backgroundColor='var(--color-background)'" onmouseout="this.style.backgroundColor='transparent'">
      <div style="font-weight: 600; margin-bottom: 4px;">${highlightQuery(article.title, query)}</div>
      <div style="font-size: 0.875rem; color: var(--color-text-secondary);">${article.category}</div>
    </a>
  `).join('');
  
  resultsContainer.style.display = 'block';
}

function highlightQuery(text, query) {
  const regex = new RegExp(`(${query})`, 'gi');
  return text.replace(regex, '<strong style="color: var(--color-primary);">$1</strong>');
}

function closeSearchResults() {
  const resultsContainer = document.querySelector('.search-results');
  if (resultsContainer) {
    resultsContainer.style.display = 'none';
  }
}

// ============================================
// 6. FILTER BY CATEGORY
// ============================================

function filterByCategory(category) {
  const filtered = searchData.filter(article => 
    article.category.toLowerCase() === category.toLowerCase()
  );
  
  console.log(`Found ${filtered.length} articles in ${category}`);
  return filtered;
}

// ============================================
// 7. FILTER BY TAG
// ============================================

function filterByTag(tag) {
  const filtered = searchData.filter(article => 
    article.tags.some(t => t.toLowerCase() === tag.toLowerCase())
  );
  
  console.log(`Found ${filtered.length} articles with tag "${tag}"`);
  return filtered;
}

// ============================================
// 8. GET ARTICLE BY ID
// ============================================

function getArticleById(id) {
  return searchData.find(article => article.id === parseInt(id));
}

// ============================================
// 9. GET RELATED ARTICLES
// ============================================

function getRelatedArticles(articleId, limit = 3) {
  const article = getArticleById(articleId);
  if (!article) return [];
  
  const related = searchData.filter(a => 
    a.id !== articleId && 
    (a.category === article.category || 
     a.tags.some(tag => article.tags.includes(tag)))
  );
  
  return related.slice(0, limit);
}

// ============================================
// 10. EXPORT SEARCH FUNCTIONS
// ============================================

window.SearchAPI = {
  performSearch,
  filterByCategory,
  filterByTag,
  getArticleById,
  getRelatedArticles,
  searchData
};

console.log('Search API loaded');
