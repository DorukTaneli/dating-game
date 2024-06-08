# Dating Game

## Database Schema
```mermaid
erDiagram
    player 1--1 turn: plays
    player 1+--1 game: plays
    player 1--1+ trait: writes
    player 1--1+ partner: ex
    player 1--1 current_partner: dates
    current_partner 1--1 partner: is
    game 1--1+ trait: has
    turn 1--1 game: in
    partner 1--1+ trait: has

    game {
        serial id PK
        text password
        smallint user_turn
    }
    
    turn {
        serial id PK
        integer game_id FK
        integer player_id FK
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
    
    current_partner {
        serial id PK
        integer player_id FK
        integer partner_id FK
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
- [ ] Dump partner
- [ ] Make gameState cleaner
