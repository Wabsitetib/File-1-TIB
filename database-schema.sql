create extension IF not exists "uuid-ossp";

-- ======================================
-- TABEL KATEGORI
-- ======================================
create table
    kategori (
        id UUID primary key default uuid_generate_v4 (),
        slug TEXT unique,
        nama TEXT not null,
        gambar TEXT,
        jenis TEXT,
        sektor_id uuid,
        created_at TIMESTAMP default CURRENT_TIMESTAMP
    );
        alter table kategori
        add column sektor_id UUID references kategori_sektor (id) on delete set null;
-- ======================================
-- TABEL PRODUK
-- ======================================
create table
    produk (
        id UUID primary key default uuid_generate_v4 (),
        slug TEXT unique,
        judul TEXT not null,
        deskripsi TEXT,
        harga NUMERIC(12, 2) not null,
        stok INTEGER default 0,
        merek TEXT,
        dikirim_dari TEXT,
        kategori_id UUID references kategori (id) on delete set null,
        created_at TIMESTAMP default CURRENT_TIMESTAMP
    );

-- ======================================
-- TABEL FOTO PRODUK (multi gambar)
-- ======================================
create table
    produk_foto (
        id UUID primary key default uuid_generate_v4 (),
        produk_id UUID references produk (id) on delete CASCADE,
        url TEXT not null,
        urutan INTEGER default 1
    );

-- ======================================
-- TABEL LOKASI (alamat fisik/kota)
-- ======================================
create table
    lokasi (
        id UUID primary key default uuid_generate_v4 (),
        nama TEXT not null,
        jenis TEXT,
        alamat TEXT,
        link_gmaps TEXT
    );

-- ======================================
-- TABEL KONTAK (informasi usaha)
-- ======================================
create table
    kontak (
        id UUID primary key default uuid_generate_v4 (),
        email TEXT,
        nomor_telepon TEXT,
        link_wa TEXT
    );

-- ======================================
-- TABEL CAROUSEL (Gambar slider)
-- ======================================
create table
    carousel (
        id uuid primary key default gen_random_uuid (),
        image_url text not null,
        created_at timestamp
        with
            time zone default timezone ('utc', now ())
    );

-- ======================================
-- TABEL SECTION PRODUK
-- ======================================
create table
    section_produk (
        id UUID primary key default gen_random_uuid (),
        nama TEXT not null,
        judul TEXT,
        deskripsi TEXT,
        background_url TEXT,
        urutan INT default 0,
        is_active BOOLEAN default true
    );

-- ======================================
-- TABEL SECTION PRODUK ITEM (barang untuk tiap section)
-- ======================================
create table
    section_produk_item (
        id UUID primary key default gen_random_uuid (),
        section_id UUID references section_produk (id) on delete CASCADE,
        produk_id UUID references produk (id) on delete CASCADE,
        urutan INT default 0
    );

-- ======================================
-- TABEL KATEGORI SEKTOR (kategori berdasarkan sektor)
-- ======================================
create table
    kategori_sektor (
        id UUID primary key default uuid_generate_v4 (),
        slug TEXT unique not null,
        nama TEXT not null,
        gambar TEXT,
        jenis TEXT,
        created_at TIMESTAMP default CURRENT_TIMESTAMP
    );

-- ======================================
-- TABEL REVIEWS (berisi review yang diambil dari google maps)
-- ======================================
CREATE TABLE
    reviews (
        id SERIAL PRIMARY KEY,
        nama VARCHAR(100),
        rating INT CHECK (rating BETWEEN 1 AND 5),
        komentar TEXT,
        tanggal DATE,
        lokasi_id UUID,
        CONSTRAINT fk_lokasi FOREIGN KEY (lokasi_id) REFERENCES lokasi (id) ON DELETE SET NULL
    );

-- ======================================
-- TABEL PARTNER_BANNER (berisi banner informasi partner)
-- ======================================
CREATE TABLE
    partner_banner (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4 (),
        nama TEXT NOT NULL,
        url TEXT NOT NULL,
        mobile_url text,
        created_at TIMESTAMP DEFAULT NOW ()
    );

-- ======================================
-- TABEL BACKGROUND_KONSULTASI (berisi banner informasi konsultasi)
-- ======================================
CREATE TABLE
    background_konsultasi (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4 (),
        judul TEXT NOT NULL,
        url TEXT NOT NULL,
        mobile_image_url TEXT,
        created_at TIMESTAMP DEFAULT NOW ()
    );


-- Alter kategori table to add sektor_id
alter table kategori
add column sektor_id UUID references kategori_sektor (id) on delete set null;

create unique INDEX kategori_slug_sektor_id_unique on kategori (slug, sektor_id);

-- ============================================================================================================================================================================================================================================================
-- ======================================
-- TABEL VIEW PRODUK BY CATEGORY SLUG
-- ======================================
CREATE
OR REPLACE VIEW view_products_by_category_slug AS
SELECT
    p.id,
    p.judul AS title,
    p.deskripsi AS description,
    p.harga AS price,
    p.slug AS slug,
    p.kategori_id,
    k.nama AS category_name,
    k.slug AS category_slug,
    ks.slug AS sector_slug,
    (
        SELECT
            url
        FROM
            produk_foto
        WHERE
            produk_foto.produk_id = p.id
        ORDER BY
            urutan ASC
        LIMIT
            1
    ) AS primary_image
FROM
    produk p
    JOIN kategori k ON k.id = p.kategori_id
    LEFT JOIN kategori_sektor ks ON k.sektor_id = ks.id;

-- ======================================
-- TABEL VIEW ALL PRODUK
-- ======================================
CREATE
OR REPLACE VIEW view_all_produk AS
SELECT
    p.id,
    p.slug,
    p.judul,
    p.deskripsi,
    p.harga,
    p.stok,
    p.merek,
    p.dikirim_dari,
    p.created_at AS product_created_at,
    k.nama AS category_name,
    k.slug AS category_slug,
    p.kategori_id,
    ks.slug AS sector_slug,
    COALESCE(
        array_agg (
            pf.url
            ORDER BY
                pf.urutan
        ) FILTER (
            WHERE
                pf.url IS NOT NULL
        ),
        '{}'
    ) AS image_urls
FROM
    produk p
    LEFT JOIN kategori k ON p.kategori_id = k.id
    LEFT JOIN kategori_sektor ks ON k.sektor_id = ks.id
    LEFT JOIN produk_foto pf ON p.id = pf.produk_id
GROUP BY
    p.id,
    p.slug,
    p.judul,
    p.deskripsi,
    p.harga,
    p.stok,
    p.merek,
    p.dikirim_dari,
    p.created_at,
    k.nama,
    k.slug,
    p.kategori_id,
    ks.slug;

-- ======================================
-- TABEL VIEW PRODUK DETAIL
-- ======================================
create
or replace view view_produk_detail as
select
    p.judul,
    p.deskripsi,
    p.stok,
    p,
    harga,
    (
        select
            url
        from
            produk_foto
        where
            produk_id = p.id
            and urutan = 1
        limit
            1
    ) as gambar,
    p.slug,
    k.nama as category_name,
    k.slug as category_slug
from
    produk p
    left join kategori k on p.kategori_id = k.id;

-- ======================================
-- TABEL VIEW KATEGORI PRODUK
-- ======================================
create
or replace view view_kategori_produk as
select
    k.id as kategori_id,
    k.nama as kategori_nama,
    k.slug as kategori_slug,
    p.id as produk_id,
    p.judul as produk_judul,
    p.slug as produk_slug
from
    produk p
    join kategori k on p.kategori_id = k.id;

-- ======================================
-- TABEL VIEW PRODUK TERBARU
-- ======================================
create
or replace view view_produk_terbaru as
select
    s.nama as section,
    s.judul,
    s.background_url,
    p.id,
    p.slug,
    p.judul as nama_produk,
    p.harga,
    p.dikirim_dari,
    p.stok,
    k.slug as kategori_slug,
    (
        select
            url
        from
            produk_foto
        where
            produk_id = p.id
        order by
            urutan
        limit
            1
    ) as gambar
from
    section_produk s
    join section_produk_item si on si.section_id = s.id
    join produk p on p.id = si.produk_id
    join kategori k on k.id = p.kategori_id
where
    s.nama = 'produk_terbaru'
    and s.is_active = true
order by
    si.urutan;

-- ======================================
-- TABEL VIEW SECTION PRODUK ITEM
-- ======================================
create
or replace view section_produk_item_view as
select
    spi.id as item_id,
    spi.section_id,
    sp.nama as section_nama,
    sp.judul as section_judul,
    spi.produk_id,
    p.judul as produk_judul,
    spi.urutan,
    sp.is_active
from
    section_produk_item spi
    join section_produk sp on spi.section_id = sp.id
    join produk p on spi.produk_id = p.id
where
    sp.is_active = true
order by
    spi.urutan asc;

-- ======================================
-- TABEL VIEW MOST BUY PRODUCTS
-- ======================================
create
or replace view most_buy_products as
select
    sp.judul as section_judul,
    sp.background_url as section_background_url,
    p.slug as produk_slug,
    p.judul as produk_judul,
    p.deskripsi as produk_deskripsi,
    p.harga as produk_harga,
    k.slug as kategori_slug,
    (
        select
            pf.url
        from
            produk_foto pf
        where
            pf.produk_id = p.id
        order by
            pf.urutan asc
        limit
            1
    ) as foto_url,
    spi.urutan as item_urutan
from
    section_produk sp
    join section_produk_item spi on sp.id = spi.section_id
    join produk p on spi.produk_id = p.id
    left join kategori k on p.kategori_id = k.id
where
    sp.nama = 'produk_terlaris'
    and sp.is_active = true
order by
    spi.urutan asc;

-- ======================================
-- TABEL VIEW SEARCH PRODUCTS
-- ======================================
create
or replace view search_products as
select
    k.slug as kategori_slug,
    p.slug as produk_slug,
    p.judul as produk_judul,
    (
        select
            pf.url
        from
            produk_foto pf
        where
            pf.produk_id = p.id
        order by
            pf.urutan asc
        limit
            1
    ) as foto_url
from
    produk p
    left join kategori k on p.kategori_id = k.id;

-- ======================================
-- TABEL VIEW FEATURED PRODUCTS
-- ======================================
CREATE
OR REPLACE VIEW featured_products AS
SELECT
    sp.judul AS section_judul,
    sp.background_url AS section_background_url,
    p.slug AS produk_slug,
    p.judul AS produk_judul,
    p.deskripsi AS produk_deskripsi,
    k.slug AS kategori_slug,
    ks.slug AS sektor_slug,
    (
        SELECT
            pf.url
        FROM
            produk_foto pf
        WHERE
            pf.produk_id = p.id
        ORDER BY
            pf.urutan ASC
        LIMIT
            1
    ) AS foto_url,
    spi.urutan AS item_urutan
FROM
    section_produk sp
    JOIN section_produk_item spi ON sp.id = spi.section_id
    JOIN produk p ON spi.produk_id = p.id
    LEFT JOIN kategori k ON p.kategori_id = k.id
    LEFT JOIN kategori_sektor ks ON k.sektor_id = ks.id
WHERE
    sp.nama = 'produk_unggulan'
    AND sp.is_active = TRUE
ORDER BY
    spi.urutan ASC;

-- ======================================
-- TABEL VIEW KATEGORI LIST
-- ======================================
create
or replace view kategori_list as
select
    id,
    slug,
    nama
from
    kategori
order by
    nama asc;

-- ======================================
-- TABEL VIEW KATEGORI SEKTOR LIST
-- ======================================
CREATE
OR REPLACE VIEW kategori_sektor_list AS
SELECT
    id,
    slug,
    nama,
    gambar
FROM
    kategori_sektor
ORDER BY
    nama ASC;

-- ======================================
-- TABEL VIEW KATEGORI LIST WITH SEKTOR
-- ======================================
CREATE VIEW
    v_kategori_with_sektor AS
SELECT
    k.id,
    k.slug,
    k.nama,
    k.gambar,
    k.sektor_id,
    ks.slug AS sektor_slug,
    ks.nama AS sektor_nama
FROM
    kategori k
    LEFT JOIN kategori_sektor ks ON k.sektor_id = ks.id;

-- ======================================
-- TABEL VIEW REVIEWS WITH LOKASI
-- ======================================
CREATE
OR REPLACE VIEW view_reviews_dengan_lokasi AS
SELECT
    r.id AS review_id,
    r.nama AS reviewer,
    r.rating,
    r.komentar,
    r.tanggal,
    l.id AS lokasi_id,
    l.nama AS nama_lokasi,
    l.jenis AS jenis_lokasi,
    l.alamat,
    l.link_gmaps
FROM
    reviews r
    LEFT JOIN lokasi l ON r.lokasi_id = l.id;

-- ============================================================================================================================================================================================================================================================
-- ======================================
-- UPDATE POLICY UNTUK BUCKET PRODUK
-- ======================================
create policy "Allow authenticated uploads to produk" on storage.objects for INSERT to authenticated
with
    check (bucket_id = 'produk');

-- ======================================
-- UPDATE POLICY UNTUK BUCKET KATEGORI-ICON
-- ======================================
create policy "Allow authenticated upload to kategori-icon" on storage.objects for INSERT to authenticated
with
    check (bucket_id = 'kategori-icon');

-- ======================================
-- UPDATE POLICY UNTUK BUCKET SECTION-BACKGROUND
-- ======================================
create policy "Allow authenticated upload to section-background" on storage.objects for INSERT to authenticated
with
    check (bucket_id = 'section-background');

create policy "Allow public read to section-background" on storage.objects for
select
    to public using (bucket_id = 'section-background');

-- ======================================
-- UPDATE POLICY UNTUK BUCKET CAROUSEL-IMAGES
-- ======================================
create policy "Allow authenticated upload to carousel-images" on storage.objects for INSERT to authenticated
with
    check (bucket_id = 'carousel-images');

create policy "Allow public read to carousel-images" on storage.objects for
select
    to public using (bucket_id = 'carousel-images');

-- ======================================
-- UPDATE POLICY UNTUK BUCKET KATEGORI-SEKTOR
-- ======================================
CREATE POLICY "Allow authenticated insert to kategori-sector" ON storage.objects FOR INSERT TO authenticated
WITH
    CHECK (bucket_id = 'kategori-sektor');

CREATE POLICY "Allow authenticated update to kategori-sector" ON storage.objects FOR
UPDATE TO authenticated
WITH
    CHECK (bucket_id = 'kategori-sektor');

-- ======================================
-- UPDATE POLICY UNTUK BUCKET PARTNER
-- ======================================
CREATE POLICY "Allow public upload to partner bucket" ON storage.objects FOR INSERT TO public
WITH
    CHECK (bucket_id = 'partner');

-- ======================================
-- UPDATE POLICY UNTUK BUCKET KONSULTASI
-- ======================================
create policy "Allow authenticated upload to konsultasi" on storage.objects for INSERT to authenticated
with
    check (bucket_id = 'konsultasi');

create policy "Allow public read to konsultasi" on storage.objects for
select
    to public using (bucket_id = 'konsultasi');

CREATE POLICY "Allow public select" ON background_konsultasi FOR
SELECT
    USING (true);

CREATE POLICY "Allow public insert" ON background_konsultasi FOR INSERT
WITH
    CHECK (true);