'use client'

import Link from 'next/link'

export default function HomePage() {
    return (
        <main className="flex flex-col min-h-screen items-center justify-center gap-8">
            <Link className="bg-rose-600 rounded p-2 w-32 text-center text-white" href={"/game/create"}>Create Game</Link>
            <Link className="bg-rose-600 rounded p-2 w-32 text-center text-white" href={"/game/join"}>Join Game</Link>
            <Link className="bg-rose-600 rounded p-2 w-32 text-center text-white" href={"/how-to-play"}>How to play</Link>
        </main>
    );
}
