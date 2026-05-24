create table if not exists features (
  id serial primary key,
  title text not null,
  description text not null,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create unique index if not exists features_title_key on features (title);

create table if not exists plants (
  id serial primary key,
  feature_id integer not null references features (id) on delete cascade,
  name text not null,
  price_cents integer not null check (price_cents >= 0),
  stock integer not null default 0 check (stock >= 0),
  image_url text not null,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create unique index if not exists plants_feature_name_key on plants (feature_id, name);
