import type {Player} from "~/server/player/Player";

export type GameState = {
    currentTurnsPlayer: Player,
    playerStates: PlayerState[]
}

export type PlayerState = {
    nickname: string,
    partnerTraits: string[]
}
