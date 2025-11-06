# Filling database with initial data

For both modes (dev and prod) you have to fill DB with initial data.
If database is empty then after launching databasw you have to follow instructions in
the `database/seed/README.md` file to fill database quotes and categories.
All necessary database file are located in the `database/data`

---

# Running API service in DEVELOPMENT mode

## Run docker containers for the PostgreSQL and Adminer

1. Change directory to the `server` folder
2. Run DB containers using `docker compose up -d`

## Install NPM dependencies

1. Change directory to the `server` folder
2. Install necessary NPM dependencies `npm install`

## Run Node.js application in DEVELOPMENT mode

1. Change directory to the `server` folder
2. Run Node.js application using NPM script `npm run dev`

## Stop application

1. Stop Node.js application using `Ctrl + C` in the terminal
2. Stop DB containers using `docker compose down`

---

# Running API service in PRODUCTION mode

## Run PostgreSQL database somewhere in production

1. Copy database credentials for the next step

## Add environment variables

1. Create `.env` file in the `server` folder
2. Fill environment variables based on the `.env.sample` file

## Install NPM dependencies

1. Change directory to the `server` folder
2. Install necessary NPM dependencies `npm install`

## Run Node.js application in PRODUCTION mode

1. Change directory to the `server` folder
2. Run Node.js application using NPM script `npm start`
