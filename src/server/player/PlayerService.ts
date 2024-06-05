'use server'

import {currentUser} from "@clerk/nextjs/server";
import {type Player} from "~/server/player/Player";
import {insertPlayer, selectPlayer} from "~/server/player/PlayerRepository";
import {createPartner} from "~/server/partner/PartnerService";

export async function createPlayer(gameId: number, nickname: string): Promise<Player> {
    const user = await currentUser()
    if (user == null) {
        throw new Error('User not authenticated')
    }
    const player: Player = await insertPlayer(gameId, user.id, nickname);
    await createPartner(player.id);
    return player;
}

export async function getPlayer(gameId: number): Promise<Player | null> {
    const user = await currentUser()
    if (user == null) {
        throw new Error('User not authenticated')
    }

    return selectPlayer(gameId, user.id);
}
