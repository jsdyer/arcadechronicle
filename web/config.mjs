// Reference edition. Dates below are MAME catalogue years, not release dates.
export const reviewed = '2026-12-18';
export const mame = '0.278';
export const controlNames = {
  stick: 'Joystick', trackball: 'Trackball', dial: 'Spinner / dial', buttons: 'Buttons only',
  wheel: 'Steering wheel', twin: 'Twin sticks / levers', bars: 'Handlebars'
};
export const presets = [
  ['Vertical + trackball', {control:'trackball', screen:'vertical'}],
  ['Four at once', {players:'4'}],
  ['Two hands, two sticks', {control:'twin'}],
  ['Turn a wheel', {control:'wheel'}]
];
export const initial = presets[0][1];

// ID, title, cabinet maker / licensee, control keys, maximum simultaneous players,
// panel description, recognition clue, MAME year, orientation, driver path, line, scan.
const rows = [
  ["atarifb", "Atari Football", "Atari", "trackball", 2, "Two trackballs, one at each end of the table", "White Xs and Os run plays on a scrolling football field. This is the two-player table.", 1978, "horizontal", "atari/atarifb", 796, "Atari_Kee/Football/Football_TM-126_3rd_Printing.pdf"],
  ["invaders", "Space Invaders", "Midway", "buttons", 1, "Left, right and fire buttons", "Rows of aliens drop towards four eroding bunkers. This Midway upright uses buttons for movement.", 1978, "vertical", "midw8080/mw8080bw", 3284, "Bally_Midway/Space_Invaders_Parts_Catalog_(Oct_1978).pdf"],
  ["asteroid", "Asteroids", "Atari", "buttons", 1, "Five buttons including thrust and hyperspace", "The ship turns in place. Thin outlines split into smaller rocks when hit.", 1979, "horizontal", "atari/asteroid", 1334, "Atari_Kee/Asteroids/Asteroids_TM-143_7th_Printing.pdf"],
  ["centiped", "Centipede", "Atari", "trackball", 1, "Mini Trak-Ball and a fire button", "A segmented insect winds through mushrooms. Look for a spider near the bottom. A scorpion can poison mushrooms.", 1980, "vertical", "atari/centiped", 2377, "Atari_Kee/Centipede/Centipede_TM-182_6th_Printing.pdf"],
  ["milliped", "Millipede", "Atari", "trackball", 1, "Midi Trak-Ball and a fire button", "Cans marked DDT explode when hit. Waves of insects can swarm the player.", 1982, "vertical", "atari/centiped", 2389, "Atari_Kee/Millipede/Millipede_TM-217_1st_Printing.pdf"],
  ["defender", "Defender", "Williams", "stick", 1, "Up/down stick with thrust and reverse buttons", "A scanner stretches across the top. The landscape scrolls both ways as you rescue people.", 1980, "horizontal", "midway/williams", 3928, "Williams/Defender_Manual_Later_Series_Setup_Booklet_(16P-3001-103_R-T)_July_1981.pdf"],
  ["bzone", "Battlezone", "Atari", "twin", 1, "Two tank levers with a fire button", "The tank turns as its two tracks move at different speeds. Early cabinets had a viewing hood.", 1980, "horizontal", "atari/bzone", 1011, "Atari_Kee/Battlezone/Battlezone_TM-156_3rd_Printing.pdf"],
  ["missile", "Missile Command", "Atari", "trackball", 1, "Trackball and three base buttons", "Aim a crosshair above six cities. Each button launches from a different missile base.", 1980, "horizontal", "atari/missile", 1404, "Atari_Kee/Missile_Command/Missile_Command_TM-147_3rd_Printing.pdf"],
  ["tempest", "Tempest", "Atari", "dial", 1, "Spinner, fire and Superzapper buttons", "A rotary dial moves you around the rim of a geometric tunnel drawn in coloured lines.", 1980, "vertical", "atari/tempest", 925, "Atari_Kee/Tempest/Tempest_TM-190_2nd_Printing.pdf"],
  ["pacman", "Pac-Man", "Midway", "stick", 1, "Four-way joystick without a separate action button", "The pellet maze keeps the same layout. Fruit appears in the middle and stays put.", 1980, "vertical", "pacman/pacman", 8876, "Bally_Midway/Pac-Man_Parts_and_Operating_Manual_(Dec_1980).pdf"],
  ["mspacman", "Ms. Pac-Man", "Midway", "stick", 1, "Four-way joystick without a separate action button", "There are several distinct mazes. Bonus fruit moves through the corridors.", 1981, "vertical", "pacman/pacman", 8913, "Bally_Midway/MsPac-Man_Parts_and_Operating_Manual_(Jan_82).pdf"],
  ["galaga", "Galaga", "Midway", "stick", 1, "Left/right joystick and a fire button", "Enemies fly into formation. A captured ship can be rescued to give you two fighters side by side.", 1981, "vertical", "namco/galaga", 3530, "Bally_Midway/Galaga_Parts_and_Operating_Manual_(Oct_1981).pdf"],
  ["dkong", "Donkey Kong", "Nintendo", "stick", 1, "Four-way joystick and jump button", "Sloping girders, ladders and rolling barrels. Check the TKG-4 upright parts drawing.", 1981, "vertical", "nintendo/dkong", 3759, "Nintendo/Donkey_Kong_Operation_Manual_(TKG-4-UP).pdf"],
  ["digdug", "Dig Dug", "Atari", "stick", 1, "Four-way joystick and pump control", "Dig tunnels through coloured soil, inflate enemies and drop rocks.", 1982, "vertical", "namco/galaga", 3544, "Atari_Kee/Dig_Dug/Dig_Dug_TM-203_4th_Printing.pdf"],
  ["polepos", "Pole Position", "Atari", "wheel", 1, "Steering wheel, pedal and high/low shifter", "You see the back of a Formula car. A qualifying lap decides where you start the race.", 1982, "horizontal", "namco/polepos", 2535, "Atari_Kee/Pole_Position/Pole_Position_TM-218_7th_Printing.pdf"],
  ["tron", "Tron", "Bally Midway", "stick dial", 1, "Trigger joystick and rotary spinner", "A single panel serves four challenges including light cycles and tanks.", 1982, "vertical", "midway/mcr", 3118, "Bally_Midway/Tron_Parts_and_Operating_Manual_(July_1982).pdf"],
  ["robotron", "Robotron 2084", "Williams", "twin", 1, "Two joysticks without a fire button", "Move with the left stick and fire with the right. Rescue people in a crowded rectangular arena.", 1982, "horizontal", "midway/williams", 3963, "Williams/Robotron_Instruction_Manual_(16P-3005-101)_May_82.pdf"],
  ["joust", "Joust", "Williams", "stick", 2, "Two left/right sticks, each with a flap button", "Two riders can fly at once. Repeated taps keep a mount aloft above lava.", 1982, "horizontal", "midway/williams", 3972, "Williams/Joust_Instruction_Manual_(16P-3006-101)_Oct_1982.pdf"],
  ["ccastles", "Crystal Castles", "Atari", "trackball", 1, "Trackball flanked by jump buttons", "Collect gems on a three-dimensional castle. The jump buttons also start the game.", 1983, "horizontal", "atari/ccastles", 1116, "Atari_Kee/Crystal_Castles/Crystal_Castles_TM-241_2nd_Printing.pdf"],
  ["mario", "Mario Bros.", "Nintendo", "stick", 2, "Two left/right sticks with jump buttons", "Two people can play on the same platforms. A block marked POW sits near the bottom.", 1983, "horizontal", "nintendo/mario", 538, "Nintendo/Mario_Bros_Operation_Manual_(TMA1-UP).pdf"],
  ["marble", "Marble Madness", "Atari Games", "trackball", 2, "Two trackballs side by side", "One or two marbles roll along sloping courses. Each player steers by spinning a ball.", 1984, "horizontal", "atari/atarisy1", 2555, "Atari_Kee/Marble_Madness/Marble_Madness_TM-276_1st_Printing.pdf"],
  ["paperboy", "Paperboy", "Atari Games", "bars", 1, "Bicycle handlebars with throw buttons", "Paper deliveries follow a suburban street. Push or pull the bars to change speed.", 1984, "horizontal", "atari/atarisy2", 3332, "Atari_Kee/Paperboy/Paperboy_TM-275_1st_Printing.pdf"],
  ["gauntlet", "Gauntlet", "Atari Games", "stick", 4, "Four joystick stations with shot and magic buttons", "Four people can enter the same dungeon. Health ticks down even when you stand still.", 1985, "horizontal", "atari/gauntlet", 2098, "Atari_Kee/Gauntlet/Gauntlet_TM-284_1st_Printing.pdf"],
  ["ssprint", "Super Sprint", "Atari Games", "wheel", 3, "Three steering wheels and accelerator pedals", "Up to three drivers share one overhead view of the whole circuit. Wrenches appear on the track.", 1986, "horizontal", "atari/atarisy2", 3344, "Atari_Kee/Super_Sprint/Super_Sprint_TM-290_1st_Printing.pdf"],
  ["arkanoid", "Arkanoid", "Taito", "dial", 1, "Rotary dial and a fire button", "A paddle bounces a ball into rows of bricks. Falling capsules change its abilities.", 1986, "vertical", "taito/arkanoid", 2313, "Manuals_and_Schematics/Arkanoid.pdf"],
  ["tmnt", "Teenage Mutant Ninja Turtles", "Konami", "stick", 4, "Four joysticks with attack and jump buttons", "A scrolling street brawl. On the four-player version your position at the panel determines your character.", 1989, "horizontal", "konami/tmnt", 1738, "Manuals_and_Schematics/Teenage%20Munant%20Ninja%20Turtles.pdf"],
  ["sf2", "Street Fighter II", "Capcom", "stick", 2, "Two joysticks and six action buttons per player", "The World Warrior uses three strengths of punches and kicks. Many machines were converted from another game.", 1991, "horizontal", "capcom/cps1", 14984, "Manuals_and_Schematics/Street%20Fighter%20II.pdf"],
  ["nbajam", "NBA Jam", "Midway", "stick", 4, "Four joysticks, each with three action buttons", "Two-on-two basketball with a turbo control and exaggerated dunks. This is the dedicated four-player layout.", 1993, "horizontal", "midway/midtunit", 1832, "Manuals_and_Schematics/NBA_Jam_Operations_Manual_(16-40023-101-b)_Jan_1993.pdf"],
];

export const cabinets = rows.map(([id,name,maker,keys,players,panel,clue,year,screen,path,line,scan]) => ({
  id,name,maker,controls:keys.split(' '),players,panel,clue,year,screen,path,line,
  manual:'https://arcarc.xmission.com/PDF_Arcade_'+scan+({atarifb:'#page=10',marble:'#page=33'}[id] || ''),
  record:'https://github.com/mamedev/mame/blob/mame'+mame.replace('.','')+'/src/mame/'+path+'.cpp#L'+line
}));
