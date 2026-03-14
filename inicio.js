class Inicio extends Phaser.Scene{

constructor(){
super("Inicio");
}

preload(){
this.load.image("fondo","fondo.jpg");
this.load.image("bird","bird.png");
this.load.image("pipe","pipe.png");
this.load.image("boton","boton.png"); 

}


create(){

// ACTIVIDAD: ancho y alto
const ancho = this.scale.width;
const alto = this.scale.height;
this.add.image(ancho / 2, alto / 2, "fondo")
.setDisplaySize(ancho, alto);

this.add.text(100,200,"FLIPPY",{
    fontSize:"40px",
    fill:"#ff0000"
});

// ACTIVIDAD: Agregar boton
this.add.text(40,300,"COMIENZA TOCANDO EL BOTON",{
    fontSize:"20px",
    fill:"#4600297c"
});

let boton = this.add.image(ancho / 2, alto * 0.62, "boton")
.setScale(0.3)
.setInteractive();

boton.once("pointerdown",()=>{
            this.scene.start("GameOver");
        });
    }
}