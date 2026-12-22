// ITCS333 A7 starter — root component.
// Build your app here (or split into components in src/components/).
// The API base is /api/items (mocked in tests and in dev via src/mocks).

import { useEffect, useState } from 'react';
function ItemList({ items, onSelect }) {
  if (items.length === 0) {
    return <p>No items found.</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onSelect(item)}
          >
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
function ItemDetail({ item, onBack }) {
  return (
    <section>
      <h2>{item.name}</h2>
      <p>{item.description || 'No description available.'}</p>
      <p>ID: {item.id}</p>

      <button type="button" onClick={onBack}>
        Back to Items
      </button>
    </section>
  );
}
function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Name is required.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      await onAdd(trimmedName);
      setName('');
    } catch (err) {
      setError(err.message || 'Failed to add item.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <h2>Add New Item</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="item-name">Item Name:</label>

        <input
          id="item-name"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError('');
          }}
        />

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? 'Adding...' : 'Add Item'}
        </button>
      </form>
    </section>
  );
}

export default function App() {
/App.jsx

import { useEffect, useState } from 'react';
function ItemList({ items, onSelect }) {
  if (items.length === 0) {
    return <p>No items found.</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onSelect(item)}
          >
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
function ItemDetail({ item, onBack }) {
  return (
    <section>
      <h2>{item.name}</h2>
      <p>{item.description || 'No description available.'}</p>
      <p>ID: {item.id}</p>

      <button type="button" onClick={onBack}>
        Back to Items
      </button>
    </section>
  );
}
function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Name is required.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      await onAdd(trimmedName);
      setName('');
    } catch (err) {
      setError(err.message || 'Failed to add item.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <h2>Add New Item</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="item-name">Item Name:</label>

        <input
          id="item-name"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError('');
          }}
        />

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? 'Adding...' : 'Add Item'}
        </button>
      </form>
    </section>
  );
}
export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  async function fetchItems() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/items');

      if (!response.ok) {
        throw new Error('Failed to fetch items.');
      }

      const data = await response.json();
      setItems(data);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  async function addItem(name) {
    const response = await fetch('/api/items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name }),
    });

    if (!response.ok) {
      throw new Error('Failed to add item.');
    }

    await fetchItems();
  }

  if (loading) {
    return (
      <div>
        <h1>Items</h1>
        <p role="status">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>Items</h1>
        <p role="alert">{error}</p>
        <button type="button" onClick={fetchItems}>
          Try Again
        </button>
      </div>
    );
  }
  return (
    <main>
      <h1>Items</h1>
      {selectedItem ? (
        <ItemDetail
          item={selectedItem}
          onBack={() => setSelectedItem(null)}
        />
      ) : (
        <>
          <section>
            <h2>All Items</h2>

            <ItemList
              items={items}
              onSelect={setSelectedItem}
            />
          </section>
          <AddItemForm onAdd={addItem} />
        </>
      )}
    </main>
      {/* TODO: list view, detail view, add-form, loading & error states */}
      <p>TODO: implement the Items app (see README).</p>
  );
}
