/*
First time? Check out the tutorial game:

@title: great escape
@author: 
@tags: []
@addedOn: 2025-00-00
*/

const player = "p"
const wall = "w"
const door = "d" 
const exit = "e"
const faked = "f"
const trash = "t"
const wallc = "c"
const trashcan = "z"
const guard = "g"
const truexit = "x"
const background = "b"
const playerr = "v"

setLegend(
  [ player, bitmap`
................
.........0000...
........000000..
........000000..
........0....0..
........00..00..
.......000000...
......00.0......
.....000.0......
.....0.0.0......
.....0.0.0......
.....0...0......
.....0...0......
....0.0.........
....0.00........
...0...0........` ],
  [ wall, bitmap`
0000000000000000
0000000000000000
000LL00000000000
000LL00000001000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0001000000100000
0000000000000000
000000000000LL00
000000000000LL00
0000000000000000
0000000000000000` ],
  [ door, bitmap`
LLLLLLLLLLLLLLLL
L11111111111111L
L11221111111111L
L11221111111111L
L11111111111111L
L11111111111111L
L11111111111111L
L11111111111111L
L11111111111211L
L11111111112111L
L11111111121111L
L11111111111111L
LLLLLLLLLLLLLLLL
L11111111111111L
LLLLLLLLLLLLL11L
LLLLLLLLLLLLLLLL` ],
  [ exit, bitmap`
LLLLLLLLLLLLLLLL
L11111111111111L
L11211111111221L
L12111111111221L
L11111111111111L
L11111111111111L
L11111111111111L
L11111111111111L
L11111111111111L
L11111111111121L
L11111111111211L
L11111111111111L
LLLLLLLLLLLLLLLL
LLLLLLLLLLLLLLLL
LLLLLLLLLLLLLLLL
LLLLLLLLLLLLLLLL` ],
  [ faked, bitmap`
LLLLLLLLLLLLLLLL
L11111111111111L
L11111111111221L
L11111111111221L
L21211111111111L
L12121111111111L
L11112111111111L
L11111111111111L
L11111111111111L
L11111111111112L
L11111111111221L
L11111111111112L
LLLLLLLLLLLLLLLL
LLLLLLLLLLLLLLLL
LLLLLLLLLLLLLLLL
LLLLLLLLLLLLLLLL` ],
  [ trash, bitmap`
..........D.....
..D......D......
.D..........00..
..D..000..0000..
D...00L0000LL0.D
.D...0LL000L00D.
D...0000000000.D
.D000LLLLLLLD00.
.00LDLLLLLLDLL0.
.0LLLDLLLLLLDLL0
00LLDLLLLLLDLLL0
0LLLLDLLLLLLLLL0
00LLLLLLLLLLLLL0
.00000000000000.
................
................` ],
  [ trashcan, bitmap`
..D........D....
.D...D.000..D...
..D000D0000D00..
.0000D0000000000
.00LLLDLLL33LL0.
..0LLLLLLLL3LL0.
..0LLL0LLL03LL0.
..00LL0LLL0LL00D
...0LL0LLL0LL0D.
.D.0L00LLL0LL0.D
..D0L0LLL0LLL0D.
.D.0L0LLL0LLL0..
..D0L0LLL0LLL0..
...00LLLLLLL00..
....000000000...
................` ],
  [ wallc, bitmap`
1111111111111111
LLLL1LLLLL1LLLLL
LLLL1LLLLL1LLLLL
1111111111111111
L1LLLLL1LLLLL1LL
L1LLLLL1LLLLL1LL
1111111111111111
LLLL1LLLLL1LLLLL
LLLL1LLLLL1LLLLL
1111111111111111
L1LLLLL1LLLLL1LL
L1LLLLL1LLLLL1LL
1111111111111111
LLLL1LLLLL1LLLLL
LLLL1LLLLL1LLLLL
1111111111111111` ],
  [ guard, bitmap`
................
................
.......000......
.....00000000...
....000000000...
...00000000000..
..000000000000..
..0000000000000.
.00000000000000.
.00000000000000.
.00000000000000.
.000000000000000
.000000000000000
.000000000000000
.000000000000000
.000.000.0000.00` ],
  [ truexit, bitmap`
LLLLLLLLLLLLLLLL
L11111111111111L
L11111111121112L
L11111111212121L
L11111111111211L
L21111111112111L
L12121111111111L
L11211111111111L
L11121111111111L
L11211111111112L
L11111111111121L
L11111111111112L
LLLLLLLLLLLLLLLL
LLLLLLLLLLLLL0L0
.LLLLLLLLLLL0L0L
..LLLLLLLLLLLLL0` ],
  [ background, bitmap`
LLL1LLLLL11LLLL1
LLL1LLLL11LLLLL1
LL11LLL11LLLL111
LL1LLLL1LLL1LL1L
L11LLL1LLLLL1L1L
L1LLLL1LLLLL1L1L
1LLLL1LLLLLLL1LL
LLLLL1LLLLLLL1LL
LLLL11LLLLLLL1LL
LLL11LLLLLLL11LL
LLL1LLLLLLLL11LL
LLL1LLLLLLLL1LLL
LLL1LLLLLLLL1LL1
LLL1LLLLLLL11L1L
LL1LLLLLLL11L11L
111LLLLLL11LLLL1` ],
  [ playerr, bitmap`
................
................
................
................
.....000000.....
...0020000200...
..022000000220..
.02220000002220.
.02220000002220.
..022000000220..
...0020000200...
.....000000.....
................
................
................
................` ]
  
  )

let gameOver = false
setSolids([ player, wall, faked, wallc, trashcan, trash  ])
setPushables({ 
  [player]: [ trash, player ],
  [trash]: [ trashcan, trash ],
  [trashcan]: [ trash, trashcan ]
})
let level = 0
const levels = [
  map`
ccccdcccc
w.......w
wz.t...tw
w.....t.w
wz..p..tw
w.t.....w
w.......w
wt...t.zw
ccccfcccc`,
  map`
ccccccccccc
c........tc
d..t......c
c.....z...c
cz..t.....c
c.......t.c
ct........c
c....p...gc
ccccceccccc`,
  map`
ccccccccccc
c.........c
c....t..t.c
cg.......gc
c........zc
c.......p.e
cz.....t..c
d........tc
c..t....t.c
c.......gtc
ccccccccccc`,
  map`
cccccccccccc.
ct.tzc.z...cc
ct..tc.....c.
c.........zd.
c..ccct....c.
c.cct....z.cc
c.tctc..c.cc.
c.cc.t...tcv.
ct.c.c..c.ccc
c.cc.......pf
c.....tz...tc
ccccccccccccc`,
  map`
cccccccccccccc
c.....t......c
fp.......z...d
c..t........tc
cccccccccccccc`,
  map`
.v.....g..g...g..g.v.g.
g.g..v.....g...g.....g.
ccccccccccccccccccccccc
c.....t.......zt...zztc
f.p...z.t..z......z...f
c..t.z......t......t..c
ccccccccccccccccccccxcc
..g..g..vg.g...g..g.v..
g.v...g...g.g..vg...g.g`
]

setBackground( background)

setMap(levels[level])

afterInput(() => {
  if (tilesWith(player, door).length > 0) {
    level++
    if (level >= levels.length) level = levels.length - 1
    setMap(levels[level])
  }

  if (tilesWith(player, exit).length > 0) {
    level--
    if (level < 0) level = 0
    setMap(levels[level])
  }

    const p = getFirst("p")
  const g = getFirst("g")
  if (!p || !g) return

  let oldX = g.x
  let oldY = g.y

  // Try horizontal movement
  if (p.x > g.x) g.x += 1
  else if (p.x < g.x) g.x -= 1
  else if (p.y > g.y) g.y += 1
  else if (p.y < g.y) g.y -= 1

  // If hit wall, revert
  if (tilesWith("g", "w", "z").length > 0) {
    g.x = oldX
    g.y = oldY
  }

  // Check if caught player
  if (tilesWith("p", "g").length > 0) {
    addText("Game Over!", { y: 5, color: color`3` })

  }
})
afterInput(() => {
  if (gameOver) return

  if (tilesWith(player, truexit).length > 0) {
    gameOver = true
    clearText()
    addText("YOU ESCAPED!", { 
      y: 5, 
      color: color`4` 
    })
  }
})

  onInput("d", () => {
  // Move the player one tile to the right
  getFirst(player).x += 1
    if (gameOver) return
})
  onInput("a", () => {
  // Move the player one tile to the left
  getFirst(player).x += -1
    if (gameOver) return
})
  onInput("w", () => {
  // Move the player one tile to the top
  getFirst(player).y += -1
    if (gameOver) return
})
  onInput("s", () => {
  // Move the player the tile to the bottom
  getFirst(player).y += 1
    if (gameOver) return
})
onInput("j", () => {
  const currentLevel = levels[level]; // get the original map of the level

  // make sure the level exists before we load it
  if (currentLevel !== undefined) {
    clearText("");
    setMap(currentLevel);
  }
});