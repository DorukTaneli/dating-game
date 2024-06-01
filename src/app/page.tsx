'use client'

import {startGame} from "~/server/game/GameController";
import {type Game} from "~/server/game/Game";
import {useRouter} from 'next/navigation'

export default function HomePage() {
    const router = useRouter();

    async function onStartGameClick() {
        const game: Game = await startGame();
        router.push(`/game/${game.id}`);
    }

    return (
        <main className="flex flex-col min-h-screen items-center justify-center gap-8">
            <button onClick={onStartGameClick} className="bg-blue-600 hover:bg-blue-500 text-white rounded-md p-2 m-2">Create Game</button>
            {/*<button className="bg-slate-600 text-white rounded p-2 m-2">Join Game</button>*/}
            {/*<button className="bg-slate-600 text-white rounded p-2 m-2">How to play</button>*/}
        </main>
    );
}
