export default async function AnalyticsPage() {
  // Simulate a slow database query
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Analytics Reports</h1>
      <p className="text-gray-400">This page was intentionally delayed by 2 seconds.</p>
    </div>
  );
}