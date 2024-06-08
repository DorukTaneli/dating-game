'use server'

import {currentUser} from "@clerk/nextjs/server";
import {getGame, insertGame, selectGameState} from "~/server/game/GameRepository";
import {createPlayer} from "~/server/player/PlayerService";
import {type Game} from "~/server/game/Game";
import {type GameState} from "~/server/game/GameState";
import {insertTurn} from "~/server/turn/TurnRepository";
import {selectCurrentTurnsPlayer} from "~/server/player/PlayerRepository";
import {numberOfRemainingTraits} from "~/server/trait/TraitRepository";

export async function createGame(formData: FormData): Promise<Game> {
    const user = await currentUser()
    if (user == null) {
        throw new Error('User not authenticated')
    }

    const game = await insertGame(formData.get('password') as string | null);
    const player = await createPlayer(game.id, formData.get('nickname') as string);
    await insertTurn(game.id, player.id);
    return game;
}

export async function joinGame(formData: FormData): Promise<Game | null> {
    const user = await currentUser()
    if (user == null) {
        throw new Error('User not authenticated')
    }

    const game = await getGame(parseInt(formData.get('gameId') as string));
    if (game == null) { // Game not found
        return null;
    }
    if (game.password !== formData.get('password')) { // Incorrect password
        return null;
    }

    await createPlayer(game.id, formData.get('nickname') as string);

    return game;
}

export async function getGameState(gameId: number): Promise<GameState> {
    const user = await currentUser()
    if (user == null) {
        throw new Error('User not authenticated')
    }
    const currentTurnsPlayer = await selectCurrentTurnsPlayer(gameId);
    const remainingTraits = await numberOfRemainingTraits(gameId);
    const playerStates = await selectGameState(gameId);
    return {currentTurnsPlayer, remainingTraits, playerStates};
}
