export default function ErrorPage() {
  // Simulate a server-side crash
  throw new Error("Simulated System Crash");
  
  return <div>You won't see this.</div>;
}