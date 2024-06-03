'use client'

import {createTrait, getRandomTrait} from "~/server/trait/TraitService";
import {getPlayer} from "~/server/player/PlayerService";
import {useState, useEffect} from "react";
import {type Player} from "~/server/player/Player";
import {useRouter} from 'next/navigation'

export default function Page({params}: { params: { gameId: number } }) {
    const router = useRouter();
    const [player, setPlayer] = useState(null as Player | null);

    useEffect(() => {
        const getPlayerAsync = async () => {
            const currentPlayer = await getPlayer(params.gameId);
            if (currentPlayer == null) {
                router.push('/game/join');
            }
            setPlayer(currentPlayer);
        }
        
        void getPlayerAsync()
    }, [router, params.gameId]);

    if (player == null) {
        return <div>Loading...</div>;
    }

    async function onPickTraitClick() {
        document.getElementById('pickedTrait')!.innerText = await getRandomTrait(params.gameId);
    }

    return (
        <main className="flex flex-col min-h-screen items-center justify-center gap-12">
            <div>GameId: {params.gameId}</div>
            <div>Player: {player.nickname}</div>
            <form action={createTrait} className="flex items-center justify-center">
                <input type="hidden" name="gameId" value={params.gameId}/>
                <input type="hidden" name="playerId" value={player.id}/>
                <input type="text" name="content" placeholder="Enter a trait"
                       className="border border-gray-300 rounded p-2 m-2"/>
                <button type="submit" className="bg-rose-600 text-white rounded p-2 m-2">
                    Submit
                </button>
            </form>
            <button onClick={onPickTraitClick} className="bg-rose-600 text-white rounded p-2 m-2"> Pick Trait</button>
            <p id="pickedTrait"></p>
        </main>
    );
}
