# SprintGlobalPay — Multi-Currency Converter

This project provides a simple currency converter web service and a minimal frontend.

## Features
- REST API endpoints:
  - `GET /rate?from=EUR&to=GBP` — returns exact rate from `exchange_rates` table
  - `GET /convert?from=USD&to=JPY&amount=10` — converts amount using stored rate
- PostgreSQL-backed `exchange_rates` table with all ordered pairs among USD, INR, SGD, EUR, GBP, JPY
- Simple frontend in `public/` that calls the REST APIs

## Setup (local)
1. Install dependencies
   - Node >= 18
   - PostgreSQL

2. Create database:

   createdb sprint_global_pay

3. Load schema & seed data:

   psql -h <host> -U <user> -d sprint_global_pay -f sql/schema.sql

4. Copy `.env.example` to `.env` and fill with your Postgres credentials.

5. Install Node dependencies and start server:

   npm install
   npm start

6. Open web UI:

   http://localhost:3000/

## Notes
- All rates are stored in the database; no hardcoded conversions in code.
- To add or update rates use SQL `INSERT`/`UPDATE` into `exchange_rates` table.

## API Examples
- Get rate:
  - `curl "http://localhost:3000/rate?from=EUR&to=GBP"`
- Convert:
  - `curl "http://localhost:3000/convert?from=USD&to=JPY&amount=10"`

## Author
Sprint Technology - Ujjwal Mandal
