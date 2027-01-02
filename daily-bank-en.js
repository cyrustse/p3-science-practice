// Complete HK EMI English translation for all 150 Primary 3 Science Daily Bank questions (sb1–sb150)
import { DAILY_BANK } from './daily-bank.js';
import { getLang } from './i18n.js';

const TOPIC_EN_MAP = {
  '水的三態與物質變化': 'States of Water & Matter',
  '電與磁': 'Electricity & Magnetism',
  '植物與動物生命': 'Plants & Animals',
  '人體與健康科學': 'Human Body & Health',
  '能源、天氣與地球太空': 'Energy, Weather & Earth'
};

export const DAILY_BANK_EN = {
  // ==================== 1. States of Water & Matter (sb1 - sb30) ====================
  sb1: {
    prompt: 'At standard atmospheric pressure, at what temperature does pure water begin to freeze?',
    options: ['0°C', '10°C', '50°C', '100°C'],
    answer: '0°C',
    explanation: 'The freezing point of pure water is 0°C. At 0°C or below, liquid water freezes (solidifies) into solid ice.'
  },
  sb2: {
    prompt: 'At standard atmospheric pressure, at what temperature does pure water boil when heated?',
    options: ['80°C', '90°C', '100°C', '120°C'],
    answer: '100°C',
    explanation: 'The boiling point of pure water is 100°C. When water boils, many bubbles form and it rapidly turns into steam / water vapour.'
  },
  sb3: {
    prompt: 'When an ice cube is left at warm room temperature and slowly turns into liquid water, what is this process called?',
    options: ['Freezing', 'Melting', 'Evaporation', 'Condensation'],
    answer: 'Melting',
    explanation: 'The process in which a solid gains heat and changes into a liquid is called melting.'
  },
  sb4: {
    prompt: 'Wet laundry hung on a breezy balcony dries up because the water undergoes which change of state?',
    options: ['Condensation', 'Freezing', 'Evaporation', 'Melting'],
    answer: 'Evaporation',
    explanation: 'Liquid water can slowly turn into gaseous water vapour from its surface at any temperature and escape into the air. This is called evaporation.'
  },
  sb5: {
    prompt: 'When a cold can of soft drink is taken out of the fridge, many tiny water droplets appear on the outside. What causes this?',
    options: [
      'Soft drink leaks through the can',
      'Water vapour in the air cools and condenses',
      'Ice melts into water inside the can',
      'Soft drink evaporates into droplets'
    ],
    answer: 'Water vapour in the air cools and condenses',
    explanation: 'Invisible water vapour in the air touches the cold surface of the can, cools down, and condenses into tiny liquid water droplets.'
  },
  sb6: {
    prompt: 'Which of the following methods makes water evaporate from a wet towel the fastest?',
    options: [
      'Fold the towel into a small block and place it in the shade',
      'Spread the towel out in sunlight with moving air (wind)',
      'Seal the towel inside a plastic bag',
      'Put the towel inside the fridge'
    ],
    answer: 'Spread the towel out in sunlight with moving air (wind)',
    explanation: 'Increasing the exposed surface area (spreading out), raising the temperature (sunlight), and increasing air movement (wind) all speed up evaporation.'
  },
  sb7: {
    prompt: 'Which description of water vapour is correct?',
    options: [
      'White smoke or mist',
      'A colourless, transparent gas that cannot be seen with the naked eye',
      'A solid with a fixed shape',
      'A wet liquid you can feel'
    ],
    answer: 'A colourless, transparent gas that cannot be seen with the naked eye',
    explanation: 'True water vapour is a colourless, odourless, invisible gas. The white "mist" we see is actually made of tiny liquid water droplets.'
  },
  sb8: {
    prompt: 'During a hot shower, the bathroom mirror becomes foggy. What is the mist on the mirror actually made of?',
    options: [
      'Solid ice crystals',
      'Tiny water droplets condensed on the mirror surface',
      'Dust particles',
      'Soap bubbles'
    ],
    answer: 'Tiny water droplets condensed on the mirror surface',
    explanation: 'Water vapour from hot water meets the cooler mirror surface and condenses into countless tiny liquid water droplets, fogging up the glass.'
  },
  sb9: {
    prompt: 'Which of the following is a common property of all solids?',
    options: [
      'They have a fixed shape that does not change with the container',
      'They have no fixed shape and take the shape of their container',
      'They can be compressed easily and fill an entire room',
      'They always float on water'
    ],
    answer: 'They have a fixed shape that does not change with the container',
    explanation: 'Solids have a fixed shape and fixed volume, so their shape does not change when placed in different containers.'
  },
  sb10: {
    prompt: 'When a cup of water is poured from a cylindrical glass into a square bowl, how does the shape of the water change?',
    options: [
      'It stays cylindrical',
      'It takes the shape of the square bowl',
      'Its volume doubles',
      'It turns into a gas and disappears'
    ],
    answer: 'It takes the shape of the square bowl',
    explanation: 'Liquids have a fixed volume but no fixed shape; they flow to take the shape of the container holding them.'
  },
  sb11: {
    prompt: 'Which of the following substances can dissolve in water when stirred?',
    options: ['Fine sand', 'Table salt', 'Small pebbles', 'Cooking oil'],
    answer: 'Table salt',
    explanation: 'Table salt spreads evenly in water to form a clear solution, so it is soluble in water. Sand, pebbles, and oil are insoluble in water.'
  },
  sb12: {
    prompt: 'Which method will dissolve a spoonful of sugar in water the fastest?',
    options: [
      'Put it in ice water without stirring',
      'Put it in hot water and stir continuously',
      'Put it in cold water and leave it still',
      'Replace fine sugar with a larger lump of rock sugar'
    ],
    answer: 'Put it in hot water and stir continuously',
    explanation: 'Raising the water temperature, stirring, and crushing a solid into smaller pieces (larger surface area) all speed up dissolving.'
  },
  sb13: {
    prompt: 'If you pour a spoonful of cooking oil into a glass of water, stir it, and let it sit, what happens?',
    options: [
      'The oil dissolves completely and disappears',
      'The oil sinks to the bottom',
      'The oil floats on top of the water, forming a separate layer',
      'The water turns into a solid'
    ],
    answer: 'The oil floats on top of the water, forming a separate layer',
    explanation: 'Oil does not dissolve in water and is less dense than water, so it floats to the top and forms a separate layer when left to settle.'
  },
  sb14: {
    prompt: 'What is the most suitable method to separate fine sand mixed in water?',
    options: [
      'Filter the mixture through filter paper',
      'Use a magnet to attract the sand',
      'Freeze the mixture in a refrigerator',
      'Add more clean water'
    ],
    answer: 'Filter the mixture through filter paper',
    explanation: 'Sand is insoluble in water. During filtration, water passes through the tiny pores of the filter paper while the sand stays behind.'
  },
  sb15: {
    prompt: 'How can we recover solid table salt from a salt-water solution?',
    options: [
      'Filter it with filter paper',
      'Heat the solution to evaporate the water',
      'Pull it out with a magnet',
      'Leave it still for a day until the salt sinks'
    ],
    answer: 'Heat the solution to evaporate the water',
    explanation: 'Dissolved salt passes straight through filter paper, but heating evaporates the water and leaves the solid salt crystals behind.'
  },
  sb16: {
    prompt: 'In the water cycle, water from oceans and rivers is heated by the Sun and rises into the sky as water vapour. What is this step called?',
    options: ['Precipitation', 'Evaporation', 'Condensation', 'Freezing'],
    answer: 'Evaporation',
    explanation: 'Heat from the Sun causes surface water in seas and rivers to evaporate into water vapour and rise into the air.'
  },
  sb17: {
    prompt: 'High in the sky, water vapour cools down and gathers to form clouds. Which change of state is this?',
    options: ['Condensation', 'Melting', 'Evaporation', 'Dissolving'],
    answer: 'Condensation',
    explanation: 'Air high in the sky is cooler, so water vapour condenses into countless tiny water droplets or ice crystals that group together as clouds.'
  },
  sb18: {
    prompt: 'Why are raincoats usually made of plastic or waterproof nylon instead of cotton?',
    options: [
      'Plastic is heavier',
      'Plastic is waterproof and does not let water pass through',
      'Cotton glows in the dark',
      'Plastic absorbs more water than cotton'
    ],
    answer: 'Plastic is waterproof and does not let water pass through',
    explanation: 'Raincoats must keep rain out. Plastic and waterproof nylon are waterproof, whereas cotton absorbs water easily.'
  },
  sb19: {
    prompt: 'Cooking woks are usually made of metal, while their handles are covered with wood or plastic. Why?',
    options: [
      'Wood and plastic conduct heat slowly, so they do not burn our hands',
      'Wood and plastic are heavier than metal',
      'Metal cannot be shaped into a handle',
      'Wood and plastic absorb cooking oil fumes'
    ],
    answer: 'Wood and plastic conduct heat slowly, so they do not burn our hands',
    explanation: 'Metals are good conductors of heat for cooking food quickly; wood and plastic are poor conductors of heat (heat insulators), keeping hands safe.'
  },
  sb20: {
    prompt: 'Windows are mainly made of glass because glass has which important property?',
    options: [
      'Soft and elastic',
      'Transparent and able to block wind and rain',
      'Attracted by magnets',
      'Absorbs water easily'
    ],
    answer: 'Transparent and able to block wind and rain',
    explanation: 'Glass lets sunlight pass through clearly while being hard and waterproof to keep out wind and rain.'
  },
  sb21: {
    prompt: 'Which of the following materials has the best elasticity and springs back to its original shape after being stretched?',
    options: ['Rubber band', 'Wooden ruler', 'Iron nail', 'Ceramic bowl'],
    answer: 'Rubber band',
    explanation: 'A rubber band is made of elastic rubber, so it stretches when pulled and snaps back to its original shape when released.'
  },
  sb22: {
    prompt: 'If you place the following objects in a basin of water, which one is most likely to float?',
    options: ['Iron screw', 'Glass marble', 'Cork stopper', 'One-dollar coin'],
    answer: 'Cork stopper',
    explanation: 'Cork is less dense than water, so it floats. Iron screws, glass marbles, and metal coins are denser than water and sink.'
  },
  sb23: {
    prompt: 'A solid ball of plasticine sinks in water. How can you reshape it so that it floats?',
    options: [
      'Roll it into a thinner, longer stick',
      'Shape it into a hollow bowl or boat',
      'Cut it in half',
      'Press it into a thick solid cube'
    ],
    answer: 'Shape it into a hollow bowl or boat',
    explanation: 'Shaping plasticine into a hollow boat displaces more water, increasing the upward buoyant force so it floats.'
  },
  sb24: {
    prompt: 'What happens when you put an ice cube into a glass of room-temperature water?',
    options: [
      'It sinks to the bottom',
      'It floats on the water surface',
      'It turns into steam instantly',
      'It freezes the whole glass of water immediately'
    ],
    answer: 'It floats on the water surface',
    explanation: 'Water expands when it freezes into ice, making ice less dense than liquid water, so ice floats.'
  },
  sb25: {
    prompt: 'When measuring the temperature of a cup of hot water, where should the bulb of the thermometer be placed?',
    options: [
      'Pressed tightly against the bottom of the cup',
      'Held in the air above the water surface',
      'Completely immersed in the water without touching the sides or bottom',
      'Placed outside the cup'
    ],
    answer: 'Completely immersed in the water without touching the sides or bottom',
    explanation: 'The thermometer bulb must be fully submerged in the liquid without touching the cup wall or bottom to get an accurate reading.'
  },
  sb26: {
    prompt: 'When reading the scale on a thermometer, how should your eye be positioned relative to the top of the liquid column?',
    options: [
      'Looking down from above',
      'At eye level, horizontally aligned with the top of the liquid column',
      'Looking up from below',
      'Any angle gives the exact same reading'
    ],
    answer: 'At eye level, horizontally aligned with the top of the liquid column',
    explanation: 'Keeping your eye level with the top of the liquid column avoids parallax error and ensures an accurate reading.'
  },
  sb27: {
    prompt: 'Which material absorbs water best and is most suitable for making towels or cleaning cloths?',
    options: ['Cotton cloth', 'Aluminium foil', 'Plastic sheet', 'Stainless steel sheet'],
    answer: 'Cotton cloth',
    explanation: 'Cotton fibres have many tiny spaces between them that absorb water well, making cotton ideal for towels.'
  },
  sb28: {
    prompt: 'On a hot summer day, sprinkling water on the ground makes the air feel cooler. What is the main reason?',
    options: [
      'Water absorbs heat from the surroundings as it evaporates',
      'Water freezes and releases cold air',
      'The ground becomes darker in colour',
      'Water blocks all sunlight'
    ],
    answer: 'Water absorbs heat from the surroundings as it evaporates',
    explanation: 'When liquid water evaporates into water vapour, it absorbs heat energy from the ground and air, slightly lowering the temperature.'
  },
  sb29: {
    prompt: 'On cool winter mornings, tiny dewdrops often appear on leaves of grass. How is dew formed?',
    options: [
      'Sap leaking out of the grass',
      'Water vapour in the air condenses on the cold grass leaves',
      'Heavy rain fell overnight',
      'Ice cubes fell from the sky'
    ],
    answer: 'Water vapour in the air condenses on the cold grass leaves',
    explanation: 'Temperatures drop at night, cooling the grass leaves. Water vapour in the air condenses on the cold leaves to form dewdrops.'
  },
  sb30: {
    prompt: 'If you keep adding salt to a fixed amount of water and stirring, eventually some salt remains undissolved at the bottom. What does this show?',
    options: [
      'Salt is no longer soluble',
      'A fixed amount of water can only dissolve a limited amount of salt',
      'All the water has evaporated',
      'The stirring method is completely wrong'
    ],
    answer: 'A fixed amount of water can only dissolve a limited amount of salt',
    explanation: 'At a given temperature and volume, water can only dissolve up to a maximum limit. Once saturated, extra salt will not dissolve.'
  },

  // ==================== 2. Electricity & Magnetism (sb31 - sb60) ====================
  sb31: {
    prompt: 'What are the three basic components needed at minimum to build a simple closed circuit that lights up a small bulb?',
    options: [
      'Battery (dry cell), wires, and a light bulb',
      'Magnet, wires, and a light bulb',
      'Switch, plastic ruler, and a battery',
      'Wires, iron nail, and a wooden stick'
    ],
    answer: 'Battery (dry cell), wires, and a light bulb',
    explanation: 'A battery supplies electricity, wires conduct the electric current, and the bulb converts electrical energy into light in a closed loop.'
  },
  sb32: {
    prompt: 'What is the main function of a switch in a simple circuit?',
    options: [
      'To supply extra electricity',
      'To control whether the circuit is closed (ON) or open (OFF)',
      'To make the wires longer',
      'To prevent the battery from rusting'
    ],
    answer: 'To control whether the circuit is closed (ON) or open (OFF)',
    explanation: 'Closing the switch completes the circuit so current flows; opening the switch breaks the path and stops the current.'
  },
  sb33: {
    prompt: 'Which of the following materials is an electrical conductor that allows electric current to pass through easily?',
    options: ['Plastic ruler', 'Wooden chopsticks', 'Copper wire', 'Rubber eraser'],
    answer: 'Copper wire',
    explanation: 'Copper is a metal and an excellent electrical conductor; plastic, wood, and rubber are electrical insulators.'
  },
  sb34: {
    prompt: 'Which of the following objects is an electrical insulator that does NOT allow electric current to pass through?',
    options: ['Iron paper clip', 'Aluminium foil', 'Stainless steel spoon', 'Glass rod'],
    answer: 'Glass rod',
    explanation: 'Glass does not conduct electricity and is an insulator. Iron, aluminium, and stainless steel are metal conductors.'
  },
  sb35: {
    prompt: 'Electric wires usually have copper strands inside and a plastic coating outside. Why?',
    options: [
      'Copper conducts electricity while plastic insulates to prevent electric shocks',
      'Plastic conducts electricity while copper is for decoration',
      'To make the wire heavier',
      'Copper cannot touch the air'
    ],
    answer: 'Copper conducts electricity while plastic insulates to prevent electric shocks',
    explanation: 'The inner copper wire conducts electric current, while the outer plastic sheath is an insulator that protects users from electric shock.'
  },
  sb36: {
    prompt: 'In a simple circuit with the switch closed, the bulb does not light up. Which of the following CANNOT be the reason?',
    options: [
      'The battery has run out of power',
      'The filament inside the bulb is broken',
      'A wire connection is loose, creating an open circuit',
      'The plastic coatings of the wires are different colours'
    ],
    answer: 'The plastic coatings of the wires are different colours',
    explanation: 'The colour of the plastic insulation is only for identification and does not affect current flow. A flat battery, burnt-out bulb, or loose wire stops the bulb from lighting.'
  },
  sb37: {
    prompt: 'A dry cell (battery) has two ends. Which terminal is the end with the raised metal cap?',
    options: ['Positive terminal (+)', 'Negative terminal (−)', 'North pole (N)', 'South pole (S)'],
    answer: 'Positive terminal (+)',
    explanation: 'The raised cap end of a dry cell is the positive terminal (+), and the flat end is the negative terminal (−).'
  },
  sb38: {
    prompt: 'Why do electricians wear thick rubber gloves and use screwdrivers with plastic handles when repairing electrical appliances?',
    options: [
      'Rubber and plastic are insulators that help prevent electric shocks',
      'Gloves are mainly to keep their hands warm',
      'Rubber increases the electric current',
      'Plastic handles rust more easily'
    ],
    answer: 'Rubber and plastic are insulators that help prevent electric shocks',
    explanation: 'Rubber and plastic are electrical insulators that block electric current from passing through the body, keeping electricians safe.'
  },
  sb39: {
    prompt: 'Which of the following practices is SAFE for using electricity at home?',
    options: [
      'Pull out a plug with wet hands right after washing',
      'Plug many high-power appliances into a single extension socket',
      'Hold the plastic plug body rather than pulling the cord when unplugging',
      'Poke a metal rod into a wall socket to look inside'
    ],
    answer: 'Hold the plastic plug body rather than pulling the cord when unplugging',
    explanation: 'Yanking the cord can damage the wire and cause electric shock. Always grip the insulated plug body, avoid overloading sockets, and keep hands dry.'
  },
  sb40: {
    prompt: 'Why must we never touch electrical switches or plugs with wet hands?',
    options: [
      'It makes the switch rusty',
      'Water containing impurities conducts electricity and can cause an electric shock',
      'Our hands will get cold',
      'It makes the electricity bill more expensive'
    ],
    answer: 'Water containing impurities conducts electricity and can cause an electric shock',
    explanation: 'Tap water and sweat contain dissolved minerals that conduct electricity, making wet hands near live sockets very dangerous.'
  },
  sb41: {
    prompt: 'If you notice that an appliance’s power cord is damaged and copper wires are exposed, what should you do?',
    options: [
      'Keep using it as normal',
      'Stop using it immediately and tell an adult to repair or replace it',
      'Press the exposed copper wires back with your bare hand',
      'Wash the cord with water'
    ],
    answer: 'Stop using it immediately and tell an adult to repair or replace it',
    explanation: 'Exposed live wires can cause severe electric shocks or electrical fires. Stop using the appliance right away and inform an adult.'
  },
  sb42: {
    prompt: 'Which of the following household appliances mainly converts electrical energy into heat energy?',
    options: ['Rice cooker', 'Torch (flashlight)', 'Doorbell', 'Electric toy car'],
    answer: 'Rice cooker',
    explanation: 'A rice cooker converts electrical energy into heat energy to cook rice.'
  },
  sb43: {
    prompt: 'When an electric fan is switched on and its blades spin rapidly, electrical energy is mainly converted into what form of energy?',
    options: ['Light energy', 'Kinetic energy (movement)', 'Chemical energy', 'Solar energy'],
    answer: 'Kinetic energy (movement)',
    explanation: 'The fan’s motor converts electrical energy into kinetic energy of the spinning blades, moving the air.'
  },
  sb44: {
    prompt: 'Mains electricity from wall sockets has a very high voltage. What power source should we use for simple circuit experiments at school?',
    options: [
      'Connect directly to a wall socket',
      'Safe low-voltage dry cells (batteries)',
      'Energy from lightning',
      'A car generator'
    ],
    answer: 'Safe low-voltage dry cells (batteries)',
    explanation: 'Wall socket mains electricity (220V in Hong Kong) can be fatal. Classroom circuit experiments must only use safe low-voltage dry cells.'
  },
  sb45: {
    prompt: 'What happens when the North pole (N) of one bar magnet is brought close to the North pole (N) of another bar magnet?',
    options: ['They attract each other', 'They repel each other', 'Nothing happens', 'They immediately lose magnetism'],
    answer: 'They repel each other',
    explanation: 'Magnets follow the rule "like poles repel, unlike poles attract". Two N poles push each other away.'
  },
  sb46: {
    prompt: 'What happens when the South pole (S) of one magnet is brought close to the North pole (N) of another magnet?',
    options: ['They repel each other', 'They attract each other', 'The magnets heat up', 'The magnets melt'],
    answer: 'They attract each other',
    explanation: 'Unlike poles attract, so a South pole (S) and a North pole (N) pull together.'
  },
  sb47: {
    prompt: 'Which of the following metals is strongly attracted by a magnet?',
    options: ['Iron', 'Aluminium', 'Copper', 'Gold'],
    answer: 'Iron',
    explanation: 'Magnets attract magnetic metals such as iron, cobalt, and nickel, but not non-magnetic metals like aluminium, copper, gold, or silver.'
  },
  sb48: {
    prompt: 'In which group are ALL the objects attracted by a magnet?',
    options: [
      'Iron nail, steel paper clip',
      'Aluminium can, copper coin',
      'Rubber eraser, wooden pencil',
      'Plastic ruler, glass marble'
    ],
    answer: 'Iron nail, steel paper clip',
    explanation: 'Both iron nails and steel paper clips contain iron, so both are attracted by a magnet.'
  },
  sb49: {
    prompt: 'Which part of a bar magnet has the strongest magnetic force?',
    options: [
      'The very middle',
      'The two ends (the N and S poles)',
      'Equally strong across the entire surface',
      'Only the N pole has magnetism, not the S pole'
    ],
    answer: 'The two ends (the N and S poles)',
    explanation: 'A magnet’s poles at both ends have the strongest magnetic force and pick up the most paper clips, while the middle is weakest.'
  },
  sb50: {
    prompt: 'If you place a thin sheet of paper between a magnet and a steel paper clip, can the magnet still attract the clip?',
    options: [
      'No, paper completely blocks magnetism',
      'Yes, magnetic force can pass through non-magnetic materials like thin paper',
      'Only if the paper is wet',
      'The magnet will tear through the paper'
    ],
    answer: 'Yes, magnetic force can pass through non-magnetic materials like thin paper',
    explanation: 'Magnetic force can act through non-magnetic materials such as air, paper, plastic, glass, and water.'
  },
  sb51: {
    prompt: 'The needle inside a compass is a small magnet. When it comes to rest, which direction does it indicate?',
    options: ['East–West', 'North–South', 'Up–Down', 'Only the direction of the wind'],
    answer: 'North–South',
    explanation: 'Influenced by Earth’s magnetic field, a freely turning compass needle settles with one end pointing North and the other pointing South.'
  },
  sb52: {
    prompt: 'When using a compass to find direction, why should you keep it away from iron railings, mobile phones, or other magnets?',
    options: [
      'They block the sunlight',
      'They interfere with the magnetic needle and make the reading inaccurate',
      'They make the compass heavier',
      'They have no effect at all'
    ],
    answer: 'They interfere with the magnetic needle and make the reading inaccurate',
    explanation: 'Iron objects, magnets, and electronic devices create magnetic interference that deflects the compass needle away from true North–South.'
  },
  sb53: {
    prompt: 'Which of the following is a common everyday use of magnets?',
    options: [
      'The magnetic strip around a refrigerator door',
      'The cap of a plastic water bottle',
      'The legs of a wooden desk',
      'The clear glass of a window'
    ],
    answer: 'The magnetic strip around a refrigerator door',
    explanation: 'A magnet strip inside the fridge door seal pulls the door tightly shut so cold air does not leak out.'
  },
  sb54: {
    prompt: 'Maglev trains can float above their tracks and travel at very high speeds. Which magnetic principle do they use?',
    options: [
      'Magnets give off light',
      'Magnetic repulsion of like poles and attraction of unlike poles',
      'Magnets dissolve in water',
      'Magnets generate electricity on their own'
    ],
    answer: 'Magnetic repulsion of like poles and attraction of unlike poles',
    explanation: 'Maglev trains use powerful magnetic repulsion and attraction to levitate above the track, greatly reducing friction.'
  },
  sb55: {
    prompt: 'If a bar magnet accidentally breaks into two pieces, what happens to each piece?',
    options: [
      'One piece has only an N pole and the other has only an S pole',
      'Each piece becomes a magnet with both an N pole and an S pole',
      'Both pieces turn into ordinary wood immediately',
      'Only the longer piece remains magnetic'
    ],
    answer: 'Each piece becomes a magnet with both an N pole and an S pole',
    explanation: 'Magnetic poles always come in pairs. Even if a magnet breaks in two, each smaller piece has both a North pole and a South pole.'
  },
  sb56: {
    prompt: 'What is the quickest way to separate tiny iron nails mixed into sawdust?',
    options: [
      'Move a magnet back and forth over the mixture to attract the nails',
      'Pick them out one by one by hand',
      'Blow hot air with a hairdryer',
      'Freeze them in a fridge'
    ],
    answer: 'Move a magnet back and forth over the mixture to attract the nails',
    explanation: 'A magnet attracts the magnetic iron nails while leaving the non-magnetic sawdust behind, separating them quickly.'
  },
  sb57: {
    prompt: 'In a simple circuit, if two dry cells are connected in series (positive terminal to negative terminal), what happens to the bulb?',
    options: [
      'It shines brighter than with one battery',
      'It does not light up at all',
      'The bulb turns cold',
      'The wires turn into insulators'
    ],
    answer: 'It shines brighter than with one battery',
    explanation: 'Connecting two batteries in series provides higher voltage and pushes more electric current through the bulb, making it brighter.'
  },
  sb58: {
    prompt: 'Which everyday item uses a magnet to hold notes onto a whiteboard?',
    options: ['Whiteboard magnet', 'Clear sticky tape', 'Paper clip', 'White glue'],
    answer: 'Whiteboard magnet',
    explanation: 'Whiteboards have an iron sheet underneath, so whiteboard magnets hold paper notes firmly in place by magnetic force.'
  },
  sb59: {
    prompt: 'What danger occurs if a wire directly connects a battery’s positive and negative terminals without passing through a bulb (a short circuit)?',
    options: [
      'The battery and wire heat up rapidly and may get damaged',
      'The battery automatically recharges',
      'The wire freezes solid',
      'Nothing happens'
    ],
    answer: 'The battery and wire heat up rapidly and may get damaged',
    explanation: 'A short circuit causes a huge current to flow, overheating the battery and wire, wasting energy, and risking burns or fire. Never short-circuit a battery!'
  },
  sb60: {
    prompt: 'Which tool can we use to test whether different objects (such as pencil lead, a plastic ruler, or a coin) conduct electricity?',
    options: [
      'A simple circuit tester made of a battery, wires, and a light bulb',
      'A thermometer',
      'A magnifying glass',
      'A ruler'
    ],
    answer: 'A simple circuit tester made of a battery, wires, and a light bulb',
    explanation: 'Place the test object in the gap of a simple circuit tester: if the bulb lights up, it is a conductor; if not, it is an insulator.'
  },

  // ==================== 3. Plants & Animals (sb61 - sb95) ====================
  sb61: {
    prompt: 'Besides anchoring a plant firmly in the soil, what is another main function of plant roots?',
    options: [
      'Carry out photosynthesis to make food',
      'Absorb water and minerals from the soil',
      'Attract insects for pollination',
      'Grow fruits'
    ],
    answer: 'Absorb water and minerals from the soil',
    explanation: 'Roots grow underground to anchor the plant and absorb water and dissolved minerals from the soil.'
  },
  sb62: {
    prompt: 'Which part of a plant transports water from the roots to the leaves and supports the whole plant?',
    options: ['Flower', 'Stem', 'Seed', 'Fruit'],
    answer: 'Stem',
    explanation: 'The stem contains tiny transport tubes that carry water and nutrients throughout the plant while holding up the branches and leaves.'
  },
  sb63: {
    prompt: 'Which part of a green plant mainly carries out photosynthesis to make its own food?',
    options: ['Roots', 'Leaves', 'Seeds', 'Petals'],
    answer: 'Leaves',
    explanation: 'Green leaves contain chlorophyll, which absorbs sunlight to carry out photosynthesis and make food.'
  },
  sb64: {
    prompt: 'To carry out photosynthesis, plants need sunlight, water, and which gas from the air?',
    options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Water vapour'],
    answer: 'Carbon dioxide',
    explanation: 'Plants take in sunlight, water, and carbon dioxide during photosynthesis to make food and release oxygen.'
  },
  sb65: {
    prompt: 'During photosynthesis in sunlight, green plants release which gas that humans and animals need for breathing?',
    options: ['Carbon dioxide', 'Oxygen', 'Carbon monoxide', 'Methane'],
    answer: 'Oxygen',
    explanation: 'Oxygen released by green plants during photosynthesis is essential for humans and animals to breathe.'
  },
  sb66: {
    prompt: 'How do brightly coloured and fragrant flowers help a plant reproduce?',
    options: [
      'They scare away all insects',
      'They attract insects like bees and butterflies to spread pollen',
      'They absorb water from the soil',
      'They block rainfall'
    ],
    answer: 'They attract insects like bees and butterflies to spread pollen',
    explanation: 'Bright petals and sweet nectar attract pollinating insects, helping flowers become pollinated so they can form fruits and seeds.'
  },
  sb67: {
    prompt: 'Carrots and sweet potatoes that we commonly eat are mainly which part of the plant?',
    options: ['Leaves', 'Roots', 'Flowers', 'Seeds'],
    answer: 'Roots',
    explanation: 'Carrots and sweet potatoes are storage roots that store rich nutrients for the plant.'
  },
  sb68: {
    prompt: 'Apples, oranges, and tomatoes contain seeds inside them. Which part of the plant are they?',
    options: ['Stem', 'Fruit', 'Root', 'Leaf'],
    answer: 'Fruit',
    explanation: 'Fruits develop from pollinated flowers; they protect the seeds inside and help disperse them.'
  },
  sb69: {
    prompt: 'What are the three basic conditions most mung bean seeds need in order to germinate?',
    options: [
      'Suitable amount of water, air, and warmth',
      'Soil, fertiliser, and lots of ice cubes',
      'Total darkness, no air, and extreme heat',
      'Soft drink, sand, and strong wind'
    ],
    answer: 'Suitable amount of water, air, and warmth',
    explanation: 'Seeds need water, air (oxygen), and suitable warmth to germinate. Early growth uses food stored inside the seed, so fertiliser is not needed yet.'
  },
  sb70: {
    prompt: 'In a germination experiment, if mung beans are completely submerged at the bottom of a deep cup of water with no air, what will happen?',
    options: [
      'They will germinate the fastest',
      'They will struggle to germinate and may rot due to lack of air',
      'They will immediately grow big flowers',
      'They will turn into soybeans'
    ],
    answer: 'They will struggle to germinate and may rot due to lack of air',
    explanation: 'Germinating seeds need oxygen from the air to respire. Being completely underwater cuts off air and prevents normal germination.'
  },
  sb71: {
    prompt: 'A freshly cut white celery stalk is placed in water with red food colouring. Hours later, the leaf veins turn red. What does this prove?',
    options: [
      'Leaves turn red on their own',
      'The plant stem transports water upwards',
      'Celery dislikes water',
      'Roots make red dye'
    ],
    answer: 'The plant stem transports water upwards',
    explanation: 'The coloured water travels up through tiny tubes inside the stem to the leaves, proving the stem transports water.'
  },
  sb72: {
    prompt: 'Dandelion seeds have fluffy white hairs like tiny parachutes. How are they mainly dispersed?',
    options: ['By water', 'By wind', 'By animals eating them', 'By bursting open'],
    answer: 'By wind',
    explanation: 'Dandelion seeds are light and feathery, allowing the wind to carry them far away to grow in new places.'
  },
  sb73: {
    prompt: 'Coconut trees often grow near beaches, and coconuts have light husks that float on water. How are coconut seeds mainly dispersed?',
    options: ['By wind', 'By water', 'By bees', 'By bursting'],
    answer: 'By water',
    explanation: 'Coconuts can float on ocean currents and drift to distant beaches to sprout, which is dispersal by water.'
  },
  sb74: {
    prompt: 'Which sequence correctly shows the life cycle of a flowering plant?',
    options: [
      'Seed → Germination → Growth & Flowering → Fruiting',
      'Flowering → Seed → Germination → Fruiting',
      'Fruiting → Germination → Seed → Flowering',
      'Germination → Fruiting → Flowering → Seed'
    ],
    answer: 'Seed → Germination → Growth & Flowering → Fruiting',
    explanation: 'A flowering plant starts as a seed, germinates into a seedling, grows and flowers, and after pollination produces fruits with new seeds.'
  },
  sb75: {
    prompt: 'Cacti live in dry deserts and have needle-like spines instead of broad leaves. What is the main purpose of these spines?',
    options: [
      'To increase water evaporation',
      'To reduce water loss and protect the plant from being eaten by animals',
      'To help the cactus fly in the wind',
      'To absorb more sand'
    ],
    answer: 'To reduce water loss and protect the plant from being eaten by animals',
    explanation: 'Spines have a tiny surface area that greatly reduces water loss and also deter desert animals from eating the water-storing stem.'
  },
  sb76: {
    prompt: 'Which of the following animals is viviparous (gives birth to live young and feeds them milk)?',
    options: ['Dog', 'Sea turtle', 'Hen', 'Goldfish'],
    answer: 'Dog',
    explanation: 'Dogs are mammals that give birth to live young; sea turtles, hens, and goldfish are oviparous (egg-laying) animals.'
  },
  sb77: {
    prompt: 'Which of the following animals is oviparous (lays eggs)?',
    options: ['Giant panda', 'Penguin', 'Dolphin', 'Cat'],
    answer: 'Penguin',
    explanation: 'Penguins are birds that reproduce by laying eggs; giant pandas, dolphins, and cats are mammals that give birth to live young.'
  },
  sb78: {
    prompt: 'Although dolphins and whales live in the ocean all their lives, which group of animals do they belong to?',
    options: ['Fish', 'Mammals', 'Amphibians', 'Insects'],
    answer: 'Mammals',
    explanation: 'Dolphins and whales breathe air with lungs, give birth to live young, and feed them milk, so they are marine mammals.'
  },
  sb79: {
    prompt: 'An adult insect’s body is divided into three parts (head, thorax, and abdomen). How many legs does it usually have on its thorax?',
    options: ['4 legs', '6 legs', '8 legs', '10 legs'],
    answer: '6 legs',
    explanation: 'Adult insects have a head, thorax, and abdomen, one pair of antennae, and 3 pairs of legs (6 legs in total).'
  },
  sb80: {
    prompt: 'Which of the following small animals is NOT an insect?',
    options: ['Butterfly', 'Ant', 'Spider', 'Bee'],
    answer: 'Spider',
    explanation: 'Spiders have 8 legs and only two body parts, so they are arachnids, not insects.'
  },
  sb81: {
    prompt: 'A butterfly undergoes complete metamorphosis. Which is the correct order of its life cycle?',
    options: [
      'Egg → Larva (caterpillar) → Pupa → Adult (butterfly)',
      'Egg → Pupa → Larva → Adult',
      'Larva → Egg → Pupa → Adult',
      'Adult → Larva → Egg → Pupa'
    ],
    answer: 'Egg → Larva (caterpillar) → Pupa → Adult (butterfly)',
    explanation: 'The four stages of a butterfly’s life cycle in order are: egg, larva (caterpillar), pupa, and adult butterfly.'
  },
  sb82: {
    prompt: 'What is a young frog called, and how does it breathe while living in water?',
    options: [
      'Tadpole; breathes with gills',
      'Caterpillar; breathes with lungs',
      'Small fish; breathes with its tail',
      'Pupa; breathes with wings'
    ],
    answer: 'Tadpole; breathes with gills',
    explanation: 'Frogs are amphibians. Their young are tadpoles that live in water and breathe with gills; adult frogs breathe mainly with lungs and moist skin.'
  },
  sb83: {
    prompt: 'What special body features do birds have to help them fly or stay warm?',
    options: [
      'Feathers covering their body and forelimbs modified into wings',
      'Fish scales and gills for breathing',
      '6 legs and two pairs of antennae',
      'Moist, hairless skin'
    ],
    answer: 'Feathers covering their body and forelimbs modified into wings',
    explanation: 'Lightweight feathers keep birds warm and help them fly, along with their streamlined bodies and wings.'
  },
  sb84: {
    prompt: 'Which organ do fish mainly use to breathe dissolved oxygen in water?',
    options: ['Lungs', 'Gills', 'Nose', 'Tail fin'],
    answer: 'Gills',
    explanation: 'As water flows over a fish’s gills, the gills absorb dissolved oxygen from the water and release carbon dioxide.'
  },
  sb85: {
    prompt: 'Which of the following animals is a reptile with dry scales or a hard shell covering its body?',
    options: ['Sea turtle', 'Frog', 'Sparrow', 'Goldfish'],
    answer: 'Sea turtle',
    explanation: 'Sea turtles, snakes, geckos, and crocodiles are reptiles; they have dry scales or shells and breathe with lungs.'
  },
  sb86: {
    prompt: 'In the food chain "Grass → Grasshopper → Frog → Snake", which living thing is the producer?',
    options: ['Grass', 'Grasshopper', 'Frog', 'Snake'],
    answer: 'Grass',
    explanation: 'Green plants (grass) make their own food through photosynthesis, so they are the producers at the start of a food chain.'
  },
  sb87: {
    prompt: 'In the food chain "Grass → Rabbit → Fox", if all the foxes suddenly disappear, what is most likely to happen to the rabbit population in the short term?',
    options: [
      'It will increase rapidly',
      'All rabbits will disappear immediately',
      'It will stay completely unchanged',
      'Rabbits will turn into plants'
    ],
    answer: 'It will increase rapidly',
    explanation: 'Without foxes preying on them, the number of rabbits will rise quickly in the short term, which in turn leads to more grass being eaten.'
  },
  sb88: {
    prompt: 'Which of the following animals is a herbivore that eats only plants?',
    options: ['Giraffe', 'Lion', 'Eagle', 'Shark'],
    answer: 'Giraffe',
    explanation: 'Giraffes eat only plant matter such as leaves, making them herbivores; lions, eagles, and sharks are carnivores.'
  },
  sb89: {
    prompt: 'Chameleons can change body colour to match their surroundings, and stick insects look just like twigs. What is the main purpose of these features?',
    options: [
      'To attract hunters',
      'Camouflage to protect themselves from predators or ambush prey',
      'To help them run faster',
      'To help them swim in water'
    ],
    answer: 'Camouflage to protect themselves from predators or ambush prey',
    explanation: 'Protective colouration and mimicry are adaptations that help animals blend into their habitats and survive.'
  },
  sb90: {
    prompt: 'Polar bears have thick white fur and a thick layer of fat. Which habitat are they adapted to live in?',
    options: [
      'Hot, dry deserts',
      'Cold, snow-covered polar regions',
      'Hot, humid tropical rainforests',
      'Pitch-black deep oceans'
    ],
    answer: 'Cold, snow-covered polar regions',
    explanation: 'Thick fur and body fat trap heat in freezing polar climates, while white fur provides camouflage in the snow.'
  },
  sb91: {
    prompt: 'Which of the following is a shared characteristic of ALL living things (both plants and animals)?',
    options: [
      'They grow, need nutrition, and can reproduce',
      'They can all walk and talk',
      'They are all green in colour',
      'They all need to eat meat'
    ],
    answer: 'They grow, need nutrition, and can reproduce',
    explanation: 'Living things grow, breathe (respire), need food/nutrition, respond to stimuli, and reproduce.'
  },
  sb92: {
    prompt: 'Which of the following is a non-living thing?',
    options: [
      'A rock in a park',
      'An earthworm in soil',
      'A mung bean seedling in a pot',
      'A goldfish in a pond'
    ],
    answer: 'A rock in a park',
    explanation: 'A rock does not grow, breathe, or reproduce, so it is a non-living thing; earthworms, seedlings, and goldfish are all living things.'
  },
  sb93: {
    prompt: 'Every winter, many migratory birds fly to Hong Kong’s Mai Po Nature Reserve. Why do migratory birds migrate?',
    options: [
      'To find a warmer climate and enough food',
      'To go swimming at the beach',
      'Because there is no sky in the north',
      'To run away from the Sun'
    ],
    answer: 'To find a warmer climate and enough food',
    explanation: 'Northern winters are freezing with scarce food, so migratory birds fly south to warmer, food-rich wetlands like Hong Kong to spend the winter.'
  },
  sb94: {
    prompt: 'While bees collect nectar from flowers, what important contribution do they make to plants?',
    options: [
      'They transfer pollen to help plants produce fruits and seeds',
      'They eat all the leaves off the plant',
      'They water the plants',
      'They cut off the flowers'
    ],
    answer: 'They transfer pollen to help plants produce fruits and seeds',
    explanation: 'Pollen sticks to bees’ bodies and gets carried to other flowers, making bees vital pollinators in nature.'
  },
  sb95: {
    prompt: 'What is the right attitude when observing wild animals and plants in a country park?',
    options: [
      'Observe with your eyes and take photos only — do not pick plants or feed wildlife',
      'Pick pretty wild flowers to take home',
      'Share snacks with wild monkeys and wild boars',
      'Catch butterflies in a plastic bottle to take away'
    ],
    answer: 'Observe with your eyes and take photos only — do not pick plants or feed wildlife',
    explanation: 'Caring for nature means not picking plants, not catching animals, and never feeding wildlife, so the ecosystem stays balanced.'
  },

  // ==================== 4. Human Body & Health (sb96 - sb120) ====================
  sb96: {
    prompt: 'Which sense organ do we mainly use to tell whether food is sweet, sour, bitter, or salty?',
    options: ['Ears', 'Tongue', 'Eyes', 'Nose'],
    answer: 'Tongue',
    explanation: 'The tongue has taste buds on its surface that detect sweet, sour, bitter, and salty flavours for our sense of taste.'
  },
  sb97: {
    prompt: 'Our skin can feel heat, cold, pain, and whether a surface is smooth or rough. Which sense is this?',
    options: ['Sight', 'Hearing', 'Smell', 'Touch'],
    answer: 'Touch',
    explanation: 'Skin contains sensory nerve endings that detect pressure, temperature, texture, and pain for our sense of touch.'
  },
  sb98: {
    prompt: 'Which habit helps protect our eyes and prevent short-sightedness (myopia)?',
    options: [
      'Use a tablet for hours in a dark room',
      'Keep reading material about 30 cm away and look at distant objects every 20–30 minutes',
      'Read while lying in bed or inside a bumpy moving vehicle',
      'Rub your eyes frequently'
    ],
    answer: 'Keep reading material about 30 cm away and look at distant objects every 20–30 minutes',
    explanation: 'Keeping a proper reading distance, good lighting, and regular distance-viewing breaks relaxes eye muscles and protects eyesight.'
  },
  sb99: {
    prompt: 'Which behaviour is most likely to damage our sense of hearing?',
    options: [
      'Listening to headphones at very high volume for a long time',
      'Listening to soft, gentle music',
      'Keeping ear canals clean and dry',
      'Covering your ears when walking past a noisy construction site'
    ],
    answer: 'Listening to headphones at very high volume for a long time',
    explanation: 'Prolonged exposure to loud noise or high headphone volume can permanently damage delicate hearing cells in the inner ear.'
  },
  sb100: {
    prompt: 'Which type of teeth sit at the front of the mouth, have flat chisel-like edges, and are mainly used for cutting food?',
    options: ['Incisors', 'Canines', 'Molars', 'Wisdom teeth'],
    answer: 'Incisors',
    explanation: 'Incisors at the front cut and bite food; canines tear food; molars grind and crush food.'
  },
  sb101: {
    prompt: 'Which teeth at the back sides of the mouth have broad surfaces mainly used for grinding food?',
    options: ['Incisors', 'Canines', 'Molars', 'Milk teeth'],
    answer: 'Molars',
    explanation: 'Molars have wide, bumpy biting surfaces designed to chew and grind food thoroughly for easy swallowing and digestion.'
  },
  sb102: {
    prompt: 'During primary school, we lose our milk teeth (baby teeth). What are the new teeth that grow in called?',
    options: ['Permanent teeth', 'False teeth', 'New milk teeth', 'Pointed teeth'],
    answer: 'Permanent teeth',
    explanation: 'Permanent teeth stay with us for life and will not naturally grow back if lost to decay, so we must take good care of them.'
  },
  sb103: {
    prompt: 'Which method is most effective for preventing tooth decay (cavities)?',
    options: [
      'Brush properly morning and night with fluoride toothpaste and cut down on sugary snacks and drinks',
      'Go straight to sleep after drinking sweet soda at bedtime',
      'Only rinse with water without brushing',
      'Never eat vegetables'
    ],
    answer: 'Brush properly morning and night with fluoride toothpaste and cut down on sugary snacks and drinks',
    explanation: 'Mouth bacteria turn sugar into acid that attacks teeth. Brushing twice daily with fluoride toothpaste and limiting sweets best prevents decay.'
  },
  sb104: {
    prompt: 'Besides supporting our body shape and helping us move, what is another important function of the human skeleton?',
    options: [
      'Protect vital internal organs such as the brain, heart, and lungs',
      'Turn food into energy',
      'Produce tears',
      'Absorb sunlight'
    ],
    answer: 'Protect vital internal organs such as the brain, heart, and lungs',
    explanation: 'The skull protects the brain and the ribcage protects the heart and lungs, acting as both a sturdy frame and protective armour.'
  },
  sb105: {
    prompt: 'What do we call the places where two or more bones meet so our body can bend and move flexibly?',
    options: ['Joints', 'Skin', 'Nails', 'Hair'],
    answer: 'Joints',
    explanation: 'Joints at our knees, elbows, and fingers work together with contracting muscles to allow flexible movement.'
  },
  sb106: {
    prompt: 'When we lift our arm or run, which body tissue contracts and pulls on our bones to create movement?',
    options: ['Muscles', 'Teeth', 'Hair', 'Lips'],
    answer: 'Muscles',
    explanation: 'Muscles are attached to bones; they contract and relax to pull bones across joints and produce movement.'
  },
  sb107: {
    prompt: 'According to the Hong Kong Department of Health’s Healthy Eating Food Pyramid, which food group should we eat the MOST of for daily energy?',
    options: [
      'Grains (such as rice, noodles, and bread)',
      'Fat/oil, salt, and sugar',
      'Soft drinks and sweets',
      'Deep-fried snacks'
    ],
    answer: 'Grains (such as rice, noodles, and bread)',
    explanation: 'Grains sit at the bottom of the Healthy Eating Food Pyramid; they are rich in carbohydrates and should form the largest part of our daily diet.'
  },
  sb108: {
    prompt: 'Meat, fish, eggs, and tofu are rich in which nutrient that helps children grow and repair body tissues?',
    options: ['Protein', 'Dietary fibre', 'Table salt', 'Carbonic acid'],
    answer: 'Protein',
    explanation: 'Protein is the main building block for muscles, skin, and body cells, making it essential for growing primary school pupils.'
  },
  sb109: {
    prompt: 'Eating plenty of fresh vegetables and fruits provides which two important substances that boost immunity and prevent constipation?',
    options: [
      'Vitamins and dietary fibre',
      'Large amounts of oil and salt',
      'White sugar and food colouring',
      'Caffeine and alcohol'
    ],
    answer: 'Vitamins and dietary fibre',
    explanation: 'Fruits and vegetables are rich in vitamins, minerals, and dietary fibre, which support healthy bowel movement and immunity.'
  },
  sb110: {
    prompt: 'Milk, cheese, and calcium-fortified soy milk are rich in which mineral that helps build strong bones and teeth?',
    options: ['Calcium', 'Iron rust', 'Plastic', 'Sand grains'],
    answer: 'Calcium',
    explanation: 'Calcium is a key mineral for building strong bones and teeth, especially during childhood growth.'
  },
  sb111: {
    prompt: 'How do our breathing rate and heartbeat change after vigorous exercise?',
    options: [
      'Both breathing and heartbeat become faster',
      'Breathing slows down and heartbeat stops',
      'There is no change at all',
      'Body temperature drops to 0°C'
    ],
    answer: 'Both breathing and heartbeat become faster',
    explanation: 'Active muscles need more oxygen and nutrients, so the lungs breathe faster and the heart pumps blood faster to supply them.'
  },
  sb112: {
    prompt: 'Which organ in the human body works like a tireless pump to circulate blood throughout the whole body?',
    options: ['Heart', 'Stomach', 'Ears', 'Teeth'],
    answer: 'Heart',
    explanation: 'The heart contracts and relaxes rhythmically to pump blood through blood vessels, delivering oxygen and nutrients everywhere.'
  },
  sb113: {
    prompt: 'When we breathe in, air travels through the nose and windpipe into which main breathing organ?',
    options: ['Lungs', 'Stomach', 'Skeleton', 'Small intestine'],
    answer: 'Lungs',
    explanation: 'The lungs are the main organs for gas exchange, taking in oxygen and breathing out carbon dioxide.'
  },
  sb114: {
    prompt: 'To effectively remove germs from our hands, how long should we rub our hands with liquid soap at minimum?',
    options: ['2 seconds', '5 seconds', '20 seconds', '1 second'],
    answer: '20 seconds',
    explanation: 'According to Department of Health guidelines, rubbing all parts of both hands with soap and water for at least 20 seconds effectively removes germs.'
  },
  sb115: {
    prompt: 'When sneezing or coughing, which action best prevents droplets from spreading germs?',
    options: [
      'Cover your mouth and nose with tissue, throw it into a lidded bin, and wash your hands',
      'Sneeze directly towards classmates nearby',
      'Cover with your bare palm and immediately touch door handles',
      'Ignore it completely'
    ],
    answer: 'Cover your mouth and nose with tissue, throw it into a lidded bin, and wash your hands',
    explanation: 'Covering your mouth and nose properly, disposing of used tissue, and washing hands help stop respiratory germs from spreading.'
  },
  sb116: {
    prompt: 'What is the main purpose of doing warm-up exercises before sports?',
    options: [
      'Prepare muscles and joints to reduce the risk of strains or sprains',
      'Use up all your energy immediately',
      'Make your heartbeat stop',
      'Replace drinking water'
    ],
    answer: 'Prepare muscles and joints to reduce the risk of strains or sprains',
    explanation: 'Warming up raises body temperature, loosens joints, and improves blood flow, helping prevent sports injuries.'
  },
  sb117: {
    prompt: 'Why do primary school students need enough sleep every day (about 9 to 11 hours)?',
    options: [
      'It rests the brain, strengthens memory, and supports physical growth',
      'So they can skip breakfast',
      'It stops height from increasing',
      'Only to save electricity'
    ],
    answer: 'It rests the brain, strengthens memory, and supports physical growth',
    explanation: 'During sleep, the body releases growth hormone for development and the brain consolidates what we learned during the day.'
  },
  sb118: {
    prompt: 'Among everyday drinks, which is the healthiest choice to keep our body hydrated without adding extra sugar?',
    options: ['Plain water', 'Soft drinks', 'Bubble tea', 'Sweetened fruit juice'],
    answer: 'Plain water',
    explanation: 'Plain water has no added sugar or additives, making it the healthiest and best drink to replenish body water.'
  },
  sb119: {
    prompt: 'What harmful effect can carrying an overly heavy schoolbag or wearing it on only one shoulder cause?',
    options: [
      'Harm the spine and cause hunchback or shoulder and back pain',
      'Improve eyesight',
      'Make teeth whiter',
      'Help you grow taller'
    ],
    answer: 'Harm the spine and cause hunchback or shoulder and back pain',
    explanation: 'Always use both shoulder straps adjusted properly and keep schoolbag weight under about one-tenth of body weight to protect the spine.'
  },
  sb120: {
    prompt: 'If you have a cold with a fever and runny nose, which action best helps you recover and protects others?',
    options: [
      'Drink plenty of warm water, rest well, see a doctor, and wear a mask',
      'Go play in crowded places without a mask as usual',
      'Eat lots of ice cream and drink iced soda',
      'Stay up late playing video games'
    ],
    answer: 'Drink plenty of warm water, rest well, see a doctor, and wear a mask',
    explanation: 'Rest and fluids help the immune system fight off the virus, while wearing a mask prevents spreading germs to others.'
  },

  // ==================== 5. Energy, Weather & Earth (sb121 - sb150) ====================
  sb121: {
    prompt: 'Which of the following is a renewable energy source that is naturally replenished?',
    options: ['Solar energy', 'Coal', 'Crude oil', 'Natural gas'],
    answer: 'Solar energy',
    explanation: 'Solar, wind, and hydro energy are renewable; coal, crude oil, and natural gas are non-renewable fossil fuels.'
  },
  sb122: {
    prompt: 'Giant wind turbine blades spin to generate electricity using which renewable energy source?',
    options: ['Wind energy', 'Crude oil', 'Nuclear energy', 'Coal'],
    answer: 'Wind energy',
    explanation: 'Moving air (wind) pushes the turbine blades to spin, converting wind energy into clean electrical energy.'
  },
  sb123: {
    prompt: 'What is a major environmental problem caused by burning fossil fuels like coal and oil to generate electricity?',
    options: [
      'Releasing air pollutants and greenhouse gases that worsen climate change',
      'Making sea levels freeze solid',
      'Increasing oxygen in the air',
      'Making trees grow faster'
    ],
    answer: 'Releasing air pollutants and greenhouse gases that worsen climate change',
    explanation: 'Burning fossil fuels emits carbon dioxide and pollutants, causing air pollution and global warming.'
  },
  sb124: {
    prompt: 'Which everyday action is the best way to save energy?',
    options: [
      'Switch off lights and air-conditioning when leaving a room',
      'Set the air-conditioner to the coldest temperature and cover up with a thick quilt',
      'Leave the TV on all day when nobody is watching',
      'Open the fridge door frequently to enjoy the cool air'
    ],
    answer: 'Switch off lights and air-conditioning when leaving a room',
    explanation: 'Turning off lights and appliances when not in use is one of the simplest and most effective energy-saving habits.'
  },
  sb125: {
    prompt: 'In Hong Kong summers, around what temperature does the government recommend setting indoor air-conditioners to stay comfortable and save electricity?',
    options: ['16°C', '25.5°C', '35°C', '10°C'],
    answer: '25.5°C',
    explanation: 'Keeping air-conditioning at about 25.5°C together with a fan saves a large amount of electricity while staying comfortable.'
  },
  sb126: {
    prompt: 'Which example best matches "Reduce" in the environmental 3Rs principle?',
    options: [
      'Bring a reusable shopping bag and water bottle to cut down on disposable plastic',
      'Buy three plastic bags every day',
      'Throw waste paper into the general rubbish bin',
      'Leave the tap running continuously'
    ],
    answer: 'Bring a reusable shopping bag and water bottle to cut down on disposable plastic',
    explanation: 'Cutting down on single-use items at the source is "Reduce", which eases landfill pressure and reduces pollution.'
  },
  sb127: {
    prompt: 'In Hong Kong’s common three-colour recycling bins, what are the blue, yellow, and brown bins for respectively?',
    options: [
      'Waste paper, aluminium cans / metals, and plastics',
      'Glass, food waste, and batteries',
      'Old clothes, wood, and toys',
      'Tissues, food, and foam boxes'
    ],
    answer: 'Waste paper, aluminium cans / metals, and plastics',
    explanation: 'In Hong Kong’s three-colour recycling system: Blue = Paper, Yellow = Metals (aluminium cans), Brown = Plastics.'
  },
  sb128: {
    prompt: 'We see the Sun rise in the east and set in the west each day, creating day and night on Earth. What is the main cause?',
    options: [
      'The Earth rotates continuously on its axis',
      'The Sun revolves around the Earth',
      'The Moon blocks the Sun',
      'Stars push the Sun across the sky'
    ],
    answer: 'The Earth rotates continuously on its axis',
    explanation: 'The Earth rotates from west to east; the side facing the Sun has daytime and the side facing away has night-time.'
  },
  sb129: {
    prompt: 'About how long does it take the Earth to make one complete rotation on its axis?',
    options: ['1 hour', '24 hours (one day)', '30 days', '365 days'],
    answer: '24 hours (one day)',
    explanation: 'One full rotation of the Earth takes about 24 hours, which is the length of one day and night.'
  },
  sb130: {
    prompt: 'About how long does it take the Earth to revolve once around the Sun?',
    options: ['One day', 'One month', 'One year (about 365 days)', 'Ten years'],
    answer: 'One year (about 365 days)',
    explanation: 'The Earth takes about 365 days (one year) to orbit the Sun; combined with Earth’s tilted axis, this creates the four seasons.'
  },
  sb131: {
    prompt: 'In the Solar System, how do the Sun, Earth, and Moon move around one another?',
    options: [
      'The Earth orbits the Sun, and the Moon orbits the Earth',
      'The Sun orbits the Earth, and the Earth orbits the Moon',
      'Both the Sun and the Moon orbit the Earth',
      'All three remain completely still'
    ],
    answer: 'The Earth orbits the Sun, and the Moon orbits the Earth',
    explanation: 'The Sun is a star, the Earth is a planet orbiting the Sun, and the Moon is a natural satellite orbiting the Earth.'
  },
  sb132: {
    prompt: 'At night we see a bright Moon in the sky. Does the Moon produce its own light?',
    options: [
      'Yes, the Moon burns and shines like the Sun',
      'No, the Moon only reflects light from the Sun',
      'Yes, the Moon’s surface is covered with light bulbs',
      'No, the Moon reflects city lights from Earth'
    ],
    answer: 'No, the Moon only reflects light from the Sun',
    explanation: 'The Moon does not give off its own light; moonlight is actually sunlight reflected from the Moon’s surface.'
  },
  sb133: {
    prompt: 'During each lunar month, the Moon changes from new moon to full moon and back. Around which day of the lunar month does a full moon usually appear?',
    options: ['1st day', '7th day', '15th or 16th day', '30th day'],
    answer: '15th or 16th day',
    explanation: 'The Moon takes about one lunar month to orbit the Earth, and a round full moon is usually seen around the 15th or 16th day.'
  },
  sb134: {
    prompt: 'Which of the following celestial bodies is a star that gives off its own light and heat?',
    options: ['The Sun', 'The Earth', 'The Moon', 'Mars'],
    answer: 'The Sun',
    explanation: 'The Sun is the star at the centre of our Solar System that produces its own light and heat; Earth and Mars are planets, and the Moon is a satellite.'
  },
  sb135: {
    prompt: 'Most of the Earth’s surface is covered by what, making it look like a beautiful blue planet from space?',
    options: ['Oceans (water)', 'Deserts', 'Forests', 'City buildings'],
    answer: 'Oceans (water)',
    explanation: 'About 70% of Earth’s surface is covered by oceans and water, giving it its signature blue appearance from space.'
  },
  sb136: {
    prompt: 'On a sunny day, as the Sun moves across the sky, when is our shadow on the playground the SHORTEST?',
    options: [
      'Early morning just after sunrise',
      'At noon when the Sun is highest in the sky',
      'In the evening just before sunset',
      'Its length stays the same all day'
    ],
    answer: 'At noon when the Sun is highest in the sky',
    explanation: 'At noon, the Sun is highest overhead so sunlight shines almost straight down, casting the shortest shadow.'
  },
  sb137: {
    prompt: 'Objects cast shadows in sunlight. What property of light does this demonstrate?',
    options: [
      'Light travels in straight lines and forms a shadow when blocked by an opaque object',
      'Light bends around objects to form shadows',
      'Light only travels downwards',
      'Light is a solid'
    ],
    answer: 'Light travels in straight lines and forms a shadow when blocked by an opaque object',
    explanation: 'Because light travels in straight lines through air, an opaque object blocks the rays and leaves a dark shadow behind it.'
  },
  sb138: {
    prompt: 'Among Hong Kong’s four seasons, which season is the hottest and most humid, with the most typhoons and rainstorms?',
    options: ['Spring', 'Summer', 'Autumn', 'Winter'],
    answer: 'Summer',
    explanation: 'Hong Kong has a subtropical monsoon climate; summer is hot and rainy and is often affected by tropical cyclones (typhoons).'
  },
  sb139: {
    prompt: 'In weather reports, what do "wind direction" and "wind speed" describe?',
    options: [
      'The direction the wind blows from and how fast or strong it blows',
      'The temperature and colour of the wind',
      'The smell and weight of the wind',
      'The timing and amount of rainfall'
    ],
    answer: 'The direction the wind blows from and how fast or strong it blows',
    explanation: 'Wind direction tells us where the wind comes from (e.g. a north wind blows from the north), and wind speed measures how fast the air moves.'
  },
  sb140: {
    prompt: 'Which instrument does a weather station use to measure how much rain falls (rainfall)?',
    options: ['Rain gauge', 'Wind vane', 'Compass', 'Balance scale'],
    answer: 'Rain gauge',
    explanation: 'A rain gauge collects rainwater over a set period and measures rainfall in millimetres (mm).'
  },
  sb141: {
    prompt: 'During a thunderstorm, why do we always see lightning BEFORE we hear thunder?',
    options: [
      'Lightning happens ten seconds earlier than thunder',
      'Light travels much faster than sound',
      'Our ears react one minute slower than our eyes',
      'Thunder comes from underground'
    ],
    answer: 'Light travels much faster than sound',
    explanation: 'Lightning and thunder occur at the same time, but light travels far faster than sound, so we see the flash first and hear thunder afterwards.'
  },
  sb142: {
    prompt: 'When a Thunderstorm Warning is in force while you are outdoors, what is the safest action to take?',
    options: [
      'Shelter under a tall, isolated tree',
      'Go inside a building with lightning protection right away',
      'Keep playing football on an open pitch',
      'Jump into a swimming pool'
    ],
    answer: 'Go inside a building with lightning protection right away',
    explanation: 'Isolated trees, open spaces, and water are very dangerous during lightning. Seek shelter indoors immediately.'
  },
  sb143: {
    prompt: 'When the Hong Kong Observatory issues a Black Rainstorm Warning Signal or Gale or Storm Signal No. 8, what should students do?',
    options: [
      'Stay safely indoors and do not go out or chase storms at the waterfront',
      'Go to the seafront to watch big waves',
      'Go hiking in a country park',
      'Play in a river'
    ],
    answer: 'Stay safely indoors and do not go out or chase storms at the waterfront',
    explanation: 'Severe storms bring strong winds, flooding, fallen trees, and huge waves. Stay indoors and follow Hong Kong Observatory updates.'
  },
  sb144: {
    prompt: 'After rain clears into sunshine, a colourful rainbow sometimes appears in the sky. What does sunlight pass through to form a rainbow?',
    options: [
      'Tiny water droplets suspended in the air',
      'Dust particles',
      'Bird feathers',
      'Tree leaves'
    ],
    answer: 'Tiny water droplets suspended in the air',
    explanation: 'Sunlight refracts and reflects inside tiny water droplets in the air, splitting into the seven colours of the rainbow.'
  },
  sb145: {
    prompt: 'How is wind actually formed?',
    options: [
      'By the movement of air',
      'By big trees shaking themselves',
      'By ocean waves hitting rocks',
      'By clouds bumping into each other'
    ],
    answer: 'By the movement of air',
    explanation: 'Differences in temperature and air pressure cause air to flow from high-pressure areas to low-pressure areas — this moving air is wind.'
  },
  sb146: {
    prompt: 'Although Earth has a lot of water, most of it is salty seawater. What is true about the fresh water humans can drink directly?',
    options: [
      'It makes up only a very small portion, so it is precious and must be conserved',
      'It makes up over 90% and will never run out',
      'All seawater can be drunk directly',
      'Fresh water only exists in winter'
    ],
    answer: 'It makes up only a very small portion, so it is precious and must be conserved',
    explanation: 'Over 97% of Earth’s water is salty seawater. Readily usable fresh water is very limited, so we must save water.'
  },
  sb147: {
    prompt: 'Which daily habit helps us save water?',
    options: [
      'Use a rinsing cup when brushing teeth instead of leaving the tap running',
      'Take a one-hour bath in a bathtub every day',
      'Wash toy cars under a running tap for a long time',
      'Ignore a dripping tap'
    ],
    answer: 'Use a rinsing cup when brushing teeth instead of leaving the tap running',
    explanation: 'Using a cup while brushing teeth, taking shorter showers, and fixing leaky taps promptly are great water-saving habits.'
  },
  sb148: {
    prompt: 'Solar calculators and rooftop solar panels convert sunlight directly into which form of energy?',
    options: ['Electrical energy', 'Wind energy', 'Hydro power', 'Sound energy'],
    answer: 'Electrical energy',
    explanation: 'Solar panels absorb sunlight and convert it directly into clean electrical energy without producing exhaust gases.'
  },
  sb149: {
    prompt: 'When the Hong Kong Observatory issues a Very Hot Weather Warning, why should we drink plenty of water and protect ourselves from the sun outdoors?',
    options: [
      'To prevent heatstroke and sunburn',
      'To prevent frostbite',
      'To make our shadows disappear',
      'Because the Sun is about to set'
    ],
    answer: 'To prevent heatstroke and sunburn',
    explanation: 'High heat and strong UV rays can cause dehydration, heatstroke, and sunburn, so drink water, wear a hat, and rest in the shade.'
  },
  sb150: {
    prompt: 'During which season in Hong Kong do we enjoy the coolest, driest, crisp weather that is ideal for autumn outings and hiking?',
    options: ['Autumn', 'Rainy plum-rain season', 'During a typhoon', 'Midsummer noon'],
    answer: 'Autumn',
    explanation: 'Affected by the northeast monsoon, autumn in Hong Kong has clear skies, lower humidity, and pleasant temperatures ideal for hiking.'
  }
};

export function getLocalizedDailyBank(lang = getLang()) {
  if (lang !== 'en') return DAILY_BANK;
  return DAILY_BANK.map((q) => {
    const en = DAILY_BANK_EN[q.id];
    if (!en) return q;
    return {
      ...q,
      topic: TOPIC_EN_MAP[q.topic] || q.topic,
      ...en
    };
  });
}
