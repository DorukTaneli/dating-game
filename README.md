# Create T3 App

This is a [T3 Stack](https://create.t3.gg/) project bootstrapped with `create-t3-app`.

## What's next? How do I make an app with this?

We try to keep this project as simple as possible, so you can start with just the scaffolding we set up for you, and add additional things later when they become necessary.

If you are not familiar with the different technologies used in this project, please refer to the respective docs. If you still are in the wind, please join our [Discord](https://t3.gg/discord) and ask for help.

- [Next.js](https://nextjs.org)
- [NextAuth.js](https://next-auth.js.org)
- [Prisma](https://prisma.io)
- [Drizzle](https://orm.drizzle.team)
- [Tailwind CSS](https://tailwindcss.com)
- [tRPC](https://trpc.io)

## Learn More

To learn more about the [T3 Stack](https://create.t3.gg/), take a look at the following resources:

- [Documentation](https://create.t3.gg/)
- [Learn the T3 Stack](https://create.t3.gg/en/faq#what-learning-resources-are-currently-available) — Check out these awesome tutorials

You can check out the [create-t3-app GitHub repository](https://github.com/t3-oss/create-t3-app) — your feedback and contributions are welcome!

## How do I deploy this?

Follow our deployment guides for [Vercel](https://create.t3.gg/en/deployment/vercel), [Netlify](https://create.t3.gg/en/deployment/netlify) and [Docker](https://create.t3.gg/en/deployment/docker) for more information.

## Database Schema
```mermaid
erDiagram
    player 1+--1 game: plays
    player 1--1+ trait: writes
    player 1--1+ partner: dates
    game 1--1+ trait: has
    partner 1--1+ trait: has

    game {
        serial id PK
        text password
        smallint user_turn
    }
    
    player {
        serial id PK
        integer game_id FK
        text user_id "clerk user_id"
        text nickname
        
    }
    
    trait {
        serial id PK
        integer game_id FK
        text player_id FK
        integer partner_id FK
        text content
    }
    
    partner {
        serial id PK
        integer player_id FK
    }
```

## Flows

### Create Game
```mermaid
sequenceDiagram
    FE ->> GameService: createGame(gamePassword, playerNickname)
    GameService ->> GameService: Get user_id from clerk
    GameService ->> GameRepository: createGame(gamePassword, playerNickname, userId)
    GameRepository ->> DB: Create player and game
    GameRepository ->> GameService: game
    GameService ->> FE: game
    FE ->> FE: Redirect to /game/[gameId]
``` 

### Join Game
```mermaid
sequenceDiagram
    FE ->> GameService: joinGame(gameId, gamePassword, playerNickname)
    GameService ->> GameService: get user_id from clerk
    GameService ->> GameRepository: canJoinGame(gameId, gamePassword)
    GameRepository ->> GameService: boolean
    alt canJoinGame == false
        GameService ->> FE: gameId = null
    end
    GameService ->> GameRepository: joinGame(gameId, playerNickname, userId)
    GameRepository ->> DB: Create player
    GameRepository ->> GameService: gameId
    GameService ->> FE: gameId
    FE ->> FE: Redirect to /game/[gameId]
```

## Todo
