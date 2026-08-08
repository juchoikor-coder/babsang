/**
 * Menu Page — category filtering & card rendering
 */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('menuGrid');
  const categoryBtns = document.querySelectorAll('.category-btn');

  function renderMenu(category = 'all') {
    const items = getMenuItems();
    const filtered = category === 'all' ? items : items.filter(i => i.category === category);

    if (!container) return;

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon">🍽️</div>
          <p>No items in this category yet.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(item => `
      <div class="menu-card">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="menu-card-image" onerror="this.src='https://via.placeholder.com/600x400?text=No+Image'">
        <div class="menu-card-body">
          <div class="menu-card-header">
            <h3>${escapeHtml(item.name)}</h3>
            <span class="menu-price">£${parseFloat(item.price).toFixed(2)}</span>
          </div>
          <p>${escapeHtml(item.description)}</p>
        </div>
      </div>
    `).join('');
  }

  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenu(btn.dataset.category);
    });
  });

  renderMenu('all');
});

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
