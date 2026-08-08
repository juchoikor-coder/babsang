/**
 * Admin — Menu CRUD Manager
 */

document.addEventListener('DOMContentLoaded', () => {
  const tableBody = document.getElementById('menuTableBody');
  const modal = document.getElementById('menuModal');
  const modalTitle = document.getElementById('modalTitle');
  const form = document.getElementById('menuForm');
  const addBtn = document.getElementById('addItemBtn');
  const closeBtn = document.getElementById('closeModal');
  const cancelBtn = document.getElementById('cancelBtn');
  const imageInput = document.getElementById('itemImage');
  const imagePreview = document.getElementById('imagePreview');

  let editingId = null;

  // Render table
  function renderTable() {
    const items = getMenuItems();
    if (!tableBody) return;

    if (items.length === 0) {
      tableBody.innerHTML = `
        <tr><td colspan="5" class="empty-state">
          <div class="empty-state-icon">📭</div>
          <p>No menu items yet. Click "Add Item" to get started.</p>
        </td></tr>
      `;
      return;
    }

    tableBody.innerHTML = items.map(item => `
      <tr data-id="${item.id}">
        <td><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="thumb" onerror="this.src='https://via.placeholder.com/60?text=No+Image'"></td>
        <td><strong>${escapeHtml(item.name)}</strong><br><span style="color:var(--color-text-muted);font-size:0.8rem;">${escapeHtml(item.description.substring(0, 60))}${item.description.length > 60 ? '...' : ''}</span></td>
        <td><span style="text-transform:capitalize;">${escapeHtml(item.category)}</span></td>
        <td><strong>£${parseFloat(item.price).toFixed(2)}</strong></td>
        <td class="actions">
          <button class="btn btn-sm btn-success" onclick="editItem('${item.id}')">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteItem('${item.id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  }

  // Open modal for add
  addBtn?.addEventListener('click', () => {
    editingId = null;
    modalTitle.textContent = 'Add Menu Item';
    form.reset();
    imagePreview.src = '';
    imagePreview.style.display = 'none';
    modal.classList.add('active');
  });

  // Close modal
  function closeModal() {
    modal.classList.remove('active');
    editingId = null;
  }

  closeBtn?.addEventListener('click', closeModal);
  cancelBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Image preview
  imageInput?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        imagePreview.src = ev.target.result;
        imagePreview.style.display = 'block';
      };
      reader.readAsDataURL(file);
    }
  });

  // Form submit
  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('itemName').value.trim();
    const description = document.getElementById('itemDesc').value.trim();
    const price = parseFloat(document.getElementById('itemPrice').value);
    const category = document.getElementById('itemCategory').value;
    const imageFile = imageInput.files[0];

    if (!name || !description || isNaN(price) || !category) {
      alert('Please fill in all required fields.');
      return;
    }

    const processSave = (imageUrl) => {
      const data = { name, description, price, category, image: imageUrl };

      if (editingId) {
        // Keep existing image if no new one uploaded
        if (!imageUrl && editingId) {
          const items = getMenuItems();
          const existing = items.find(i => i.id === editingId);
          if (existing) data.image = existing.image;
        }
        updateMenuItem(editingId, data);
      } else {
        addMenuItem(data);
      }

      renderTable();
      closeModal();
    };

    if (imageFile) {
      const reader = new FileReader();
      reader.onload = (ev) => processSave(ev.target.result);
      reader.readAsDataURL(imageFile);
    } else {
      processSave(editingId ? null : 'https://via.placeholder.com/600x400?text=No+Image');
    }
  });

  // Global edit handler
  window.editItem = (id) => {
    const items = getMenuItems();
    const item = items.find(i => i.id === id);
    if (!item) return;

    editingId = id;
    modalTitle.textContent = 'Edit Menu Item';
    document.getElementById('itemName').value = item.name;
    document.getElementById('itemDesc').value = item.description;
    document.getElementById('itemPrice').value = item.price;
    document.getElementById('itemCategory').value = item.category;
    imagePreview.src = item.image;
    imagePreview.style.display = 'block';
    imageInput.value = '';
    modal.classList.add('active');
  };

  // Global delete handler
  window.deleteItem = (id) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    deleteMenuItem(id);
    renderTable();
  };

  // Reset defaults
  document.getElementById('resetDefaults')?.addEventListener('click', () => {
    if (!confirm('This will reset all menu items to default demo data. Continue?')) return;
    resetToDefaults();
    renderTable();
  });

  // Initial render
  renderTable();
});

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
