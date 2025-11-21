//  ---------- CONFIGURACIÓN INICIAL ----------
let hitbox1 : Sprite = null
let hitbox2 : Sprite = null
let textSprite2 : TextSprite = null
let textSprite : TextSprite = null
let mySprite : Sprite = null
let patata : Sprite = null
let gallina : Sprite = null
let cabra : Sprite = null
let ou : Sprite = null
let cavall : Sprite = null
let _111 = 0
class SpriteKind {
    static tipus_conversio_2: number
    private ___tipus_conversio_2_is_set: boolean
    private ___tipus_conversio_2: number
    get tipus_conversio_2(): number {
        return this.___tipus_conversio_2_is_set ? this.___tipus_conversio_2 : SpriteKind.tipus_conversio_2
    }
    set tipus_conversio_2(value: number) {
        this.___tipus_conversio_2_is_set = true
        this.___tipus_conversio_2 = value
    }
    
    static Canvi: number
    private ___Canvi_is_set: boolean
    private ___Canvi: number
    get Canvi(): number {
        return this.___Canvi_is_set ? this.___Canvi : SpriteKind.Canvi
    }
    set Canvi(value: number) {
        this.___Canvi_is_set = true
        this.___Canvi = value
    }
    
    static Sortida: number
    private ___Sortida_is_set: boolean
    private ___Sortida: number
    get Sortida(): number {
        return this.___Sortida_is_set ? this.___Sortida : SpriteKind.Sortida
    }
    set Sortida(value: number) {
        this.___Sortida_is_set = true
        this.___Sortida = value
    }
    
    static tipus_conversio_1: number
    private ___tipus_conversio_1_is_set: boolean
    private ___tipus_conversio_1: number
    get tipus_conversio_1(): number {
        return this.___tipus_conversio_1_is_set ? this.___tipus_conversio_1 : SpriteKind.tipus_conversio_1
    }
    set tipus_conversio_1(value: number) {
        this.___tipus_conversio_1_is_set = true
        this.___tipus_conversio_1 = value
    }
    
    public static __initSpriteKind() {
        SpriteKind.tipus_conversio_2 = SpriteKind.create()
        SpriteKind.Canvi = SpriteKind.create()
        SpriteKind.Sortida = SpriteKind.create()
        SpriteKind.tipus_conversio_1 = SpriteKind.create()
    }
    
}

SpriteKind.__initSpriteKind()

//  Sprite jugador per seleccionar amb A
let jugador = sprites.create(img`
    . . . f f . . .
    . f f f f f . .
    f f f 2 f f f .
    f f 2 2 2 f f .
    . f f f f f . .
    . . f f f . . .
    `, SpriteKind.Player)
controller.moveSprite(jugador, 100, 100)
jugador.sayText("press A")
scene.setBackgroundColor(14)
//  Sprite principal del menú
mySprite = sprites.create(assets.image`
    menu scuare
`, SpriteKind.Player)
//  Funciones para crear textos con hitbox
function unitats_string(text: string, x2: number, y2: number) {
    
    textSprite = textsprite.create(text, 14, 6)
    textSprite.setOutline(1, 14)
    textSprite.setPosition(x2, y2)
    textSprite.setMaxFontHeight(10)
    textSprite.setBorder(1, 6, 1)
    hitbox1 = sprites.create(image.create(40, 16), SpriteKind.Text)
    hitbox1.setFlag(SpriteFlag.Invisible, true)
    hitbox1.setPosition(x2, y2)
}

function kg_string(text2: string, x3: number, y3: number) {
    
    textSprite2 = textsprite.create(text2, 14, 6)
    textSprite2.setOutline(1, 14)
    textSprite2.setPosition(x3, y3)
    textSprite2.setMaxFontHeight(10)
    textSprite2.setBorder(1, 6, 1)
    hitbox2 = sprites.create(image.create(40, 16), SpriteKind.Text)
    hitbox2.setFlag(SpriteFlag.Invisible, true)
    hitbox2.setPosition(x3, y3)
}

unitats_string("Unitats", 60, 40)
kg_string("KG", 70, 70)
//  ---------- SPRITE CONTROLADO ----------
let mySprite2 = sprites.create(img`
    ......ffff..............
    ....fff22fff............
    ...fff2222fff...........
    ..fffeeeeeefff...ffff...
    ..ffe222222eef..fcbbdf..
    ..fe2ffffff2ef..fbbbdf..
    ..ffffeeeeffff..fbbbdf..
    .ffefbf44fbfeff.fefff...
    .ffef1f44f1feff.fef.....
    .fee4dddddd4eef.fef.....
    ..feeddddd4eeffefef.....
    ..4fee4444ee4fddfef.....
    ..41f2f2f2ff1eddef......
    ..4eff2f2f2f44ee........
    ..edf445544f............
    ...effffffff............
    .....ff..ff.............
`, SpriteKind.Player)
controller.moveSprite(mySprite2, 100, 100)
mySprite2.sayText("press A")
//  ---------- DETECCIÓN DE CLICK / A ----------
sprites.onOverlap(SpriteKind.Player, SpriteKind.Text, function on_on_overlap(sprite: Sprite, otherSprite: Sprite) {
    if (mySprite.overlapsWith(otherSprite) && otherSprite == hitbox1 && controller.A.isPressed()) {
        game.splash("right click!")
    }
    
    if (otherSprite == hitbox2 && controller.A.isPressed()) {
        game.splash("left click!")
    }
    
})
//  ---------- FUNCIONES DEL MERCADO ----------
function preparar_mercat() {
    
    scene.setBackgroundImage(img`
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff88f888fc6fffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff888fc88ffff888fffffffffffffffffffffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff88888f8888fffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcffffffffffffffffffffffffffffff88ff888888fff8fffffffffffffffffffffffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff888888888fff868ffffffffffffffffffffffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcffffffffffffff8888888ff868ffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcccfcffffffffff88888888888ffffffffffffffffffffffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcccccccccccffffffffff888888fffffffcffffffffffffffffffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcccccccccccccccccccccfffffff88888ffff888fffffffffffffffffffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcccccccccccc77eeeeeeeefff88ffffffffff8fffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcccccccccccc777eeeeeeeeeeffffffffffffffff8ffffffffffffffffffccffffffffffffffffffffffffffff 
     ffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffffccccccccccccccc77777eeeeeeeeeeefffccfffffffffffffffffffffffffffffccffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffcffffffffffffffffffffffffffffcccffcccccccccccccccc777777eeeeeeeeeeeeeeeefffffcfffffffffffffffffffffccfffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffccccccccccccccccccccccccccccc7777777eccccccccccccccccccccccfffffffffffffffffcfffcffffcfffffffffffffffffffffff 
     fffffffffffffffffffffffffffcccffffffffffffffcccccccccccccccccccccccccccccccccc777777777eeeeeeeeeeeeeeeeeeeeeeeeeeeeeffffffffffffcccffffcfffffffffffffffffffffff 
     fffffffffffffffffffffffffcfccccfffffffffccccccccccccccccccccccccccccccccccc7777bb777777eeeeeeeeeeeeeeeeeeeeeeeeeeeeeefffffffffffc7cfccfcffcffffffffffffffffffff 
     ffffffffffffffffffffffffffffcccccfffffffccccccccccccccccccccccccccccccccccc777bbbb77777eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffffffcccccffcfcccfccfffffffffffffffffff 
     fffffffffffffffffffffffcffffffffffffffffccccccccccccccccccccccccccccccccc777777bb77777777eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffffffffffffccfccfffffffffffffffffffffff 
     ffffffffffffffffffffccfffcccfffffffffffccc77eeeeeeeeeeeeeeeeeeeeeeee7e777777777777777777777eeeeeeeeeeeeeeeeeeeeeeee77eeffffffffffff77fffeeeffefffffffffffffffff 
     fffffffffffffffffffcccffc7cffffffffffffccc77e7eeeeeeeeeeeeeeeeeee7ee7e7777777777777777777777eeeeeeeeeeeeeeeeeeeeeee7777ffffffffffffe77ffeeeefffffffffffffffffff 
     ffffffffffffffffffffcffff7ffffffffffffcccc77777eeeeeeeeeeeeeeeeee777777777777777777777777777ee7ee77eeeeeeeeeeeee7e77777effffffffffff77fffcccfffffffffffffffffff 
     fffffffffffffffcffffcfccffffffffffffcccccc777777eee77eeeeeeee777777777777777777777777777777777777777eeeee77eeee77777777eeeffffffffffff77fcfcfffffffffffffffffff 
     fffffffffffffffffccffffffffffffffffccccc77777777777777ee7777777777777777777777777777777777777777777777777777ee777dd7777eeeeffffffffffffffffeeffffffffffffffffff 
     fffffffffffffffffccffffffffffffffffcccccc77777777777777777777777777777777777777777777777777777777777777777777777bddb77eeeeeffffffffffffffffccffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffccccc77777777777777777777777777777777777777777777777777777777777777777777777777b7777eeeeefffffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffffcccccc77777777777777777777777777777777bbbbbbbbbbbbbb777777777777777777777777777777777eeeeeeffcfffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffccccccc7777777777777777777777777777777bddddddddddddddb77777777777777777777777777777777eeeeeeffffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffcccccccc7777777777777777777777777777777bddddddddddddddb777777777777777777777777777777777eeeeeeeffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffcfffffffcccccccccc7777777777777777777777777777777bddddddddddddddb777777777777777777777777777777777eeeeeeeefffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffccccfffccccccccccc7777777777777777777777777777777bddddddddddddddb777777777777777777777777777777777eeeeeeeeefffeeeeeffffffffffffffffffffff 
     fffffffffffffffffffffccccccccccccccccccc7777777777777777777777777777777bddddddddddddddb777777777777777777777777777777777eeeeeeeeeeeeeeeeeefffffffffffffffffffff 
     ffffffffffffffffffffcccccccccceeeeeeee777777777777777777777777777777777bddddddddddddddb777777777777777777777777777777777777eeeeeeeeeeeeeeefffffffffffffffffffff 
     ffffffffffffffffffccccccccccceeeeeeeeee7777777777777bb77777777777777777bddddddddddddddb777777777777777777b77777777777777777eeeeeeeee7eeeeeeeeffffffffffffffffff 
     ffffffffffffffffffcccccccccceeeeeeeeeee777777777777bdde7777777777777777bddddddddddddddb7777777777777777ebdb7777777777777777eeeeeeeebe7eeeeeeeffffffffffffffffff 
     ffffffffffffffffffcccccccccccceeeeee77777777777777bddddb777777777777777bddddddddddddddb7777777777777777bdddb777777777777777ee77eeeee7eeeeeeeeffffffffffffffffff 
     fffffffffffffffffccccccccccccccccccc7777777777777bdddddb777777777777777bddddddddddddddb777777777777777ddddddb777777777777777777eeeeeeeeeeeeeeffffffffffffffffff 
     fffccfffffffffffffccccccccccccccccc7777777777777bdddddddb77777777777777bddddddddddddddb7777777777777ebdddddddb77777777777777777eeeeeeeeeeeeeffffffffffffffcffff 
     cffccff77ffffffffffcccccccccccc77e7777777777777bdddddddddb7777777777777bddddddddddddddb7777777777777bdddddddddb7777777777777777eeeeeeeeeeeeffffffffff77efeeffee 
     effffff7ef7fffffffffeeeeeeeeeee777777777777777bdddddddddddbb77777777777bddddddddddddddb777777777777bdddddddddddb777777777777777eeeeeeeeeeeeffffffff7ff7ffffffcc 
     fffffffcf77fffffffffccccccccccc77777777777777bbddddddddddddbe7777777777bddddddddddddddb7777777777ebdddddddddddddb777777777777777eeeeeeeeeeeffffffffe7feffffffff 
     ffefff7777fff77ffffeeeeeeeeeeee7777777777777bddddddddddddddddb777777777bddddddddddddddb7777777777bdddddddddddddddbe77777777777777eeeeeeeeeefffff7fff7e77fffefff 
     fe7fffe7effffefffffeeeeeee7e7e7777777777777bddddddddddddddddddb77777777ebbbbeeebbbbbeee77777777ebdddddddddddddddddb777777777777777777eeeeeefffff7cffff7cffc7cfc 
     ff7ffff7ffffffffffffccccc77777777777777777bdddddddddddddddddddb777777777eeeeeeeee77eee777777777bdddddddddddddddddddb77777777777777777777eeffffffffffffeffff7fff 
     ffffff777fffffffffffe77777777777777777777bdddddddddddddddddddddbe77777777777777777777777777777bdddddddddddddddddddddb77777777777777777777efffffffffffe77fffffff 
     fe7fff777fffffffffffe777777777777777777777bdddddddddddddddddddb77777777777777777777777777777777bdddddddddddddddddddb7777777777777777777777fffffffffffe77fffeeff 
     f777ef77777fffffffff7777777777777777777777ebdddddddddddddddddb777777777777777777777777777777777ebdddddddddddddddddbe7777777777777777777777effffffff77e77fe777ef 
     f77ffffe777efffffffe777b7777777775577777777ebdddddddddddddddbe7777777777777777777777777777777777ebdddddddddddddddbe777777777777777777777777ffffffcf7777ffff77ff 
     f77fffff777effffffff777777777777755777777777ebbddddddddddddbe777777777777777777777777777777777777ebdddddddddddddbe777777777777777777777777effffff7ee777ffff77ff 
     ff77eee7fff7ffffffffe777777777777757777777777ebdddddddddddb777777777777777777777777777777777777777ebdddddddddddbe7777777777777777777777777ffffffff7fff7e7777efe 
     ffe7e77fff77ffffffffe7777777777777777777777777ebbddddddddb777777777777777777777777777777777777777777bdddddddddbe77777777777777777777777777ffffffff77fff77e77fff 
     fefffe7fff7effffffffc77777777777777777777777777eebddddddbe777777777777777777777777777777777777777777ebdddddddbe777777777777777777777777777ffffffffe7fff7effffef 
     e7fffffffffffffffffcc777777777777777777777777777eedddddbe77777777777777777777777777777777777777777777ebdddddbe777777777777777777777777777777ffffffffffffffffc7f 
     c77ffffffffffffffcccc7777777777777777777777777777ebdddbe7777777777777777777777777777777777777777777777ebdddbe77777777777777777777777777777777ffffffffffffff7777 
     f7777ff7fffffffffcccc77777777777777777777777777777ebdbe777777777777777777777777777777777777777777777777ebdbe777777777777777777777777777777777fffffffff7ffe777ff 
     fe777ffffffffffffccc7777777777777777777777777777777eee77777777777777777777777777777777777777777777777777ebe777777777777777777777777777777777efffffffffeff777eff 
     ff777ffffffffffffeee777777777777777777777777777b777777777777777777777777777777777777777777777777777777777e77777777777777777777777777777777777ffffffffffff777cff 
     ffffffffffffffffccccc777777777777777777777777bddd7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777eefffffffffffffffff 
     fffffffffffffffcccccc7777777777777777777777777dd7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777eeeeffffffffffffffff 
     fffffffffffffffcccccc7777777bbbbbbbbbbbbbbb7777d7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777eeeeffffffffffffffff 
     fffffffffffffffccccccc777777ddddddddddddddd777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777eeeeffffffffffffffff 
     ffffffffffffffcccccccc777777bdddddddddddddde777777777777777777777777777777777777777777777777777777777777777777777777eeeeeeeeeeeee7777777777eeeeefffffffffffffff 
     fffffffffffccccccccccc777777ddddddddddddddd777777777777777777777777777777777777777777777777777777777777777777777777ddddddddddddddde777777777eeeeeeeffffffffffff 
     ffffffffffffcccccccccc777777ddddddddddddddde77777777777777777777777777777777777777777777777777777777777777777777777ddddddddddddddde777777777eeeeeeeffffffffffff 
     fffffffffffcccccccccc7777777ddddddddddddddde7777777777777777777777777777777777777777777777777777777777777777777777eddddddddddddddde7777777777eeeeeeefffffffffff 
     ffffffffffcccccccccc77777777ddddddddddddddde7777777777777777777777777777777777777777777777777777777777777777777777eddddddddddddddde7777777777eeeeeeefffffffffff 
     fffffcccccccccccccc777777777ddddddddddddddde7777777777777777777777777777777777777777777777777777777777777777777777eddddddddddddddde7777777777eeeeeeeeeeeeffffff 
     fffffcccccccccccccc777777777dddddddddddddddb7777777777777777777777777777777777777777777777777777777777777777777777eddddddddddddddde777777777777eeeeeeeeeeefffff 
     fffcccccccccccccccc777777777dddddddddddddddb77777777777777777777777777777777777777777777777777777777777775777777777ddddddddddddddde777777777777eeeeeeeeeeeeefff 
     ffeeeecc7cccccccccc777777777ddddddddddddddde77777777777777777777777777777777777777777777777777777777777754577777777ddddddddddddddde777777777777eeee7b77eeeeffff 
     fcccccccccccccccc77777777777ddddddddddddddde77777777777777777777777777777777777777777777777777777777777775777777777ddddddddddddddde777777777777777ee77eeeeeffff 
     8ccccccccccccccce37777777777ddddddddddddddde7777777777777777777777777777777777777777777777777777777777777777777777eddddddddddddddde7777bb7777777777eeeeeeeefff8 
     8ccccccccccccccebbb777777777bdddddddddddddde7777777777777777777777777777777777777777777777777777777777777777777777eddddddddddddddbe777bbbb777777777eeeeeeeeef88 
     ccccccccccccccc7b3b777777777ddddddddddddddde7777777777777777777777777777777777777777777777777777777777777777777777eddddddddddddddde77773b77777777777eeeeeeeff88 
     cccc66cccccc7777777777777777bbbbbbbbbbbbbbbe7777777777777777777777777777777777777777777777777777777777777777777777eddddddddddddddde7777777777777777ccc6c66cf888 
     6ccc6666666c7777777777777777eeeeeeeeeeeeeee77777777777777777777777777777777777777777777777777777777777777777777777eddddddddddddddde777777777777777e666c666ccc66 
     66cc66666666777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777eddddddddddddddde7b7777777777777e666c666cc666 
     66c6666c666cc777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777beeeeebebbeeeee777777777777777ec66666666c666 
     6666666666ccccc7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777eeeeeeeeeeeeeee7777777777777eeecc66666666666 
     666c66666666cc66c77777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777c6686666666666666 
     666666666666666667777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777e66666666666666666 
     6666666666666666c7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777ec666666666c666666 
     66666c66666666cc777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777cc666666666666666 
     666666666666666cccc777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777eccc6666666666666668 
     666666666666666c666c7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777e66666666666666666666 
     6666666666666666666c7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777e66666666666666866666 
     6668866666666666666c7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777ec6666666666666886666 
     8668666c6666666666cc77777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777c6666666666866686686 
     8666668c666666666cc777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777ec666666666886666688 
     866666866666c66666cc7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777ec6c66666666886666686 
     6666666666666666666c7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777e66666666666666666666 
     666866666666c666666c7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777e86666686666666688666 
     666688888666866666ccc77777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777ec86666666668888886666 
     86668886686666666c666c777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777e6668666666686888886688 
     886688866666666666666c777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777e6666666666666688866688 
     866668866666888668886c777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777e8888668886666688666888 
     88866688866668888888c777777777777777777777777777777777777b7777777777777777777777777777777777777777777777777777777777777777777777777777777e888888886668886668f88 
     fff88888666668888888c77777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777e88868886666688888ffff 
     8ffffff88686f8888666877777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777c6666888f88688ffffffff 
     ffffffff86fffff88f66877777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777f66888fffff86fffffffff 
     ffffff8888ffffffff88877777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777c88fffffff8888ffffffff 
     fffffff888f888ffffffc777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777effffff888888ffffffff 
     fffff8f88fffffffffffcc77777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777effffffff8f88ffffffff 
     ffffcff88fff8fffffffccc7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777effffff88ffffffffffff 
     fffffcffffff88fffffcccc777777777777777777777777777777777777777777777777777dd77777777777777777777777777777777777777777777777777777777777777effffff8fffffffffffff 
     ffffffffffffffffffccccc77777777777777777777777777777777777777777777777777dddd777777777777777777777777777777777777777777777777777777777777eeefffffffffffffffffff 
     fffffffffffffffffcccccc777777777bb77777777777777777777777777777777777777777d77777777777777777777777777777777777777777777777777777777777777eefffffffffffffffffff 
     fffffffffffffffffcccccc77777777bbbb7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777eeeffffffffffffffffff 
     fffffffffffffffffcccccc777777777b77777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777eeeeffffffffffffffffff 
     ffffffffffffffffffcccccee77777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777eefffffffffffffffffff 
     ffffffffffffffffffffcc77777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777fffffffffffffffffffff 
     fffffffffffffffffffffcc777effe777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777ffe77777efffffffffffffffffffff 
     ffffffffffffffffffffffcfffffff77777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777ffffeffcfffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffc7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777effffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffff77777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777efffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffc7777777777777777777777777777777777777777777777777777777777777777777777777bb777777777777777effffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffff77777777777777777777777777777777777777777777777777777777777777777777777bbbb7777777777777efffffffffffffffffffffffffffffffffff 
     fffffffffffffffffccffffffffffffffff777777777777777777777777777777777777777777777777777777777777777777777777bb77777777777777ffffffffffffffffeeffffffffffffffffff 
     fffffffffffffffffccffffffffffffffff777777777777777777777777777777777777777777777777777777777777777777777777ee77777777777777ffffffffffffffff7eefffffffffffffffff 
     ffffffffffffffffffffcfc7ffffffffffff77777777777777777777777777777777777777777777777777777777777777777777777777777777777777efffffffffff77fffcffffcffffffffffffff 
     ffffffffffffffffffffcfffc7ffffffffffff777777777777777777777777777777777777777777777777777777777777777777777777777bbb777effffffffffff7cfffcccfffffffffffffffffff 
     ffffffffffffffffffccccff77ccffffffffffcc777bb77777777777777777777777777777777777777777777777777777777777777777777bbb7e7efffffffffffe77ffeeeefffffffffffffffffff 
     fffffffffffffffffcffcccffc7cffffffffffcc77bb7b777777777777777777777777777777777777777777777777777777777777777777777e7eeeffffffffffe77fffeeeffefffffffffffffffff 
     fffffffffffffffffffffffcffcfffffffffffcc777bb7777777777777777777777777777777777777777777777777777777777777777eeeeeeeeeeefffffffffffcffcffffffffffffffffffffffff 
     fffffffffffffffffffcffccfcffccc77ffffffcccceeeee77777777777777777777777777777777777777777777777777777777777eeeeeeeeeeeeefffffcccccffcfccffcffffffffffffffffffff 
     fffffffffffffffffffcffcffcffcccffffffffccccccccc7eeeeee77777777777777777777777777777777777777777777777777eeeeeeeeeeeeeeffffffffccccfcffcfffffffffffffffffffffff 
     ffffffffffffffffffffffccfffcccfffffffffccccccccccccccccccc77777777777777777777777777777777ee77777e777eeeeeeeeeeeeeeeeeefffffffffcccfffccfffffffffffffffffffffff 
     ffffffffffffffffffffffccfffccffffffffffcccccccccccccccccccccccccc77777777777777777777777eebee77ee7eeeeeeeeeeeeeeeeeeeeefffffffffffcffffcfffffffffffffffffffffff 
     ffffffffffffffffffffffffffffccffffffffffccccccccccccccccccccccccccccc77777777777777777eeebbbeeeeeeeeeeeeeeeeeeeeeeeeeeffffffffffccfffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffcfffffffffffccccccccccccccccccccccccccccccc77ee7e7e777777eeeeebeeeeeeeeeeeeeeeeeeeeeeeccccfffffffffffccffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffcccccffffccffffcccccccccccccccccceeeeeee7eeeeeeeeeeeeeeeeeeeeeeeeeeeeffeeeeeffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffccccfffffffffffffcccffcccccccccccccceeeeeeeeeeeeeeeeeeeeeeeeefffffcfffffffffffffffffffffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcccccccccccccccccccccccccccccccccccccffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcccccccccccccccccccccccccccccfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcccccccccccccccccccccccffffcffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcccccccccccccccccccfcffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccccccccccfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcccccccccccccfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcffcccffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcbcfffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcbbbcffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcbbbbbcfffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcbbcfffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcbffffffff 
     ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff 
     `)
    //  Destruir sprites anteriores de conversión
    sprites.destroyAllSpritesOfKind(SpriteKind.tipus_conversio_1)
    sprites.destroyAllSpritesOfKind(SpriteKind.tipus_conversio_2)
    jugador.setPosition(78, 85)
    //  Crear sprites de productos
    patata = sprites.create(img`
        . . . . . . . . . . . . . . . .
        . . . . . . f f f f . . . . . .
        . . . . f f f 5 5 f f . . . . .
        . . . f f 5 5 5 5 5 f f . . . .
        . . f f 5 5 5 5 5 5 5 f f . . .
        . . f f 5 5 5 5 5 5 5 f f . . .
        . f f 5 5 5 5 5 5 5 5 5 f f . .
        . f f 5 5 5 5 5 5 5 5 5 f f . .
        . f f 5 5 5 5 5 5 5 5 5 f f . .
        . f f 5 5 5 5 5 5 5 5 5 f f . .
        . f f 5 5 5 5 5 5 5 5 5 f f . .
        . f f 5 5 5 5 5 5 5 5 5 f f . .
        . . f f 5 5 5 5 5 5 5 f f . . .
        . . f f 5 5 5 5 5 5 5 f f . . .
        . . . f f 5 5 5 5 5 f f . . . .
        . . . . f f f f f f f . . . . .
    `, SpriteKind.Canvi)
    patata.setPosition(53, 48)
    gallina = sprites.create(img`
        .......................
        .......................
        .............ffff......
        .............f222f.....
        ............ff222ff....
        ...........ff44444ff...
        ...........f4444f4bf...
        .ffff.....ff44422455...
        .fe4f.....f44444225f...
        .f444ffffff4444442ef...
        .f444444444444444fff...
        .f44444444444e4e4f.....
        .ff44e44444444444f.....
        ..f44e44444444444f.....
        ..ff44e4444444444f.....
        ...ff44e44ee44444f.....
        ....ff444444444fff.....
        .....ff4444444ff.......
        ......fff44eeff........
        ........fbeebff........
        ........fbeeeef........
        ........feb4bbf........
        ........fffffff........
        .......................
    `, SpriteKind.Canvi)
    gallina.setPosition(80, 36)
    cabra = sprites.create(img`
        .......................
        .......................
        ............cbbbb......
        ............bbbbbb.....
        ..............bbbcb....
        .............eebddd....
        .............bebdbdb...
        ..............bbdcdd...
        .............bddddddbb.
        .b.........bbd1dbbbbb..
        bbbbbddbbbdddd1dbcbbb..
        .bbbddbbddd1dddde..c...
        ..cddddddddddddde......
        ..bbddd1dddddddbb......
        ..bbdddddddddbbb.......
        ...bddbdddbddbbb.......
        ...bdbebbbeddec........
        ...bbebbbbbdbeb........
        ..bbee.....bee.........
        ..bbeb.....eee.........
        ..bbee.....beeb........
        ...bce.....bbee........
        ...bb..................
        .......................
    `, SpriteKind.Canvi)
    cabra.setPosition(110, 46)
    ou = sprites.create(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . b b b b . . . . . .
        . . . . b b 1 1 1 1 b b . . . .
        . . . . b 1 1 1 1 1 1 b . . . .
        . . . b 1 1 1 1 1 1 1 1 b . . .
        . . . b 1 1 1 1 1 1 1 1 b . . .
        . . b 1 1 1 1 1 1 1 1 1 1 b . .
        . . b 1 1 1 1 1 1 1 1 1 1 b . .
        . . b 1 1 1 1 1 1 1 1 1 1 b . .
        . . c 1 1 1 1 1 1 1 1 1 1 c . .
        . . c 1 1 1 1 1 1 1 1 1 1 c . .
        . . c b 1 1 1 1 1 1 1 1 b c . .
        . . . c 1 1 1 1 1 1 1 1 c . . .
        . . . . c b 1 1 1 1 b c . . . .
        . . . . . c c c c c c . . . . .
    `, SpriteKind.Canvi)
    ou.setPosition(36, 75)
    cavall = sprites.create(img`
        .......................
        .................b.....
        ................cfcd...
        ...............cfffb...
        .............bcfcccc...
        .............cffceeb...
        ............bfffceeeb..
        ...........bfffefcecc..
        .....bcbbbbcffeef..cb..
        ..bceeeeeeeefceee......
        .cffeeeeeeeeeeecc......
        .cffeeeeeeeeeeecc......
        .cffeeeeeeeeeeecc......
        .cffeeefceeceeccb......
        .cffeecffcffcefc.......
        .cfceeffb...ecfe.......
        .cfceccc....eefb.......
        .cfccbfb....ecfb.......
        .ccebdc.....ebfb.......
        .b.bbdc.....cbcb.......
        ...bbdcb....edcb.......
        ...bedbf....ebcb.......
        ....cb.bb...bcbc.......
        .......................
    `, SpriteKind.Canvi)
    cavall.setPosition(131, 64)
    mySprite = sprites.create(img`
        . . . . f f f f f . . . . . . .
        . . . f e e e e e f . . . . . .
        . . f d d d d e e e f . . . . .
        . c d f d d f d e e f f . . . .
        . c d f d d f d e e d d f . . .
        c d e e d d d d e e b d c . . .
        c d d d d c d d e e b d c . f f
        c c c c c d d d e e f c . f e f
        . f d d d d d e e f f . . f e f
        . . f f f f f e e e e f . f e f
        . . . . f e e e e e e e f f e f
        . . . f e f f e f e e e e f f .
        . . . f e f f e f e e e e f . .
        . . . f d b f d b f f e f . . .
        . . . f d d c d d b b d f . . .
        . . . . f f f f f f f f f . . .
    `, SpriteKind.Sortida)
    mySprite.setPosition(116, 102)
    mySprite.sayText("Sortir?")
}

//  ---------- EJECUTAR EL MERCADO ----------
preparar_mercat()
