/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Property } from "../types";

export const PROPERTIES: Property[] = [
  {
    id: "prop-obsidian",
    title: "The Obsidian Villa",
    price: 4250000,
    neighborhood: "Beverly Hills",
    location: "Beverly Hills, CA",
    beds: 5,
    baths: 6,
    sqft: 6400,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBspUVJJeAkJtu4rqPLWlwEvy1r4teg9pbTbUA_8roFVT7hy-tfEEwf9DFJwygTzHqi4Guw73ibK5lCaQ6-2cWfH5omfSHP1w6NDPOFiyZFSX5P8WGqjkJa4iQtOoy3mY-EcKkFUqOgzJlXBo29tgBIxpkp7o3hXI2hA-DmtzWiure4Gk93AusklygfXGZVtsElFzSq71hMnA3dMyOjPs9j0KBvn6ftB58gU48YUI-McTKgu5HJnp43",
    type: "Modern Villa",
    badge: "NEW LISTING",
    isFeatured: true
  },
  {
    id: "prop-skyline",
    title: "Skyline Penthouse",
    price: 1890000,
    neighborhood: "Downtown Core",
    location: "Chicago, IL",
    beds: 3,
    baths: 3,
    sqft: 2800,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVYzNUPu4gEGveCUGfTZg5D1CGTP3frgdjbiOIHj4PA9D_fYetnx5PJMeeNR_MOY3lk-BccuYvPYD_gb_L22PPFoD6YCYRJwFIdjruXOyctHsSduzfV_PG3m8hOt5IoCfwH5mZohS4zKdyFLygUv02JCFyTdxoJkWiLRfe-w-3uLM0kISM4mJmyDdqJHVSFGP0F72Bep262mtvaSgIr_2zh9eD7wAucWScwRhFf9ozVWajTdtolruO",
    type: "Luxury Apartment",
    badge: "FEATURED",
    isFeatured: true
  },
  {
    id: "prop-pinecrest",
    title: "Pinecrest Retreat",
    price: 2100000,
    neighborhood: "Oakwood Park",
    location: "Aspen, CO",
    beds: 4,
    baths: 4.5,
    sqft: 3800,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_yGvSJnU1iyuRJLh9UzaOl2HI6_BOGyJM0h724-uqK9woA_dWJjh06vKaG4Zn8Haf4N95zclWds8JnUBQIDZBfsQsJH85lH6W6BJEGHtHC6XDqL15AFSb-sgoGNb5E7gVsilwzlKrhVPhret-mEDOQzkdsabRoaj4xl7HUzAVJirNFaWotYhq6Ku40DdL1zBHns5St0xLzPOFTXb6BhDgpFm1urOapIAfCT2HBcf2pojBOOVjfrJz",
    type: "Estate Home",
    badge: "MOUNTAIN LUXE",
    isFeatured: true
  },
  {
    id: "prop-pacific",
    title: "Pacific Vista",
    price: 5750000,
    neighborhood: "Bayside Harbor",
    location: "Malibu, CA",
    beds: 6,
    baths: 7,
    sqft: 8100,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBR5fVGkYFIMxAW_k_P2JyvJkd3eFYESB-NRIGkAXXwuUeahLtMT9Lh_K4npzZznf9eRlxbzmnddgckt42ckQthMW7dI0RIFF5a7RxHGGGjpwGNVNXNaXM9ywHTrza05lIOjKcIEs841hdCq-2afNwY9ctVe3mwyLiStGrpL6mTapQsslZYgyGd0cY8ZxsbKB67LF8zAlTzUsJmq-vxk-g-HclpsLWdR9FY6KL6wrCAmwlV8y1cGJ90",
    type: "Beachfront Property",
    badge: "COASTAL GEM",
    isFeatured: true
  },
  // Listings Page cards specifically:
  {
    id: "prop-skyview",
    title: "442 Skyview Terrace",
    price: 2450000,
    neighborhood: "Westwood Heights",
    location: "Westwood Heights",
    beds: 4,
    baths: 3.5,
    sqft: 3200,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhc24he7V9Ih9QA_6PJI-xJuGRRfaLwmTtKYu-ppQD-CUWumhzJtXSkxuNriIHXhitbTW1ytO4q3z35OhHgM4Wv3ijFJM0G2njTV-3zd1XRe1VMc-HxMyxzvaMnR-Bfu3FUaHCwBLz3MIt6qfo0lZTgrH4LTyn5vC2AZNGSuVbv0R0RC2f7lqF6JX5PXTO1aYD98Gru45ywJ5y3xdR8RYUb6OF1uRDMZ1Q5D8S1yoNZpkHFdKorYih",
    type: "Modern Villa",
    badge: "New"
  },
  {
    id: "prop-willow",
    title: "1208 Willow Creek Lane",
    price: 1180000,
    neighborhood: "Oakwood Park",
    location: "Oakwood Park",
    beds: 3,
    baths: 2,
    sqft: 2150,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmIcbsw_0q6iYb4mGw2M2-vDM9Er9yk3zK3CUgk2jrfPWBv8BV5ZNKsbyuxoq7Ms0GFdzo6fTMUCE1e-WUI9Rp2pBHy-8fPpbRWqzAarT7fCW3vk0HbNV8y-Err5wp1IGZ1fDbNo-J7fx_OYfK2rRQ6Bp8DCIM60gc0JKwnTtTPwpQOrGLKotNxtyylrnkY8uThavCCyKXHDw0L5dyvewNZ7STjQs12V8v1_5M31Z_mdnt1qg04u9u",
    type: "Single Family"
  },
  {
    id: "prop-ocean",
    title: "88 Ocean Breeze Way",
    price: 4900000,
    neighborhood: "Bayside Harbor",
    location: "Bayside Harbor",
    beds: 5,
    baths: 5,
    sqft: 5800,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2ph72hMyUEPH0XB1c0KwDYnW4een2W3VmtGPgXGFqOTcqi5wXozjbvEesAGn5Jp4IQ1WGuvldhRSF7QrCiXXvxibc_9b_xiu8n_-r0KRlTOIwCUmmAjN2SYbODbdczaDeWoMm31ytJVYrdwIas-sqPKzJLg4Y5XfnMrQJuHdXk6HJ65JKkI811jwBwt25CXnhqZKo1SCAwDfSG8vM0CuvTll0heWp2ISO9kgjB1CouR8It66EW0Nz",
    type: "Luxury Estate",
    badge: "Featured"
  },
  {
    id: "prop-metropolis",
    title: "210 Metropolis Ave #402",
    price: 8750000 / 10, // Wait, the card said $875,000
    neighborhood: "Downtown Core",
    location: "Downtown Core",
    beds: 2,
    baths: 2,
    sqft: 1450,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmgPd8PLeXnLqrBy1iS0uCU56yHGFszbeNZQRBl3y3yLvdVOk-6PvQ83UWWdFQnlFi7ZvSC_HWOfDHioTncqwGJlKkZsVfswi1CPRj6CmvzgPbvqfdUCkt8k8KOidYOSGgx90AzBkQDsUHLjIKy7GNqShv64E8zsiMCK14_oL8raZtxsIg4s21DDurNBwkg5mcpfHgUZ6LE7KrsrZ9U3vhFIbM_DfANyDzcOp3v0wYiiQyAFZeKYv5",
    type: "Condominium"
  },
  {
    id: "prop-heritage",
    title: "505 Heritage Circle",
    price: 1890000,
    neighborhood: "Oakwood Park",
    location: "Oakwood Park",
    beds: 4,
    baths: 4,
    sqft: 4100,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRUw9iJ9z7WzpQGoT1rt0D_kQh0F48gB2_OBQqesuISnGSeznZFttldYr57MnSdwtG1ZOBIg_kQPZZQl0t3gqbsOoWqg5FxSfLeoXpkehtJQRuPdoGICjzD4AGf9_QvYOMduwudcWPmBRZkfZsYL7Dvbm7MKjG9YXCq8HCDmL0LL_m40brvdg4G_DnfO8o-q1lPWnt6uKnJxnKMD6ueKlQ5FBChAM6pHZfM_hp3wzBMLI0HX4JG1et",
    type: "Single Family",
    badge: "Reduced"
  },
  {
    id: "prop-peak",
    title: "909 Obsidian Peak",
    price: 3700000,
    neighborhood: "Westwood Heights", // Let's give it Highland Crest or Westwood Heights
    location: "Highland Crest",
    beds: 3,
    baths: 3,
    sqft: 3400,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwaB9P04e-RSFUpPLuQAeoruZhojp8SJ4tVAoXE4p6n2YzkmjhWZNTSyxj_9ZMpeeVi7wq0y8q8eC8oJP33AImOTLK9z3FbIdPuGKn8OQIwCTDNGI7BQcqXVGb5M17X1D-4U1OUY00geDs9QLpO8maKAyJdlIljggtYn8NmZynTiP5ptQvgAnnQ5l6oKxP2Z1gp1hcqnOmGCGE10z0oJMlA5WTghtvG3oH0xlqzcjakOoMtZbif-qE",
    type: "Modern Villa"
  }
];

export const NEIGHBORHOODS = [
  "All Neighborhoods",
  "Downtown Core",
  "Westwood Heights",
  "Oakwood Park",
  "Bayside Harbor"
];

export const PROPERTY_TYPES = [
  "All Types",
  "Modern Villa",
  "Luxury Apartment",
  "Estate Home",
  "Beachfront Property",
  "Single Family",
  "Condominium",
  "Luxury Estate"
];

export const PRICE_RANGES = [
  { label: "Any Price", min: 0, max: Infinity },
  { label: "$500k - $1M", min: 500000, max: 1000000 },
  { label: "$1M - $2M", min: 1000000, max: 2000000 },
  { label: "$2M - $5M", min: 2000000, max: 5000000 },
  { label: "$5M+", min: 5000000, max: Infinity }
];
