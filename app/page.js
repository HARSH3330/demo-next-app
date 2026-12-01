const sha = (process.env.NEXT_PUBLIC_COMMIT_SHA || "local build").slice(0, 7);
const buildTime = process.env.NEXT_PUBLIC_BUILD_TIME || "local build";

export default function Home() {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", textAlign: "center", padding: "4rem 1rem" }}>
      <h1 style={{ fontSize: "3.5rem" }}>Deployed by ShipIt ✅</h1>
      <p>
        Commit: <code id="commit-sha">{sha}</code>
      </p>
      <p>Build time (IST): {buildTime}</p>
      <p>Repo: demo-next-app</p>
    </main>
  );
}
