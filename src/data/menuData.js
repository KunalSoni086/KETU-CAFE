// Source: uploaded menus (Bowls.pdf, Beverages.pdf, Foods.pdf). Prices in ₹. "—" = not listed on the menu.

import eggRice from '../assets/menu/egg-bowl.jpg'
import chickenRice from '../assets/menu/featured-chicken-fried-rice-recipe.jpg'
import paneelbowl from '../assets/menu/paneer-fried-rice-kadai.jpg'
import eggscramble from '../assets/menu/img464l.jpg'
import mushroomrice from '../assets/menu/Vegan-Mushroom-Rice.jpg'
import eggspinach from '../assets/menu/Spinach-Mushroom.jpg'
import eggtomato from '../assets/menu/Scrambled-Eggs-with-Tomatoes-2.jpg'

import a1 from '../assets/menu/a1.jpg'
import a2 from '../assets/menu/a2.jpg'
import a3 from '../assets/menu/a3.jpg'
import a4 from '../assets/menu/a4.webp'
import a5 from '../assets/menu/a5.png'
import a6 from '../assets/menu/a6.webp'
import a7 from '../assets/menu/a7.jpg'
import a8 from '../assets/menu/a8.jpg'

import a9 from '../assets/menu/m1.jpg'
import a10 from '../assets/menu/m2.jpg'
import a11 from '../assets/menu/m3.jpg'
import a12 from '../assets/menu/m4.webp'

import a13 from '../assets/menu/m5.webp'
import a14 from '../assets/menu/m6.jpg'
import a15 from '../assets/menu/m7.webp'
import a16 from '../assets/menu/m8.webp'



import a17 from '../assets/menu/m9.png'
import a18 from '../assets/menu/m10.webp'
import a19 from '../assets/menu/m11.png'
import a20 from '../assets/menu/m12.jpg'
import a21 from '../assets/menu/m13.jpg'
import a22 from '../assets/menu/m14.webp'
import a23 from '../assets/menu/m15.webp'
import a24 from '../assets/menu/m16.webp'
import a25 from '../assets/menu/m17.jpg'

export const CATEGORIES = ['All', 'Rice Bowls', 'Sandwiches', 'Wraps & Rolls', 'Healthy Eating', 'Tea & Coffee', 'Espresso Based', 'Protein Shakes', 'Matcha']
export const NOTES = {
  'Espresso Based': 'Flavoured cappuccino & latte (Irish, Tiramisu, Hazelnut, Caramel): +₹20 add-on.',
  'Tea & Coffee': 'Serving size: hot beverages 200 ml · cold beverages 350 ml.',
  'Protein Shakes': 'Serving size: 350 ml. Whey protein: 1 scoop available as a ₹120 add-on.', Matcha: 'Serving size: cold beverages 350 ml.'
}
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')
const m = (cat, name, price, desc, o = {}) => ({
  id: slug(name),
  cat,
  name,
  price,
  desc,
  img: null,
  ...o
})
export const MENU = [
  m('Rice Bowls', 'Egg Rice Bowl', 89, 'Soft-boiled eggs over seasoned rice, finished with spring onion.', {img: eggRice, kcal: '~384', protein: '~17.9 g', badge: 'Bestseller' }),
  m('Rice Bowls', 'Chicken Egg Rice Bowl', 129, 'Glazed chicken and soft-boiled egg on a bed of rice.', {img: chickenRice, kcal: '~549', protein: '~48.9 g', badge: "Chef's Special" }),
  m('Rice Bowls', 'Paneer Rice Bowl', 99, 'Seared paneer cubes and red pepper over rice.', { img: paneelbowl,kcal: '~398–425', protein: '~16.1–17.9 g', veg: true, badge: 'Bestseller' }),
  m('Rice Bowls', 'Mushroom Rice Bowl', 109, 'Sautéed mushrooms, sesame and spring onion over rice.', { img: mushroomrice,kcal: '~249', protein: '~6.6 g', veg: true }),
  m('Sandwiches', 'Egg & Spinach Scramble', 169, 'Hearty, protein-rich egg scramble with spinach.', { img: eggscramble,kcal: '~310', protein: '~21–28 g' }),
  m('Sandwiches', 'Egg, Spinach & Mushroom Scramble', 179, 'Egg scramble with spinach and mushroom.', {img: eggspinach, kcal: '~348', protein: '~23 g' }),
  m('Sandwiches', 'Egg & Tomato Scramble', 129, 'Egg scramble folded with ripe tomato.', {img: eggtomato, kcal: '~348', protein: '~21–28 g' }),
  m('Sandwiches', 'Egg & Avocado Scramble', 169, 'Egg scramble with creamy avocado.', { img: a1, kcal: '~410' }),
  m('Sandwiches', 'Chicken & Egg Scramble', 169, 'Chicken and egg scramble, built for protein.', { img: a2, kcal: '~415', protein: '~15–16 g' }),
  m('Sandwiches', 'Paneer & Spinach Scramble', 169, 'Paneer and spinach scramble.', { img: a3,kcal: '~460', protein: '~28 g', veg: true, badge: 'Bestseller' }),
  m('Sandwiches', 'Mushroom & Spinach Scramble', 159, 'Light mushroom and spinach scramble.', { img: a4,kcal: '~208', protein: '~10–14 g', veg: true }),
  m('Wraps & Rolls', 'Egg Wrap', 119, 'Light, filling egg wrap.', { img: a5,kcal: '~205', protein: '~16 g' }),
  m('Wraps & Rolls', 'Chicken Wrap', 129, 'Lean chicken wrap with the highest protein in its range.', { img: a6,kcal: '~295', protein: '~36.5 g', badge: 'Bestseller' }),
  m('Wraps & Rolls', 'Paneer Wrap', 129, 'Paneer wrap, filling and flavourful.', { img: a7,kcal: '~380–385', protein: '~18–21.5 g', veg: true }),
  m('Wraps & Rolls', 'Veggie Wrap', 89, 'Fresh vegetable wrap.', {img: a8,kcal: '~160–165', protein: '~5–5.5 g', veg: true }),
  m('Wraps & Rolls', 'Mushroom & Corn Wrap', 89, 'Mushroom and sweet corn wrap.', {img: a9, kcal: '~170–175', protein: '~6–6.5 g', veg: true }),
  m('Healthy Eating', 'Fruit Salad', 89, 'Fresh seasonal fruit.', {img: a10, kcal: '95–125', protein: '1.5 g', veg: true }),
  m('Healthy Eating', 'Peanut & Sprouts Salad', 79, 'Peanuts and sprouts, high in plant protein.', {img: a11, kcal: '220–260', protein: '11–14 g', veg: true }),
  m('Healthy Eating', 'Exotic Veggie & Sprouts', 89, 'Exotic vegetables tossed with sprouts.', {img: a12, kcal: '170–210', protein: '8–11 g', veg: true }),
  m('Tea & Coffee', 'Green Tea', 39, 'A refreshing, classic cup.', { img: a13, veg: true }),
  m('Tea & Coffee', 'Lemon Tea', 29, 'Light and bright.', { img: a14, veg: true }),
  m('Tea & Coffee', 'Black Coffee - Instant', 19, 'Simple black coffee.', { img: a15, veg: true }),
  m('Espresso Based', 'Espresso', 59, 'Rich, bold and perfectly brewed.', { img: a16, veg: true }),
  m('Espresso Based', 'Americano (hot / ice)', 99, 'Espresso with water, served hot or iced.', {img: a17,  veg: true }),
  m('Espresso Based', 'Cappuccino', 99, 'Espresso with steamed milk and foam.', {img: a18,  veg: true, badge: 'Bestseller' }),
  m('Espresso Based', 'Cafe Latte', 109, 'Smooth espresso with steamed milk.', {img: a19,  veg: true }),
  m('Protein Shakes', 'Banana Protein Shake', 69, 'Fuel your body with goodness.', { img: a20, veg: true }),
  m('Protein Shakes', 'Strawberry Protein Shake', 89, 'Strawberry protein shake.', { img: a21, veg: true }),
  // m('Protein Shakes', 'Whey Protein (1 Scoop)', 169, 'One scoop of whey protein.', { veg: true }),
  m('Protein Shakes', 'Peanut Protein Shake', 79, 'Peanut protein shake.', { img: a22, veg: true }),
  m('Protein Shakes', 'Oats Protein Shake', 89, 'Oats protein shake.', { img: a23, veg: true }),
  m('Matcha', 'Matcha Iced Latte', 99, 'Smooth, energizing and nourishing.', { img: a24, veg: true }),
  m('Matcha', 'Iced Matcha Protein', 139, 'Matcha with a protein boost.', { img: a25, veg: true, badge: "Chef's Special" })
]
export const byId = id => MENU.find(i => i.id === id)
export const SIGNATURE = ['chicken-egg-rice-bowl', 'paneer-rice-bowl', 'iced-matcha-protein', 'paneer-spinach-scramble'].map(byId)
export const CHEF = byId('chicken-egg-rice-bowl')
