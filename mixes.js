/* Hyland Cookbook — Best Mixes library.
   Only the ingredient order is stored; effects, price and rank are worked out by engine.js,
   so the numbers always match the Mix Lab. Picked with the optimizer and checked against
   community guides. */

window.LIBRARY = [
  // OG Kush
  { id: 'og-first',  product: 'og-kush', tier: 'Starter', name: 'Ginger Brain', ings: ['banana','cuke','banana'], note: 'Only Hoodlum I ingredients and $6 a unit. Great first mix.' },
  { id: 'og-cheap',  product: 'og-kush', tier: 'Early',   name: 'Floaty Kush', ings: ['mouth-wash','banana','cuke','viagor'], note: 'Mouth Wash turns Calming into Anti-Gravity. Big jump for $12.' },
  { id: 'og-classic',product: 'og-kush', tier: 'Early',   name: 'Seven Layer Kush', ings: ['donut','mouth-wash','cuke','banana','viagor','flu-medicine'], note: 'Popular guide recipe. Everything comes from early Gas-Mart stock.' },
  { id: 'og-mid',    product: 'og-kush', tier: 'Mid',     name: 'Glow Cyclops', ings: ['cuke','gasoline','cuke','mega-bean','viagor','mouth-wash'], note: 'Seven effects, no bad ones, by Peddler III.' },
  { id: 'og-end',    product: 'og-kush', tier: 'Endgame', name: 'Kush Supreme', ings: ['mouth-wash','paracetamol','gasoline','cuke','mega-bean','battery','cuke','banana'], note: 'Eight effects, $167 a unit. Best OG Kush the optimizer found.' },

  // Sour Diesel
  { id: 'sd-first',  product: 'sour-diesel', tier: 'Starter', name: 'Diesel Starter', ings: ['paracetamol','cuke','banana'], note: 'Cheap and safe, Hoodlum I.' },
  { id: 'sd-cheap',  product: 'sour-diesel', tier: 'Early',   name: 'Thunder Diesel', ings: ['paracetamol','cuke','banana','viagor'], note: 'Adds Tropic Thunder for $4 more.' },
  { id: 'sd-mid',    product: 'sour-diesel', tier: 'Mid',     name: 'Zombie Diesel', ings: ['banana','gasoline','cuke','banana','battery','viagor'], note: 'Seven effects with Zombifying by Peddler V.' },
  { id: 'sd-end',    product: 'sour-diesel', tier: 'Endgame', name: 'Full Tank', ings: ['banana','cuke','horse-semen','mega-bean','iodine','motor-oil','viagor'], note: 'Eight effects including Electrifying and Cyclopean.' },

  // Green Crack
  { id: 'gc-first',  product: 'green-crack', tier: 'Starter', name: 'Crack Starter', ings: ['paracetamol','cuke','banana'], note: 'Only starter ingredients.' },
  { id: 'gc-two',    product: 'green-crack', tier: 'Early',   name: 'Two-Step', ings: ['viagor','horse-semen'], note: 'Only two mixes. Good when you\'re short on time.' },
  { id: 'gc-cheap',  product: 'green-crack', tier: 'Early',   name: 'Floating Crack', ings: ['banana','gasoline','paracetamol','banana'], note: '$101 for $12 of ingredients by Hoodlum V.' },
  { id: 'gc-mid',    product: 'green-crack', tier: 'Mid',     name: 'Green Zombie', ings: ['paracetamol','gasoline','mouth-wash','cuke','battery','mega-bean'], note: 'Seven effects by Peddler V.' },
  { id: 'gc-end',    product: 'green-crack', tier: 'Endgame', name: 'Crack Supreme', ings: ['paracetamol','gasoline','mouth-wash','cuke','mega-bean','battery','cuke','banana'], note: 'Eight effects, $167.' },

  // Granddaddy Purple
  { id: 'gdp-first', product: 'gdp', tier: 'Starter', name: 'Purple Starter', ings: ['paracetamol','cuke','banana'], note: 'Only starter ingredients.' },
  { id: 'gdp-cheap', product: 'gdp', tier: 'Early',   name: 'Purple Thunder', ings: ['paracetamol','cuke','banana','viagor'], note: 'Five effects for $11.' },
  { id: 'gdp-mid',   product: 'gdp', tier: 'Mid',     name: 'Spicy Cyclops', ings: ['gasoline','cuke','energy-drink','battery','mega-bean','chili'], note: 'Seven effects by Peddler V.' },
  { id: 'gdp-end',   product: 'gdp', tier: 'Endgame', name: 'Royal Purple', ings: ['energy-drink','paracetamol','gasoline','cuke','battery','mega-bean','chili'], note: 'Eight effects in seven mixes, $168.' },

  // Meth
  { id: 'meth-first',product: 'meth', tier: 'Starter', name: 'Blue Brain', ings: ['paracetamol','cuke','banana'], note: 'Hoodlum I only. $144 a unit.' },
  { id: 'meth-three',product: 'meth', tier: 'Early',   name: 'Cyclops Crystal', ings: ['cuke','viagor','mega-bean'], note: 'Three mixes, $167. Popular guide recipe.' },
  { id: 'meth-four', product: 'meth', tier: 'Mid',     name: 'Zombie Crystal', ings: ['gasoline','cuke','battery','mega-bean'], note: 'Four mixes, $203. Huge value for the effort.' },
  { id: 'meth-mid',  product: 'meth', tier: 'Mid',     name: 'Glow Crystal', ings: ['paracetamol','gasoline','mega-bean','cuke','battery','mega-bean'], note: 'Six effects by Peddler V, $269.' },
  { id: 'meth-eight',product: 'meth', tier: 'Endgame', name: 'The Big Eight', ings: ['banana','cuke','paracetamol','gasoline','cuke','battery','horse-semen','mega-bean'], note: 'The well-known 8-mix meth recipe. $340.' },
  { id: 'meth-max',  product: 'meth', tier: 'Endgame', name: 'Heisenberg Special', ings: ['motor-oil','banana','cuke','paracetamol','gasoline','cuke','battery','horse-semen','mega-bean'], note: 'Starting with Motor Oil swaps Foggy for Anti-Gravity. $353, the highest value found.' },

  // Shrooms
  { id: 'sh-first',  product: 'shrooms', tier: 'Starter', name: 'Ginger Caps', ings: ['paracetamol','cuke','banana'], note: '$134 for $7 of ingredients.' },
  { id: 'sh-one',    product: 'shrooms', tier: 'Early',   name: 'One and Done', ings: ['viagor'], note: 'One $4 mix takes Shrooms from $65 to $95.' },
  { id: 'sh-two',    product: 'shrooms', tier: 'Mid',     name: 'Electric Caps', ings: ['addy','horse-semen'], note: 'Addy then Horse Semen. Reversed, it\'s $5 less.' },
  { id: 'sh-money',  product: 'shrooms', tier: 'Mid',     name: 'Money Maker', ings: ['banana','cuke','horse-semen','mega-bean'], note: 'Four mixes, $191.' },
  { id: 'sh-end',    product: 'shrooms', tier: 'Endgame', name: 'Magic Eight', ings: ['banana','cuke','paracetamol','gasoline','cuke','battery','horse-semen','mega-bean'], note: 'Same chain as The Big Eight. $316.' },
  { id: 'sh-max',    product: 'shrooms', tier: 'Endgame', name: 'Cosmic Caps', ings: ['motor-oil','banana','cuke','paracetamol','gasoline','cuke','battery','horse-semen','mega-bean'], note: 'Highest Shrooms value found, $328.' },

  // Cocaine
  { id: 'coke-first',product: 'cocaine', tier: 'Starter', name: 'Snow Brain', ings: ['paracetamol','cuke','banana'], note: '$309 for $7. Every effect is worth double on Cocaine.' },
  { id: 'coke-three',product: 'cocaine', tier: 'Early',   name: 'Cyclops Snow', ings: ['cuke','viagor','mega-bean'], note: 'Three mixes, $357.' },
  { id: 'coke-four', product: 'cocaine', tier: 'Mid',     name: 'Zombie Snow', ings: ['gasoline','cuke','battery','mega-bean'], note: 'Four mixes, $435.' },
  { id: 'coke-eight',product: 'cocaine', tier: 'Endgame', name: 'White Eight', ings: ['banana','cuke','paracetamol','gasoline','cuke','battery','horse-semen','mega-bean'], note: '$729 a unit.' },
  { id: 'coke-max',  product: 'cocaine', tier: 'Endgame', name: 'Kingpin Blend', ings: ['motor-oil','banana','cuke','paracetamol','gasoline','cuke','battery','horse-semen','mega-bean'], note: 'Highest Cocaine value found, $756.' },
];
