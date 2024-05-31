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
    clerk_user 1+--1 user_game: plays
    user_game 1--1+ game: plays
    clerk_user 1--1+ trait: writes
    partner 1+--1 game: belongs-to
    clerk_user 1--1+ partner: dates
    game 1--1+ trait: has
    partner 1--1+ trait: has
    
    clerk_user

    game {
        serial id PK
        text current_user_id
    }
    
    user_game {
        integer game_id PK
        text user_id PK "clerk user_id"
    }
    
    trait {
        serial id PK
        integer game_id FK
        text author_id "clerk user_id"
        integer partner_id FK
        text content
    }
    
    partner {
        serial id PK
        integer game_id FK
        text partner_id "clerk user_id"
    }
```

## Flows
```mermaid
sequenceDiagram
    form ->> TraitController: create trait
    TraitController ->> TraitService: create trait
    TraitService ->> TraitRepository: create trait
```