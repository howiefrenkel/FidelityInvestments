/*
 * JavaScript for the Price & Performance page.
 *
 * This script populates a table with fictional fund data, enables search and
 * filtering, allows users to add funds to a watch list, and exports the
 * current view to CSV. All data is fabricated for demonstration purposes.
 */

// Sample dataset of fictional funds
const fundData = [
  {
    name: 'Fidelity Canadian Balanced Fund (Demo)',
    type: 'Mutual Fund',
    category: 'Balanced',
    price: 28.34,
    ytdReturn: 5.12
  },
  {
    name: 'Fidelity Global Equity ETF (Demo)',
    type: 'ETF',
    category: 'Equity',
    price: 17.95,
    ytdReturn: 7.58
  },
  {
    name: 'Fidelity Conservative Income Fund (Demo)',
    type: 'Mutual Fund',
    category: 'Fixed Income',
    price: 10.02,
    ytdReturn: 1.15
  },
  {
    name: 'Fidelity Digital Assets ETF (Demo)',
    type: 'ETF',
    category: 'Digital',
    price: 23.67,
    ytdReturn: 12.83
  },
  {
    name: 'Fidelity Sustainable Growth Fund (Demo)',
    type: 'Mutual Fund',
    category: 'Sustainable',
    price: 16.43,
    ytdReturn: 6.97
  },
  {
    name: 'Fidelity Active Opportunities ETF (Demo)',
    type: 'ETF',
    category: 'Alternative',
    price: 19.88,
    ytdReturn: 4.32
  },
  {
    name: 'Fidelity Equity Income Fund (Demo)',
    type: 'Mutual Fund',
    category: 'Equity',
    price: 21.46,
    ytdReturn: 8.11
  },
  {
    name: 'Fidelity Bond Index ETF (Demo)',
    type: 'ETF',
    category: 'Fixed Income',
    price: 15.27,
    ytdReturn: 2.05
  },
  {
    name: 'Fidelity Balanced Growth ETF (Demo)',
    type: 'ETF',
    category: 'Balanced',
    price: 25.31,
    ytdReturn: 5.64
  },
  {
    name: 'Fidelity Sustainable Balanced Fund (Demo)',
    type: 'Mutual Fund',
    category: 'Sustainable',
    price: 18.29,
    ytdReturn: 7.23
  }
];

// DOM elements
const tableBody = document.getElementById('fundTableBody');
const searchInput = document.getElementById('searchInput');
const typeFilter = document.getElementById('typeFilter');
const categoryFilter = document.getElementById('categoryFilter');
const exportBtn = document.getElementById('exportBtn');
const watchListContainer = document.getElementById('watchListContainer');

// In‑memory watch list
let watchList = [];

// Render the table based on filters
function renderTable() {
  const query = searchInput.value.trim().toLowerCase();
  const typeVal = typeFilter.value;
  const catVal = categoryFilter.value;
  // Filter dataset
  const filtered = fundData.filter(item => {
    const matchesQuery = item.name.toLowerCase().includes(query);
    const matchesType = typeVal === 'All' || item.type === typeVal;
    const matchesCategory = catVal === 'All' || item.category === catVal;
    return matchesQuery && matchesType && matchesCategory;
  });
  // Clear existing rows
  tableBody.innerHTML = '';
  // Populate rows
  filtered.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.name}</td>
      <td>${item.type}</td>
      <td>${item.category}</td>
      <td>${item.price.toFixed(2)}</td>
      <td>${item.ytdReturn.toFixed(2)}%</td>
      <td><button class="add-btn" data-name="${item.name}">Add</button></td>
    `;
    tableBody.appendChild(tr);
  });
}

// Render the watch list
function renderWatchList() {
  watchListContainer.innerHTML = '';
  if (watchList.length === 0) {
    const p = document.createElement('p');
    p.textContent = 'No funds have been added to your watch list yet.';
    watchListContainer.appendChild(p);
    return;
  }
  watchList.forEach(name => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'watchlist-item';
    const span = document.createElement('span');
    span.textContent = name;
    const removeBtn = document.createElement('button');
    removeBtn.textContent = '×';
    removeBtn.setAttribute('aria-label', `Remove ${name} from watch list`);
    removeBtn.addEventListener('click', () => {
      watchList = watchList.filter(n => n !== name);
      renderWatchList();
    });
    itemDiv.appendChild(span);
    itemDiv.appendChild(removeBtn);
    watchListContainer.appendChild(itemDiv);
  });
}

// Event listeners for search and filters
searchInput.addEventListener('input', renderTable);
typeFilter.addEventListener('change', renderTable);
categoryFilter.addEventListener('change', renderTable);

// Event delegation for Add buttons
tableBody.addEventListener('click', event => {
  const target = event.target;
  if (target.classList.contains('add-btn')) {
    const name = target.getAttribute('data-name');
    if (!watchList.includes(name)) {
      watchList.push(name);
      renderWatchList();
    }
  }
});

// Export current view to CSV
exportBtn.addEventListener('click', () => {
  const query = searchInput.value.trim().toLowerCase();
  const typeVal = typeFilter.value;
  const catVal = categoryFilter.value;
  const filtered = fundData.filter(item => {
    const matchesQuery = item.name.toLowerCase().includes(query);
    const matchesType = typeVal === 'All' || item.type === typeVal;
    const matchesCategory = catVal === 'All' || item.category === catVal;
    return matchesQuery && matchesType && matchesCategory;
  });
  let csv = 'Name,Type,Category,Price,YTD Return\n';
  filtered.forEach(item => {
    csv += `${item.name},${item.type},${item.category},${item.price.toFixed(2)},${item.ytdReturn.toFixed(2)}%\n`;
  });
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'funds_export_demo.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

// Initial render
renderTable();
renderWatchList();