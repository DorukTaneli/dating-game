'use client'

import {createTrait, pickTrait} from "~/server/trait/TraitService";
import {getPlayer} from "~/server/player/PlayerService";
import {getGameState} from "~/server/game/GameService";
import React, {useState, useEffect} from "react";
import {type Player} from "~/server/player/Player";
import {useRouter} from 'next/navigation'
import {dumpPartner} from "~/server/partner/PartnerService";
import {useFormStatus} from "react-dom";
import {type GameState} from "~/server/game/GameState";

export default function Page({params}: { params: { gameId: number } }) {
    const router = useRouter();
    const [player, setPlayer] = useState(null as Player | null);
    const [gameState, setGameState] = useState(null as GameState | null);
    const [isTurn, setIsTurn] = useState(false);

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
            console.log("isTurn: ", currentGameState.currentTurnsPlayer.id === player?.id);
            setIsTurn(currentGameState.currentTurnsPlayer.id === player?.id);
        }

        const interval = setInterval(() => {
            getGameStateAsync()
                .catch(console.error); // Always handle errors
        }, 2000); // Adjust the interval time as needed, here it's 2000 milliseconds (2 seconds)

        return () => clearInterval(interval); // This is important to clear the interval when the component unmounts
    }, [params.gameId, player?.id]);

    if (player == null || gameState == null) {
        return <div>Loading...</div>;
    }

    async function onPickTraitClick() {
        const trait = await pickTrait(params.gameId, player!.id);
        document.getElementById('pickedTrait')!.innerText = trait?.content ?? "No trait left that isn't written by you."
        setIsTurn(false);
    }

    async function handleCreateTraitSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        await createTrait(new FormData(form));
        form.reset(); // Clear the form
    }

    return (
        <main className="flex flex-col min-h-screen items-center justify-center gap-12">
            <div>GameId: {params.gameId}</div>
            <div>Player: {player.nickname}</div>
            <form onSubmit={handleCreateTraitSubmit} className="flex items-center justify-center">
                <input type="hidden" name="gameId" value={params.gameId}/>
                <input type="hidden" name="playerId" value={player.id}/>
                <input type="text" name="content" placeholder="Enter a trait" required className="border border-gray-300 rounded p-2 m-2"/>
                <AddTraitButton text="Add Trait" pendingText="Adding Trait"/>
            </form>
            <form action={onPickTraitClick} className="flex items-center justify-center">
                <PickTraitButton shouldWait={!isTurn}/>
            </form>
            <p id="pickedTrait"></p>
            <form action={dumpPartner} className="flex items-center justify-center">
                <input type="hidden" name="playerId" value={player.id}/>
                <button type="submit" disabled={!isTurn} className="bg-rose-600 disabled:bg-gray-400 text-white rounded p-2 m-2">Dump Partner</button>
            </form>
            <div className="prose">
                <h2>{gameState?.currentTurnsPlayer.nickname}&#39;s turn</h2>
                <p>{gameState?.remainingTraits} trait(s) left</p>
                <ul>
                    {gameState?.playerStates.map((PlayerState, index) => (
                        <li key={index}>
                            <p>{PlayerState.nickname}</p>
                            <p>Partner Traits: {PlayerState.partnerTraits.join(' | ')}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
}

function AddTraitButton(props: { text: string, pendingText: string}) {
    const {pending} = useFormStatus();

    return (
        <button type="submit" disabled={pending} className="bg-rose-600 text-white rounded p-2 m-2">
            {pending ? props.pendingText : props.text}
        </button>
    );
}

function PickTraitButton(props: {shouldWait: boolean}) {
    const {pending} = useFormStatus();

    return (
        <button type="submit" disabled={props.shouldWait || pending} className="bg-rose-600 disabled:bg-gray-400 text-white rounded p-2 m-2">
            {pending ? "Picking Trait" : "Pick Trait"}
        </button>
    );
}
