1. Create new database in Turso
1. Add new databases info to `.env`
1. Sign into turso in default browser
1. `turso auth login`
1. `turso db shell [previous-db-name] .dump > [db-name].sql`
1. Remove from `[db-name].sql` file any commands we don't want (e.g., `__drizzle_migrations`)
1. `rm -rf ./migrations`
1. `npm run db:generate`
1. `npm run db:migrate`
1. `turso db shell [db-name] < [db-name].sql`
1. `npm run db:seed`
