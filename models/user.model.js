import { pgTable, uuid,varchar,text,timestamp} from "drizzle-orm/pg-core";

export const userTable=pgTable('users',{
    id:uuid().defaultRandom().primaryKey().notNull(),

    firstname:varchar({length:255}).notNull(),
    lastname:varchar({length:255}),

    email:varchar({length:255}).notNull().unique(),

    password:text().notNull(),
    salt:text().notNull(),

    createdAt:timestamp().defaultNow().notNull(),
    updatedAt:timestamp().$onUpdate(()=>new Date())
})