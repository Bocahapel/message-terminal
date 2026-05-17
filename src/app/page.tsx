import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center">
      <div className="font-mono text-green-400 text-sm space-y-2 p-6">
        <p className="text-green-300 text-base font-bold tracking-widest">
          MISSION TERMINAL v0.1
        </p>
        <p>{">"} STATUS ............. ONLINE</p>
        <p>{">"} AWAITING ORDERS</p>
        <span className="inline-block w-2 h-4 bg-green-400 animate-pulse" />
      </div>
    </main>
  );
}
