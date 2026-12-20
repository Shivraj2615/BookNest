import "./Loading.css";

function BookCardSkeleton() {
  return (
    <div className="bn-skeleton-book-card">
      <div className="bn-skeleton bn-skeleton-book-img" />
      <div className="bn-skeleton-book-body">
        <div className="bn-skeleton bn-skeleton--text" style={{ width: "88%" }} />
        <div className="bn-skeleton bn-skeleton--text" style={{ width: "60%" }} />
        <div
          className="bn-skeleton bn-skeleton--text"
          style={{ width: "38%", height: "16px", marginTop: "4px" }}
        />
      </div>
    </div>
  );
}

export default function SkeletonLoader({
  variant = "book-grid",
  count = 8,
  columns = 5,
}) {
  const items = Array.from({ length: count });

  if (variant === "book-grid") {
    return (
      <div
        className="bn-skeleton-wrap bn-skeleton-book-grid"
        role="status"
        aria-live="polite"
        aria-label="Loading books"
      >
        {items.map((_, index) => (
          <BookCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (variant === "book-details") {
    return (
      <div
        className="bn-skeleton-wrap"
        role="status"
        aria-live="polite"
        aria-label="Loading book details"
      >
        <div className="bn-skeleton-details-card">
          <div className="bn-skeleton bn-skeleton-details-img" />
          <div className="bn-skeleton-details-info">
            <div className="bn-skeleton bn-skeleton--title" style={{ height: "32px", width: "75%" }} />
            <div className="bn-skeleton bn-skeleton--text" style={{ width: "35%", height: "16px" }} />
            <div className="bn-skeleton bn-skeleton--text" style={{ width: "22%", height: "24px", marginTop: "6px" }} />
            <div className="bn-skeleton bn-skeleton--text" style={{ width: "100%", marginTop: "10px" }} />
            <div className="bn-skeleton bn-skeleton--text" style={{ width: "96%" }} />
            <div className="bn-skeleton bn-skeleton--text" style={{ width: "80%" }} />
            <div className="bn-skeleton-details-actions">
              <div className="bn-skeleton bn-skeleton--btn" />
              <div className="bn-skeleton bn-skeleton--btn" style={{ width: "155px" }} />
            </div>
          </div>
        </div>

        <div className="bn-skeleton-reviews">
          <div className="bn-skeleton bn-skeleton--title" style={{ width: "140px" }} />
          <div className="bn-skeleton" style={{ height: "40px", width: "180px" }} />
          <div className="bn-skeleton" style={{ height: "90px", width: "100%" }} />
          <div className="bn-skeleton bn-skeleton--btn" style={{ width: "130px" }} />
        </div>
      </div>
    );
  }

  if (variant === "cart") {
    return (
      <div
        className="bn-skeleton-wrap bn-skeleton-cart-layout"
        role="status"
        aria-live="polite"
        aria-label="Loading cart"
      >
        <div className="bn-skeleton-cart-items">
          {items.map((_, index) => (
            <div className="bn-skeleton-cart-item" key={index}>
              <div className="bn-skeleton bn-skeleton-cart-img" />
              <div className="bn-skeleton-cart-info">
                <div className="bn-skeleton bn-skeleton--text" style={{ width: "70%", height: "18px" }} />
                <div className="bn-skeleton bn-skeleton--text" style={{ width: "28%", height: "16px" }} />
              </div>
              <div className="bn-skeleton-cart-controls">
                <div className="bn-skeleton" style={{ width: "110px", height: "36px" }} />
                <div className="bn-skeleton" style={{ width: "76px", height: "36px" }} />
              </div>
            </div>
          ))}
        </div>

        <div className="bn-skeleton-cart-summary">
          <div className="bn-skeleton bn-skeleton--title" style={{ width: "60%" }} />
          <div className="bn-skeleton bn-skeleton--text" style={{ width: "100%" }} />
          <div className="bn-skeleton bn-skeleton--text" style={{ width: "100%", height: "20px" }} />
          <div className="bn-skeleton bn-skeleton--btn" style={{ width: "100%", marginTop: "6px" }} />
        </div>
      </div>
    );
  }

  if (variant === "orders") {
    return (
      <div
        className="bn-skeleton-wrap bn-skeleton-orders-list"
        role="status"
        aria-live="polite"
        aria-label="Loading orders"
      >
        {items.map((_, index) => (
          <div className="bn-skeleton-order-card" key={index}>
            <div className="bn-skeleton-order-header">
              <div className="bn-skeleton bn-skeleton--title" style={{ width: "150px", height: "20px" }} />
              <div className="bn-skeleton-order-meta">
                <div className="bn-skeleton bn-skeleton--text" style={{ width: "90px" }} />
                <div className="bn-skeleton bn-skeleton--text" style={{ width: "80px" }} />
                <div className="bn-skeleton bn-skeleton--text" style={{ width: "70px" }} />
              </div>
            </div>
            <div className="bn-skeleton-order-book">
              <div className="bn-skeleton bn-skeleton-order-thumb" />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
                <div className="bn-skeleton bn-skeleton--text" style={{ width: "55%" }} />
                <div className="bn-skeleton bn-skeleton--text" style={{ width: "30%" }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "table") {
    const colArray = Array.from({ length: columns });
    const gridTemplate = `repeat(${columns}, minmax(0, 1fr))`;

    return (
      <div
        className="bn-skeleton-wrap bn-skeleton-table"
        role="status"
        aria-live="polite"
        aria-label="Loading table data"
      >
        <div
          className="bn-skeleton-table-row bn-skeleton-table-header"
          style={{ gridTemplateColumns: gridTemplate }}
        >
          {colArray.map((_, colIdx) => (
            <div
              key={colIdx}
              className="bn-skeleton bn-skeleton--text"
              style={{ width: colIdx === 0 ? "50%" : "70%", height: "14px" }}
            />
          ))}
        </div>

        {items.map((_, rowIdx) => (
          <div
            key={rowIdx}
            className="bn-skeleton-table-row"
            style={{ gridTemplateColumns: gridTemplate }}
          >
            {colArray.map((_, colIdx) => (
              <div
                key={colIdx}
                className="bn-skeleton"
                style={{
                  height: colIdx === 0 ? "56px" : "16px",
                  width: colIdx === 0 ? "44px" : "80%",
                }}
              />
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (variant === "profile") {
    return (
      <div
        className="bn-skeleton-wrap"
        role="status"
        aria-live="polite"
        aria-label="Loading profile"
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", paddingBottom: "16px", borderBottom: "1px solid #e9ecef" }}>
          <div className="bn-skeleton bn-skeleton--title" style={{ width: "160px", height: "28px" }} />
          <div className="bn-skeleton" style={{ width: "68px", height: "26px", borderRadius: "20px" }} />
        </div>
        {Array.from({ length: 5 }).map((_, index) => (
          <div className="bn-skeleton-profile-row" key={index}>
            <div className="bn-skeleton bn-skeleton--text" style={{ width: "110px" }} />
            <div className="bn-skeleton bn-skeleton--text" style={{ width: "180px" }} />
          </div>
        ))}
        <div className="bn-skeleton bn-skeleton--btn" style={{ width: "100%", height: "44px", marginTop: "24px" }} />
      </div>
    );
  }

  if (variant === "form") {
    return (
      <div
        className="bn-skeleton-wrap bn-skeleton-form"
        role="status"
        aria-live="polite"
        aria-label="Loading form"
      >
        <div className="bn-skeleton bn-skeleton--title" style={{ width: "140px", margin: "0 auto 8px" }} />
        {Array.from({ length: count }).map((_, index) => (
          <div className="bn-skeleton-form-field" key={index}>
            <div className="bn-skeleton bn-skeleton--text" style={{ width: "90px" }} />
            <div
              className="bn-skeleton"
              style={{ height: index === 2 ? "100px" : "42px", width: "100%" }}
            />
          </div>
        ))}
        <div className="bn-skeleton bn-skeleton--btn" style={{ width: "100%", height: "44px", marginTop: "8px" }} />
      </div>
    );
  }

  return (
    <div
      className="bn-skeleton-wrap"
      role="status"
      aria-live="polite"
      aria-label="Loading content"
    >
      {items.map((_, index) => (
        <div
          key={index}
          className="bn-skeleton bn-skeleton--text"
          style={{ marginBottom: "10px" }}
        />
      ))}
    </div>
  );
}
