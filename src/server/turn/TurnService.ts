'use server'

import {selectPlayersInGameOrderedById} from "~/server/player/PlayerRepository";
import {updateTurn} from "~/server/turn/TurnRepository";

export async function nextTurn(gameId: number, playerId: number): Promise<void> {
    const players = await selectPlayersInGameOrderedById(gameId);

    for (let i = 0; i < players.length; i++) {
        if (players[i]!.id === playerId) {
            if (i === players.length - 1) {
                await updateTurn(gameId, players[0]!.id);
            } else {
                await updateTurn(gameId, players[i + 1]!.id);
            }
            return;
        }
    }
}
