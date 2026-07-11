--
-- PostgreSQL database dump
--

\restrict oVJRHCZMO1YTO5wPuRyv1uKOsysDb6G132XqHcHqcyU6oWIhqEkqdqvZQOWXddG

-- Dumped from database version 18.3
-- Dumped by pg_dump version 18.3

-- Started on 2026-07-12 01:49:01

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 220 (class 1259 OID 16489)
-- Name: categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.categories (
    id integer NOT NULL,
    nama_kategori character varying(100) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.categories OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 16488)
-- Name: categories_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.categories_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.categories_id_seq OWNER TO postgres;

--
-- TOC entry 4959 (class 0 OID 0)
-- Dependencies: 219
-- Name: categories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.categories_id_seq OWNED BY public.categories.id;


--
-- TOC entry 222 (class 1259 OID 16501)
-- Name: menus; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.menus (
    id integer NOT NULL,
    category_id integer NOT NULL,
    nama_menu character varying(150) NOT NULL,
    harga numeric(12,2) NOT NULL,
    stok integer DEFAULT 0 NOT NULL,
    gambar character varying(255),
    deskripsi text,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT menus_harga_check CHECK ((harga >= (0)::numeric)),
    CONSTRAINT menus_stok_check CHECK ((stok >= 0))
);


ALTER TABLE public.menus OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 16500)
-- Name: menus_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.menus_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.menus_id_seq OWNER TO postgres;

--
-- TOC entry 4960 (class 0 OID 0)
-- Dependencies: 221
-- Name: menus_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.menus_id_seq OWNED BY public.menus.id;


--
-- TOC entry 226 (class 1259 OID 16539)
-- Name: transaction_details; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.transaction_details (
    id integer NOT NULL,
    transaction_id integer NOT NULL,
    menu_id integer NOT NULL,
    qty integer NOT NULL,
    harga numeric(12,2) NOT NULL,
    subtotal numeric(12,2) NOT NULL,
    CONSTRAINT transaction_details_harga_check CHECK ((harga >= (0)::numeric)),
    CONSTRAINT transaction_details_qty_check CHECK ((qty > 0)),
    CONSTRAINT transaction_details_subtotal_check CHECK ((subtotal >= (0)::numeric))
);


ALTER TABLE public.transaction_details OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 16538)
-- Name: transaction_details_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.transaction_details_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.transaction_details_id_seq OWNER TO postgres;

--
-- TOC entry 4961 (class 0 OID 0)
-- Dependencies: 225
-- Name: transaction_details_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.transaction_details_id_seq OWNED BY public.transaction_details.id;


--
-- TOC entry 224 (class 1259 OID 16524)
-- Name: transactions; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.transactions (
    id integer NOT NULL,
    tanggal timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    total numeric(12,2) NOT NULL,
    bayar numeric(12,2) NOT NULL,
    kembalian numeric(12,2) NOT NULL,
    CONSTRAINT transactions_bayar_check CHECK ((bayar >= (0)::numeric)),
    CONSTRAINT transactions_kembalian_check CHECK ((kembalian >= (0)::numeric)),
    CONSTRAINT transactions_total_check CHECK ((total >= (0)::numeric))
);


ALTER TABLE public.transactions OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 16523)
-- Name: transactions_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.transactions_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.transactions_id_seq OWNER TO postgres;

--
-- TOC entry 4962 (class 0 OID 0)
-- Dependencies: 223
-- Name: transactions_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.transactions_id_seq OWNED BY public.transactions.id;


--
-- TOC entry 4770 (class 2604 OID 16492)
-- Name: categories id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories ALTER COLUMN id SET DEFAULT nextval('public.categories_id_seq'::regclass);


--
-- TOC entry 4772 (class 2604 OID 16504)
-- Name: menus id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.menus ALTER COLUMN id SET DEFAULT nextval('public.menus_id_seq'::regclass);


--
-- TOC entry 4777 (class 2604 OID 16542)
-- Name: transaction_details id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.transaction_details ALTER COLUMN id SET DEFAULT nextval('public.transaction_details_id_seq'::regclass);


--
-- TOC entry 4775 (class 2604 OID 16527)
-- Name: transactions id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.transactions ALTER COLUMN id SET DEFAULT nextval('public.transactions_id_seq'::regclass);


--
-- TOC entry 4947 (class 0 OID 16489)
-- Dependencies: 220
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.categories (id, nama_kategori, created_at) FROM stdin;
2	Minuman	2026-07-11 15:02:31.889384
3	Dessert	2026-07-11 15:02:31.889384
4	Snack	2026-07-11 15:02:31.889384
1	Makanan	2026-07-11 15:02:31.889384
\.


--
-- TOC entry 4949 (class 0 OID 16501)
-- Dependencies: 222
-- Data for Name: menus; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.menus (id, category_id, nama_menu, harga, stok, gambar, deskripsi, created_at) FROM stdin;
3	2	Es Teh	8000.00	100	https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxIAQEUBcEv1dKZWNgECVr_wpq6EvotLDlh3lol9BBfGugAdkiDdoSnbY&s=10	Es teh manis	2026-07-11 15:02:45.615033
4	2	Jus Alpukat	18000.00	30	https://rricoid-assets.obs.ap-southeast-4.myhuaweicloud.com/berita/Sintang/o/1748540345251-t/epflbie5452jx8u.jpeg	Jus alpukat segar	2026-07-11 15:02:45.615033
9	1	Nasi Bakar	20000.00	3	https://i0.wp.com/resepkoki.id/wp-content/uploads/2018/09/Resep-Nasi-Bakar-Ayam-Kemangi.jpg?fit=600%2C600&ssl=1	Pedas, Sedang, Ori	2026-07-11 22:27:31.544154
6	4	Kentang Goreng	18000.00	5	https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe2jMTNpe0CIxDwoF6RlCRLqXRlgEgvqcwdbQMLiu0grk-OmKRU4QA6F_V&s=10	French fries	2026-07-11 15:02:45.615033
5	3	Ice Cream	15000.00	5	https://cdn.loveandlemons.com/wp-content/uploads/2025/06/banana-ice-cream.jpg	Ice cream vanilla	2026-07-11 15:02:45.615033
1	1	Nasi Goreng	25000.00	99	https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480_1_5x/img/recipe/ras/Assets/ae6d7be8ee924ba32b6175d12b7cfdac/Derivates/0f2747c199915780ff5efcc9fc98ffbc129d8ca4.jpg	Nasi goreng spesial	2026-07-11 15:02:45.615033
2	1	Mie Goreng	23000.00	38	https://allofresh.id/blog/wp-content/uploads/2023/09/cara-membuat-mie-goreng-4-1-scaled.jpg	Mie goreng spesial	2026-07-11 15:02:45.615033
\.


--
-- TOC entry 4953 (class 0 OID 16539)
-- Dependencies: 226
-- Data for Name: transaction_details; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.transaction_details (id, transaction_id, menu_id, qty, harga, subtotal) FROM stdin;
1	1	1	1	25000.00	25000.00
2	2	2	2	23000.00	46000.00
\.


--
-- TOC entry 4951 (class 0 OID 16524)
-- Dependencies: 224
-- Data for Name: transactions; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.transactions (id, tanggal, total, bayar, kembalian) FROM stdin;
1	2026-07-12 00:01:07.204052	25000.00	1000000.00	975000.00
2	2026-07-12 01:02:28.43339	46000.00	100000.00	54000.00
\.


--
-- TOC entry 4963 (class 0 OID 0)
-- Dependencies: 219
-- Name: categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.categories_id_seq', 5, true);


--
-- TOC entry 4964 (class 0 OID 0)
-- Dependencies: 221
-- Name: menus_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.menus_id_seq', 9, true);


--
-- TOC entry 4965 (class 0 OID 0)
-- Dependencies: 225
-- Name: transaction_details_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.transaction_details_id_seq', 2, true);


--
-- TOC entry 4966 (class 0 OID 0)
-- Dependencies: 223
-- Name: transactions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.transactions_id_seq', 2, true);


--
-- TOC entry 4787 (class 2606 OID 16499)
-- Name: categories categories_nama_kategori_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_nama_kategori_key UNIQUE (nama_kategori);


--
-- TOC entry 4789 (class 2606 OID 16497)
-- Name: categories categories_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_pkey PRIMARY KEY (id);


--
-- TOC entry 4791 (class 2606 OID 16517)
-- Name: menus menus_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.menus
    ADD CONSTRAINT menus_pkey PRIMARY KEY (id);


--
-- TOC entry 4795 (class 2606 OID 16553)
-- Name: transaction_details transaction_details_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.transaction_details
    ADD CONSTRAINT transaction_details_pkey PRIMARY KEY (id);


--
-- TOC entry 4793 (class 2606 OID 16537)
-- Name: transactions transactions_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.transactions
    ADD CONSTRAINT transactions_pkey PRIMARY KEY (id);


--
-- TOC entry 4797 (class 2606 OID 16559)
-- Name: transaction_details fk_menu; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.transaction_details
    ADD CONSTRAINT fk_menu FOREIGN KEY (menu_id) REFERENCES public.menus(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- TOC entry 4796 (class 2606 OID 16518)
-- Name: menus fk_menu_category; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.menus
    ADD CONSTRAINT fk_menu_category FOREIGN KEY (category_id) REFERENCES public.categories(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- TOC entry 4798 (class 2606 OID 16554)
-- Name: transaction_details fk_transaction; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.transaction_details
    ADD CONSTRAINT fk_transaction FOREIGN KEY (transaction_id) REFERENCES public.transactions(id) ON UPDATE CASCADE ON DELETE CASCADE;


-- Completed on 2026-07-12 01:49:02

--
-- PostgreSQL database dump complete
--

\unrestrict oVJRHCZMO1YTO5wPuRyv1uKOsysDb6G132XqHcHqcyU6oWIhqEkqdqvZQOWXddG

