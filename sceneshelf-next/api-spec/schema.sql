-- Skema minimal yang beda dari proyek lama (tambahan: lists, list_items, follows, bookmarks, microreviews)
create table users (
  id bigserial primary key,
  name text not null,
  username text unique,
  email text unique not null,
  password_hash text not null,
  is_admin boolean default false,
  avatar_url text,
  created_at timestamp,
  updated_at timestamp
);

create table films (
  id bigserial primary key,
  tmdb_id bigint,
  title text not null,
  overview text,
  poster_url text,
  release_year int,
  created_at timestamp,
  updated_at timestamp
);

create table genres (
  id bigserial primary key,
  name text unique not null
);

create table film_genre (
  film_id bigint references films(id) on delete cascade,
  genre_id bigint references genres(id) on delete cascade,
  primary key (film_id, genre_id)
);

create table lists (
  id bigserial primary key,
  owner_id bigint references users(id),
  name text not null,
  description text,
  is_public boolean default true,
  created_at timestamp,
  updated_at timestamp
);

create table list_items (
  list_id bigint references lists(id) on delete cascade,
  film_id bigint references films(id) on delete cascade,
  position int default 0,
  note text,
  added_by bigint references users(id),
  created_at timestamp,
  primary key (list_id, film_id)
);

create table microreviews (
  id bigserial primary key,
  film_id bigint references films(id) on delete cascade,
  user_id bigint references users(id) on delete cascade,
  body text check (length(body) <= 280),
  rating int check (rating between 1 and 10),
  created_at timestamp,
  updated_at timestamp
);

create table bookmarks (
  user_id bigint references users(id) on delete cascade,
  film_id bigint references films(id) on delete cascade,
  created_at timestamp,
  primary key (user_id, film_id)
);

create table follows (
  follower_id bigint references users(id) on delete cascade,
  followee_id bigint references users(id) on delete cascade,
  created_at timestamp,
  primary key (follower_id, followee_id)
);