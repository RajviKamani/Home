-- Run this in Supabase SQL Editor to add the meal_type column
-- Go to: https://supabase.com/dashboard/project/preutivarhutitaacymz/sql/new

-- Add meal_type column to announcements (breakfast / tiffin)
alter table tiffin_announcements
  add column if not exists meal_type text not null default 'tiffin';

-- Add meal_type column to votes
alter table tiffin_votes
  add column if not exists meal_type text not null default 'tiffin';

-- Drop old unique constraints and recreate with meal_type included
alter table tiffin_announcements drop constraint if exists tiffin_announcements_date_key;
alter table tiffin_announcements add constraint tiffin_announcements_date_meal_key unique (date, meal_type);

alter table tiffin_votes drop constraint if exists tiffin_votes_date_roommate_id_key;
alter table tiffin_votes add constraint tiffin_votes_date_meal_roommate_key unique (date, meal_type, roommate_id);
