export default class Libro{
        /**
         *  Constructor de clase
         * @param {string} titulo 
         * @param {string} autor 
         *  
         * @param {string} editorial 
         * @param {string} idioma 
         */
    constructor(titulo, autor, editorial, idioma){
        this.titulo = titulo;
        this.autor = autor;
        //this.numero_paginas = numero_paginas;
        this.editorial = editorial;
        this.idioma = idioma;
    }

        /**
         * Metodo utilizado para actualizar los datos del contacto
         * @param {string} titulo 
         * @param {string} autor 
         *  
         * @param {string} editorial 
         * @param {string} idioma 
         */
    upgradeContacto(titulo, autor, editorial, idioma){
        this.titulo = titulo;
        this.autor = autor;
        //this.numero_paginas = numero_paginas;
        this.editorial = editorial;
        this.idioma = idioma;
    }

}