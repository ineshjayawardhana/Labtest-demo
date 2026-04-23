import { useState, useMemo, useTransition, useDeferredValue } from "react";

function ItemList() {
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();

  const items = useMemo(
    () => Array.from({ length: 1000 }, (_, i) => `Item ${i + 1}`),
    []
  );

  const deferredQuery = useDeferredValue(query);

  const filteredItems = useMemo(
    () => items.filter((item) =>
      item.toLowerCase().includes(deferredQuery.toLowerCase())
    ),
    [items, deferredQuery]
  );

  return (
    <div className="card">
      <div className="list-header">
        <span className="list-title">🗂️ Item Library</span>
        <span className="list-count">{filteredItems.length} items</span>
      </div>

      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Search items…"
          value={query}
          onChange={(e) =>
            startTransition(() => setQuery(e.target.value))
          }
        />
      </div>

      {isPending && (
        <div className="updating-badge">
          <span>⟳</span> Updating…
        </div>
      )}

      {filteredItems.length === 0 ? (
        <div className="no-results">No items match your search.</div>
      ) : (
        <div className="item-grid">
          {filteredItems.map((item) => (
            <div key={item} className="item-chip">
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ItemList;