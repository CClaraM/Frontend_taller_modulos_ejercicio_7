/**
 * Importar modulo contactos
 */
import Libro from "./utilidades.js";

/**
 * Definicion de arreglo de contactos
 */
let libros=[];
let busqueda=null;

/**
 * 
 */
const btnAgregar = document.getElementById("btnAgregar");
const btnConsultar = document.getElementById("btnConsultar");
const btnEliminar = document.getElementById("btnEliminar");

/**
 * Funcion que responde al evento clickAgregar del boton agregar
 * Esta funcion permite agregar un elemento a los contacts
 */
btnAgregar.addEventListener("click",function(){
    if (validarCampos()) {
        let titulo = document.getElementById("txtTitulo").value;
        let autor = document.getElementById("txtAutor").value;
        //let noPaginas = document.getElementById("txtNoPaginas").value;
        let editorial = document.getElementById("txtEditorial").value;
        let idioma = document.getElementById("cbIdioma").value;

        let libro = new Libro(titulo, autor, editorial, idioma);
        libros.push(libro);
        console.log(libro);
        mostrarTablaLibros();    
    }
    
});

btnConsultar.addEventListener("click",function(){
    let titulo = document.getElementById("txtTitulo").value;
    document.getElementById("frmLibros").reset();
    document.getElementById("txtTitulo").value = titulo

    if(titulo!=""){
        busqueda = libros.find(con=>con.titulo===titulo);
        if (busqueda){
            document.getElementById("txtTitulo").value=busqueda.titulo;
            document.getElementById("txtAutor").value=busqueda.autor;
            document.getElementById("txtEditorial").value=busqueda.editorial;
            document.getElementById("cbIdioma").value=busqueda.idioma;
        } else {
            swal.fire("Consultar Libro","No existe el contacto en los registros","warning");
        }
    } else {
        swal.fire("Consultar Libro","Debe ingresar un Titulo para consultar","warning");
    }

});

/**
 * 
 */
btnEliminar.addEventListener("click",function(){
    if(busqueda!=null){
        swal.fire({
            text: `Desea eliminar el contacto ${busqueda.titulo}?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Si, Borrar!"
        }).then((result)=> {
            if(result.isConfirmed){
                document.getElementById("frmLibros").reset();
                const posicion = libros.indexOf(busqueda);
                console.log(posicion);
                //Eliminar
                libros.splice(posicion,1);
                mostrarTablaLibros();
                swal.fire("Deleted!","El contacto fue eliminado.","success");
                busqueda=null;
            }
        });
    } else {
        swal.fire("Eliminar Contacto","Para eliminar un contacto primero se tiene que consultar por nombre","warning");
    }
});

/**
 * Funcion
 */
function mostrarTablaLibros(){
    let listaLibros = document.getElementById("listaLibros");
    listaLibros.innerHTML=""; //Limpiar lista
    libros.forEach(elemento =>{
        /**
         * Creacion de fila de contacto
         */
        let fila = document.createElement("tr");
        /**
         * Creacion de los campos de columna
         */
        let colTitulo = document.createElement("td");
        let colAutor = document.createElement("td");
        let colEditorial = document.createElement("td");
        let colIdioma = document.createElement("td");
        //let colCelular = document.createElement("td");

        /**
         * Asignacion de los campos de columna
         */ 
        colTitulo.textContent = elemento.titulo;
        colAutor.textContent = elemento.autor;
        colEditorial.textContent = elemento.editorial;
        colIdioma.textContent = elemento.idioma;
        //colCelular.textContent = elemento.celular;
        

        /**
         * Adhesion de campos a la fila
         */ 
        fila.appendChild(colTitulo);
        fila.appendChild(colAutor);
        fila.appendChild(colEditorial);
        fila.appendChild(colIdioma);
        //fila.appendChild(colCelular);
         

        /**
         * Adhesion de la fila a lista de contactos
         */
        listaLibros.appendChild(fila);
    });
};

function validarCampos(){
    /**
     * Validor de campos
     */
    if (document.getElementById("txtTitulo").value=="") {
        swal.fire("Error de campos","Debe ingresar un Titulo para agregar un libro","warning");
        return false;
    } else if(document.getElementById("txtAutor").value==""){
        swal.fire("Error de campos","Debe ingresar un Autor para agregar un libro","warning");
        return false;
    } else if(document.getElementById("txtEditorial").value==""){
        swal.fire("Error de campos","Debe ingresar una Editorial para agregar un libro","warning");
        return false;
    } else {
        return true;
    }
}