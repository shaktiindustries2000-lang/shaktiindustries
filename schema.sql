create extension if not exists pgcrypto;
create table categories(id uuid primary key default gen_random_uuid(),name text not null,slug text unique not null,description text,sort_order int default 0,created_at timestamptz default now());
create table products(id uuid primary key default gen_random_uuid(),
 name text not null,slug text unique not null,category_id uuid references categories(id) on delete set null,
 short_description text,description text,main_image text,gallery text[] default '{}',image_alt text,
 specs jsonb default '[]',applications text[] default '{}',features text[] default '{}',related_slugs text[] default '{}',
 seo_title text,seo_description text,seo_keywords text,schema_json jsonb,
 published boolean default true,created_at timestamptz default now(),updated_at timestamptz default now());
create index on products(category_id);create index on products(published,created_at desc);
create table enquiries(id uuid primary key default gen_random_uuid(),name text not null,company text,email text not null,phone text not null,
 product text,message text not null,status text not null default 'new' check(status in('new','read','contacted','converted')),
 admin_notes text,created_at timestamptz default now());
create index on enquiries(status,created_at desc);
-- Row level security: the app reads/writes only through the server using the service-role key.
alter table categories enable row level security;alter table products enable row level security;alter table enquiries enable row level security;
-- Sample categories (edit freely). Sample products below are demo data with no images.
insert into categories(name,slug,sort_order) values
('Paint Manufacturing Machines','paint-manufacturing-machines',1),('High Speed Dispersers','high-speed-dispersers',2),('Industrial Mixers','industrial-mixers',3),
('Bead Mills','bead-mills',4),('Sand Mills','sand-mills',5),('Attritor Mills','attritor-mills',6),('Ribbon Blenders','ribbon-blenders',7),
('Storage Tanks','storage-tanks',8),('Mixing Vessels','mixing-vessels',9),('Filling Machines','filling-machines',10),('Grinding Machines','grinding-machines',11),('Customised Machinery','customised-machinery',12);
insert into products(name,slug,category_id,short_description,description,specs,applications,features) values
('High Speed Disperser (sample)','high-speed-disperser-sample',(select id from categories where slug='high-speed-dispersers'),'Sample entry. Replace with your real product.','Demo content. Add real details from the admin panel.','[{"label":"Capacity","value":"To be updated"}]','{"Paints","Coatings"}','{"Replace with real features"}'),
('Bead Mill (sample)','bead-mill-sample',(select id from categories where slug='bead-mills'),'Sample entry. Replace with your real product.','Demo content. Add real details from the admin panel.','[]','{"Paints","Inks"}','{}');
