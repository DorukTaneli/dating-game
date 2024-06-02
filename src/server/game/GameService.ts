'use server'

import {currentUser} from "@clerk/nextjs/server";
import {checkGameAndPassword, createGameInDb, joinGameInDb} from "~/server/game/GameRepository";
import {type Game} from "~/server/game/Game";
import * as console from "node:console";

export async function createGame(formData: FormData): Promise<Game> {
    const user = await currentUser()
    if (user == null) {
        throw new Error('User not authenticated')
    }

    // Use `user` to render user details or create UI elements
    return createGameInDb(formData.get('password') as string | null, user.id);
}

export async function joinGame(formData: FormData): Promise<number | null> {
    const user = await currentUser()
    if (user == null) {
        throw new Error('User not authenticated')
    }

    const canJoin = await checkGameAndPassword(parseInt(formData.get('gameId') as string), formData.get('password') as string | null);

    if (!canJoin) {
        return null;
    }

    return await joinGameInDb(parseInt(formData.get('gameId') as string), user.id);
}
