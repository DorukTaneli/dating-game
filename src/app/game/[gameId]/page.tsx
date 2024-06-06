'use client'

import {createTrait, pickTrait} from "~/server/trait/TraitService";
import {getPlayer} from "~/server/player/PlayerService";
import {getGameState} from "~/server/game/GameService";
import {useState, useEffect} from "react";
import {type Player} from "~/server/player/Player";
import {useRouter} from 'next/navigation'
import {dumpPartner} from "~/server/partner/PartnerService";

export default function Page({params}: { params: { gameId: number } }) {
    const router = useRouter();
    const [player, setPlayer] = useState(null as Player | null);
    const [gameState, setGameState] = useState(null as {playerNickname: string, partnerTraits: string[]}[] | null);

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

    useEffect(() => {
        async function getGameStateAsync(){
            const currentGameState = await getGameState(params.gameId);
            setGameState(currentGameState);
        }

        const interval = setInterval(() => {
            getGameStateAsync()
                .catch(console.error); // Always handle errors
        }, 2000); // Adjust the interval time as needed, here it's 2000 milliseconds (2 seconds)

        return () => clearInterval(interval); // This is important to clear the interval when the component unmounts
    }, [params.gameId]);

    if (player == null) {
        return <div>Loading...</div>;
    }

    async function onPickTraitClick() {
        document.getElementById('pickedTrait')!.innerText = await pickTrait(params.gameId, player!.id);
    }

    return (
        <main className="flex flex-col min-h-screen items-center justify-center gap-12">
            <div>GameId: {params.gameId}</div>
            <div>Player: {player.nickname}</div>
            <form action={createTrait} className="flex items-center justify-center">
                <input type="hidden" name="gameId" value={params.gameId}/>
                <input type="hidden" name="playerId" value={player.id}/>
                <input type="text" name="content" placeholder="Enter a trait" className="border border-gray-300 rounded p-2 m-2"/>
                <button type="submit" className="bg-rose-600 text-white rounded p-2 m-2">Submit</button>
            </form>
            <button onClick={onPickTraitClick} className="bg-rose-600 text-white rounded p-2 m-2">Pick Trait</button>
            <p id="pickedTrait"></p>
            <form action={dumpPartner} className="flex items-center justify-center">
                <input type="hidden" name="playerId" value={player.id}/>
                <button type="submit" className="bg-rose-600 text-white rounded p-2 m-2">Dump Partner</button>
            </form>
            <div>
                <h2>Game State</h2>
                <ul>
                    {gameState?.map((state, index) => (
                        <li key={index}>
                            <p>Player: {state.playerNickname}</p>
                            <p>Partner Traits: {state.partnerTraits.join(', ')}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
}
