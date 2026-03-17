import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

export default async function PulseDashboard() {
  // Fetch latest 20 metrics from Redis
  const rawMetrics = await redis.lrange('metrics:local-test-key', 0, 19);
  const metrics = rawMetrics.map((m: any) => JSON.parse(m));

  return (
    <div className="p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Live Pulse Feed</h1>
      <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-zinc-800 text-xs uppercase text-zinc-400">
            <tr>
              <th className="p-4">Path</th>
              <th className="p-4">Latency</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((m, i) => (
              <tr key={i} className="border-t border-zinc-800">
                <td className="p-4 font-mono text-blue-400">{m.path}</td>
                <td className={`p-4 ${m.duration > 1000 ? 'text-red-500' : 'text-green-500'}`}>
                  {m.duration}ms
                </td>
                <td className="p-4">{m.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}