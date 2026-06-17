import vp1Img from "../../assets/01_veg_plain_cheese_pizza.webp";
import vp2Img from "../../assets/01_veg_classic_pizza.webp";
import vp3Img from "../../assets/01_veg_tandoori_pizza.webp";
import vp4Img from "../../assets/01_veg_angara_pizza.webp";
import vp5Img from "../../assets/01_veg_schezwan_pizza.webp";

import cp1Img from "../../assets/01_chicken_cheese_pizza.webp";
import cp2Img from "../../assets/01_chicken_tandoori_pizza.webp";
import cp3Img from "../../assets/01_chicken_cocktail_pizza.webp";
import cp4Img from "../../assets/01_chicken_schezwan_pizza.webp";
import cp5Img from "../../assets/01_chicken_peri_peri_pizza.webp";
import cp6Img from "../../assets/01_chicken_frankie_pizza.webp";
import cp7Img from "../../assets/01_chicken_makhan_mar_pizza.webp";
import cp8Img from "../../assets/01_chicken_angara_pizza.webp";
import cp9Img from "../../assets/01_chicken_crispy_pizza.webp";

import vs1Img from "../../assets/03_veg_grill_sandwich.webp";

import cs1Img from "../../assets/03_chicken_grill_sandwich.webp";
import cs2Img from "../../assets/03_chicken_tandoori_sandwich.webp";
import cs3Img from "../../assets/03_chicken_arabian_sandwich.webp";

import vb1Img from "../../assets/02_veg_burger.webp";
import vb2Img from "../../assets/02_veg_cheese_burger.webp";
import cb1Img from "../../assets/02_chicken_burger.webp";
import cb2Img from "../../assets/02_chicken_frankie_burger.webp";
import cb3Img from "../../assets/02_chicken_barbeque_burger.webp";
import cb4Img from "../../assets/02_chicken_mexican_burger.webp";
import cb5Img from "../../assets/02_chicken_peri_peri_burger.webp";
import cb6Img from "../../assets/02_chicken_chili_burger.webp";
import cb7Img from "../../assets/02_chicken_schezwan_burger.webp";
import cb8Img from "../../assets/02_chicken_island_burger.webp";
import cb9Img from "../../assets/02_chicken_crispy_burger.webp";
import cb10Img from "../../assets/02_chicken_mega_burger.webp";

import vr1Img from "../../assets/04_veg_roll.webp";
import vr2Img from "../../assets/04_veg_cheese_roll.webp";
import cr1Img from "../../assets/04_chicken_roll.webp";
import cr2Img from "../../assets/04_chicken_cheese_roll.webp";
import cr3Img from "../../assets/04_chicken_frankie_roll.webp";
import cr4Img from "../../assets/04_chicken_arabian_roll.webp";

import sd1Img from "../../assets/06_french_fries.webp";
import sd2Img from "../../assets/06_peri_peri_fries.webp";
import sd3Img from "../../assets/05_chicken_nuggets.webp";

export type MenuItem = {
  id: string;
  name: string;
  category: "Veg" | "Chicken";
  price?: number;
  variants?: Record<string, number>;
  image: string;
};

export type MenuSection = {
  key: string;
  title: string;
  items: MenuItem[];
};

export const MENU: MenuSection[] = [
  {
    key: "pizzas",
    title: "Pizzas 🍕",
    items: [
      // Veg Pizzas
      { id: "vp1", name: "Plain Cheese Pizza", price: 90, category: "Veg", image: vp1Img },
      { id: "vp2", name: "Veg. Pizza", price: 110, category: "Veg", image: vp2Img },
      { id: "vp3", name: "Veg. Tandoori Pizza", price: 110, category: "Veg", image: vp3Img },
      { id: "vp4", name: "Veg. Angara Pizza", price: 110, category: "Veg", image: vp4Img },
      { id: "vp5", name: "Veg. Shezwan Pizza", price: 110, category: "Veg", image: vp5Img },
      // Chicken Pizzas
      { id: "cp1", name: "Chicken Cheese Pizza", price: 130, category: "Chicken", image: cp1Img },
      {
        id: "cp2",
        name: "Chicken Cheese Tandoori Pizza",
        price: 130,
        category: "Chicken",
        image: cp2Img,
      },
      {
        id: "cp3",
        name: "Chicken Cheese Cocktail Pizza",
        price: 130,
        category: "Chicken",
        image: cp3Img,
      },
      {
        id: "cp4",
        name: "Chicken Cheese Shezwan Pizza",
        price: 130,
        category: "Chicken",
        image: cp4Img,
      },
      {
        id: "cp5",
        name: "Chicken Cheese Peri Peri Pizza",
        price: 130,
        category: "Chicken",
        image: cp5Img,
      },
      {
        id: "cp6",
        name: "Chicken Cheese Frenkie Pizza",
        price: 130,
        category: "Chicken",
        image: cp6Img,
      },
      {
        id: "cp7",
        name: "Chicken Makhan Mar Pizza",
        price: 130,
        category: "Chicken",
        image: cp7Img,
      },
      {
        id: "cp8",
        name: "Chicken Angara Cheese Pizza",
        price: 130,
        category: "Chicken",
        image: cp8Img,
      },
      {
        id: "cp9",
        name: "Chicken Crispy Cheese Pizza",
        price: 160,
        category: "Chicken",
        image: cp9Img,
      },
    ],
  },
  {
    key: "burgers",
    title: "Burgers 🍔",
    items: [
      // Veg Burgers
      { id: "vb1", name: "Veg. Burger", price: 70, category: "Veg", image: vb1Img },
      { id: "vb2", name: "Veg. Cheese Burger", price: 70, category: "Veg", image: vb2Img },
      // Chicken Burgers
      { id: "cb1", name: "Chicken Burger", price: 80, category: "Chicken", image: cb1Img },
      {
        id: "cb2",
        name: "Chicken Frenkie Cheese Burger",
        price: 90,
        category: "Chicken",
        image: cb2Img,
      },
      {
        id: "cb3",
        name: "Chicken Barbeque Cheese Burger",
        price: 90,
        category: "Chicken",
        image: cb3Img,
      },
      {
        id: "cb4",
        name: "Chicken Mexican Cheese Burger",
        price: 90,
        category: "Chicken",
        image: cb4Img,
      },
      {
        id: "cb5",
        name: "Chicken Peri Peri Cheese Burger",
        price: 90,
        category: "Chicken",
        image: cb5Img,
      },
      {
        id: "cb6",
        name: "Chicken Cheese Chili Burger",
        price: 90,
        category: "Chicken",
        image: cb6Img,
      },
      {
        id: "cb7",
        name: "Chicken Schezwan Cheese Burger",
        price: 90,
        category: "Chicken",
        image: cb7Img,
      },
      {
        id: "cb8",
        name: "Chicken Island Cheese Burger",
        price: 90,
        category: "Chicken",
        image: cb8Img,
      },
      {
        id: "cb9",
        name: "Chicken Crispy Cheese Burger",
        price: 100,
        category: "Chicken",
        image: cb9Img,
      },
      {
        id: "cb10",
        name: "Chicken Mega Cheese Burger",
        price: 120,
        category: "Chicken",
        image: cb10Img,
      },
    ],
  },
  {
    key: "sandwiches",
    title: "Sandwiches 🥪",
    items: [
      // Veg Sandwiches
      {
        id: "vs1",
        name: "Veg. Grill Sandwich",
        variants: { Mini: 100, Jumbo: 120 },
        category: "Veg",
        image: vs1Img,
      },
      // Chicken Sandwiches
      {
        id: "cs1",
        name: "Chicken Grill Sandwich",
        variants: { Mini: 110, Jumbo: 140 },
        category: "Chicken",
        image: cs1Img,
      },
      {
        id: "cs2",
        name: "Chicken Tandoori Sandwich",
        variants: { Mini: 130, Jumbo: 160 },
        category: "Chicken",
        image: cs2Img,
      },
      {
        id: "cs3",
        name: "Arabian Grill Sandwich",
        variants: { Mini: 120, Jumbo: 150 },
        category: "Chicken",
        image: cs3Img,
      },
    ],
  },
  {
    key: "rolls",
    title: "Rolls 🌭",
    items: [
      // Veg Rolls
      { id: "vr1", name: "Veg. Roll", price: 60, category: "Veg", image: vr1Img },
      { id: "vr2", name: "Veg. Cheese Roll", price: 60, category: "Veg", image: vr2Img },
      // Chicken Rolls
      {
        id: "cr1",
        name: "Chicken Roll",
        variants: { Mini: 30, Jumbo: 70 },
        category: "Chicken",
        image: cr1Img,
      },
      {
        id: "cr2",
        name: "Chicken Cheese Roll",
        variants: { Mini: 40, Jumbo: 70 },
        category: "Chicken",
        image: cr2Img,
      },
      {
        id: "cr3",
        name: "Chicken Frankie Roll",
        variants: { Mini: 40, Jumbo: 70 },
        category: "Chicken",
        image: cr3Img,
      },
      {
        id: "cr4",
        name: "Arabian Roll",
        variants: { Mini: 40, Jumbo: 70 },
        category: "Chicken",
        image: cr4Img,
      },
    ],
  },
  {
    key: "nuggets",
    title: "Nuggets 🍗",
    items: [
      {
        id: "sd3",
        name: "Chicken Nuggets (8 Pcs)",
        price: 130,
        category: "Chicken",
        image: sd3Img,
      },
    ],
  },
  {
    key: "fries",
    title: "Fries 🍟",
    items: [
      { id: "sd1", name: "French Fries", price: 70, category: "Veg", image: sd1Img },
      { id: "sd2", name: "Peri Peri French Fries", price: 90, category: "Veg", image: sd2Img },
    ],
  },
];

export const ALL_ITEMS: MenuItem[] = MENU.flatMap((s) => s.items);

export const PHONE_DISPLAY = "63533 37056";
export const PHONE_WA = "916353337056";
export const PHONE_TEL = "+916353337056";
export const ADDRESS = "Shahpore Char Rasta, Near Sir J.J. English School, Surat";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ADDRESS);

export const MIN_DELIVERY_AMOUNT = 200;
export const DELIVERY_RADIUS_NOTE =
  "Home Delivery is only available within a 3 km radius of Shahpore, Surat.";
