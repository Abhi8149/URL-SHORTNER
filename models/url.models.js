import { pgTable,uuid,varchar,text,timestamp,primaryKey} from "drizzle-orm/pg-core";
import { userTable } from "./index.js";

export const urlTable=pgTable('urls',{
   id:uuid().primaryKey().defaultRandom(),
   shortcode:varchar({length:255}).notNull().unique(),
   targetURL:text().notNull(),

   userId:uuid('user_id').references(()=>userTable.id).notNull(),

   createdAt:timestamp().defaultNow().notNull(),
   updatedAt:timestamp().$onUpdate(()=>new Date())
})