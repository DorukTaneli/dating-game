'use server'


import {type Game} from "~/server/game/Game";
import {createGame} from "~/server/game/GameService";

export async function startGame() : Promise<Game> {
    return createGame();
}
