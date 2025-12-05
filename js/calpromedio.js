window.alert("En los siguientes recuadros debera ingresar la cantidad de estudiante que esta consultando y posteriormente ingresar 3 notas por estudiante, en donde la primera nota vale 25%, la segunda nota vale 35% y la tercera nota vale 40%.");
var cantidad=parseFloat(prompt("Ingrese cantidad de estudiantes"));
notascurso=0
for (let i=0;i < cantidad;i++) {
    document.write( )
    var contadoralumno=i+1
    var primeranota=parseFloat(prompt(`Estudiante ${contadoralumno} ingrese nota 1:`));
    var segundanota=parseFloat(prompt(`Estudiante ${contadoralumno} ingrese nota 2:`));
    var terceranota=parseFloat(prompt(`Estudiante ${contadoralumno} ingrese nota 3:`));
    promedioalumno=primeranota*0.25 + segundanota*0.35 + terceranota*0.40;
    notascurso+=promedioalumno
}
promediocurso=notascurso/cantidad

document.write(`El promedio del curso es ${promediocurso}`)
