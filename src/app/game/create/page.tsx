'use client'

import { createGame } from "~/server/game/GameService";
import type {Game} from "~/server/game/Game";
import {useRouter} from 'next/navigation'

export default function Page() {
    const router = useRouter();

    async function onStartGameClick(formData: FormData) {
        const game: Game = await createGame(formData);
        router.push(`/game/${game.id}`);
    }

    return (
        <main className="flex flex-col min-h-screen items-center justify-center gap-12">
            <form action={onStartGameClick} className="flex items-center justify-center">
                <input type="text" name="password" placeholder="Game Password"
                       className="border border-gray-300 rounded p-2 m-2"/>
                <input type="text" name="nickname" placeholder="Pick a nickname"
                       className="border border-gray-300 rounded p-2 m-2"/>
                <button type="submit" className="bg-rose-600 text-white rounded p-2 m-2">
                    Create Game
                </button>
            </form>
        </main>
    );
}
