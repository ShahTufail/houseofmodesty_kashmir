const CatalogPage = () => {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        background: "var(--glass-bg)",
        color: "var(--ink)",
        fontFamily: "var(--font-sans)",
      }}
    >
      <section
        style={{
          width: "min(1100px, 100%)",
          minHeight: "520px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "72px 32px",
          boxSizing: "border-box",
          border: "1px solid var(--gold)",
          borderRadius: "4px",
          background: "var(--glass-bg)",
          boxShadow: "var(--glass-shadow)",
        }}
      >
        <div
          aria-label="House of Modesty logo"
          style={{
            width: "112px",
            height: "112px",
            display: "grid",
            placeItems: "center",
            marginBottom: "36px",
            border: "1px solid var(--gold)",
            borderRadius: "50%",
            color: "var(--gold)",
            background: "rgba(138, 104, 47, 0.06)",
            boxSizing: "border-box",
          }}
        >
          <img
            src="/brand-logo.jpeg"
            alt="House of Modesty logo"
            style={{ width: "80px", height: "80px", objectFit: "contain" }}
          />
        </div>

        <p
          style={{
            margin: "0 0 18px",
            color: "var(--gold)",
            fontFamily: "var(--font-sans)",
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "6px",
            textTransform: "uppercase",
          }}
        >
          The new collection
        </p>

        <h1
          style={{
            margin: 0,
            fontSize: "clamp(56px, 10vw, 112px)",
            fontWeight: 400,
            lineHeight: 0.95,
            letterSpacing: "-4px",
          }}
        >
          Coming Soon
        </h1>

        <div
          style={{
            width: "80px",
            height: "1px",
            margin: "34px 0",
            background: "var(--gold)",
          }}
        />

        <p
          style={{
            maxWidth: "560px",
            margin: 0,
            color: "var(--muted)",
            fontFamily: "var(--font-sans)",
            fontSize: "16px",
            lineHeight: 1.8,
          }}
        >
          Timeless elegance, modest silhouettes, and thoughtfully curated pieces
          are arriving soon.
        </p>
      </section>
    </main>
  );
}

export default CatalogPage;
