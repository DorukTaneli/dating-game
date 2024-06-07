'use client'

import { joinGame } from "~/server/game/GameService";
import {useRouter} from 'next/navigation'
import {useFormStatus} from "react-dom";

export default function Page() {
    const router = useRouter();

    async function onJoinGameClick(formData: FormData) {
        const game = await joinGame(formData);
        if (game == null) {
            document.getElementById('message')!.innerText = 'Game not found or password incorrect';
            return;
        }
        router.push(`/game/${game.id}`);
    }

    return (
        <main className="flex flex-col min-h-screen items-center justify-center gap-12">
            <form action={onJoinGameClick} className="flex flex-col items-end">
                <input type="text" name="gameId" placeholder="Game Id" required
                       className="border border-gray-300 rounded p-2 m-2"/>
                <input type="text" name="password" placeholder="Game Password"
                       className="border border-gray-300 rounded p-2 m-2"/>
                <input type="text" name="nickname" placeholder="Pick a nickname" required
                       className="border border-gray-300 rounded p-2 m-2"/>
                <JoinButton text="Join Game" pendingText="Joining..." />
            </form>
            <p id="message"></p>
        </main>
    );
}

export function JoinButton(props: { text: string, pendingText: string}) {
    const {pending} = useFormStatus()

    return (
        <button type="submit" disabled={pending} className="bg-rose-600 text-white rounded p-2 m-2">
            {pending ? props.pendingText : props.text}
        </button>
    )
}
