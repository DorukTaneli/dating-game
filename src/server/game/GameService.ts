'use server'

import {insertGame} from "~/server/game/GameRepository";
import {type Game} from "~/server/game/Game";

export async function createGame() : Promise<Game> {
    return insertGame();
}
