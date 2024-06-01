'use client'

import { joinGame } from "~/server/game/GameService";
import {useRouter} from 'next/navigation'

export default function Page() {
    const router = useRouter();

    async function onJoinGameClick(formData: FormData) {
        const gameID: number | null = await joinGame(formData);
        if (gameID == null) {
            document.getElementById('message')!.innerText = 'Game not found or password incorrect';
            return;
        }
        router.push(`/game/${gameID}`);
    }

    return (
        <main className="flex flex-col min-h-screen items-center justify-center gap-12">
            <form action={onJoinGameClick} className="flex items-center justify-center">
                <input type="text" name="gameId" placeholder="Game Id"
                       className="border border-gray-300 rounded p-2 m-2"/>
                <input type="text" name="password" placeholder="Game Password"
                       className="border border-gray-300 rounded p-2 m-2"/>
                <button type="submit" className="bg-rose-600 text-white rounded p-2 m-2">
                    Join Game
                </button>
            </form>
            <p id="message"></p>
        </main>
    );
}
