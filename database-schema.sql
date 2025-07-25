-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.carousel (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  mobile_image_url text,
  CONSTRAINT carousel_pkey PRIMARY KEY (id)
);
CREATE TABLE public.kategori (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  slug text UNIQUE,
  nama text NOT NULL,
  gambar text,
  jenis text,
  created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
  sektor_id uuid,
  CONSTRAINT kategori_pkey PRIMARY KEY (id),
  CONSTRAINT kategori_sektor_id_fkey FOREIGN KEY (sektor_id) REFERENCES public.kategori_sektor(id)
);
CREATE TABLE public.kategori_sektor (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  slug text NOT NULL UNIQUE,
  nama text NOT NULL,
  gambar text,
  created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
  jenis text,
  CONSTRAINT kategori_sektor_pkey PRIMARY KEY (id)
);
CREATE TABLE public.kontak (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  email text,
  nomor_telepon text,
  link_wa text,
  CONSTRAINT kontak_pkey PRIMARY KEY (id)
);
CREATE TABLE public.lokasi (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  nama text NOT NULL,
  jenis text,
  alamat text,
  link_gmaps text,
  CONSTRAINT lokasi_pkey PRIMARY KEY (id)
);
CREATE TABLE public.produk (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  slug text UNIQUE,
  judul text NOT NULL,
  deskripsi text,
  harga numeric NOT NULL,
  stok integer DEFAULT 0,
  merek text,
  dikirim_dari text,
  kategori_id uuid,
  created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT produk_pkey PRIMARY KEY (id),
  CONSTRAINT produk_kategori_id_fkey FOREIGN KEY (kategori_id) REFERENCES public.kategori(id)
);
CREATE TABLE public.produk_foto (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  produk_id uuid,
  url text NOT NULL,
  urutan integer DEFAULT 1,
  CONSTRAINT produk_foto_pkey PRIMARY KEY (id),
  CONSTRAINT produk_foto_produk_id_fkey FOREIGN KEY (produk_id) REFERENCES public.produk(id)
);
CREATE TABLE public.reviews (
  id integer NOT NULL DEFAULT nextval('reviews_id_seq'::regclass),
  nama character varying,
  rating integer CHECK (rating >= 1 AND rating <= 5),
  komentar text,
  tanggal date,
  lokasi_id uuid,
  CONSTRAINT reviews_pkey PRIMARY KEY (id),
  CONSTRAINT fk_lokasi FOREIGN KEY (lokasi_id) REFERENCES public.lokasi(id)
);
CREATE TABLE public.section_produk (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  nama text NOT NULL,
  judul text,
  deskripsi text,
  background_url text,
  urutan integer DEFAULT 0,
  is_active boolean DEFAULT true,
  CONSTRAINT section_produk_pkey PRIMARY KEY (id)
);
CREATE TABLE public.section_produk_item (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  section_id uuid,
  produk_id uuid,
  urutan integer DEFAULT 0,
  CONSTRAINT section_produk_item_pkey PRIMARY KEY (id),
  CONSTRAINT section_produk_item_section_id_fkey FOREIGN KEY (section_id) REFERENCES public.section_produk(id),
  CONSTRAINT section_produk_item_produk_id_fkey FOREIGN KEY (produk_id) REFERENCES public.produk(id)
);