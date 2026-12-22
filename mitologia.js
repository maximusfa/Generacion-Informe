const fs = require("fs").promises

async function procesarMitologia() {
    try {
        const data = await fs.readFile("mitologia_asturiana.json", "utf8");

        const datos = JSON.parse(data)
        let textoArchivo = "";

        //1.Muestra el titulo del conjunto de datos.
        textoArchivo += `\n----${datos.titulo}----`
        //2.Muestra la región a la que pertenece
        textoArchivo += `\nRegión: ${datos.region}`;
        //3.Indica cuántos seres mitológicos aparecen en el JSON.
        textoArchivo += `\nNúmero de seres mitológicos: ${datos.seres.length}`;
        //4.Muestra el nombre de todos los seres, uno por línea.
        textoArchivo += `\nNombre de todos los seres:`;
        for (const ser of datos.seres) {
            textoArchivo += `\n ->${ser.nombre}`;
        };
        //5.Muestra el nombre y la descripción de cada ser.
        textoArchivo += `\n----Datos de todos los seres----`;
        for (const ser of datos.seres) {
            textoArchivo += `\n ->${ser.nombre}: ${ser.descripcion}`;
        };
        //6.Indica cuántos lugares diferentes aparecen asociados a cada ser.
        textoArchivo += `\n----Lugares de todos los seres----`;
        for (const ser of datos.seres) {
            textoArchivo += `\n ->${ser.nombre}: ${ser.lugares.length}`
        }
        //7.Muestra las características del Cuélebre, separadas por comas.
        for (const ser of datos.seres) {
            if (ser.nombre === "Cuélebre") {
                textoArchivo += `\nCarcaterísticas del ${ser.nombre}: ${ser.caracteristicas.join(", ")}.`;
            }
        }
        //8.Indica qué seres están relacionados con los bosques.
        let arrayBosque = [];
        let arrayCuevas = [];
        for (const ser of datos.seres) {
            if (ser.lugares.includes("Bosques")) {
                arrayBosque.push(ser.nombre);
            }
            if (ser.lugares.includes("Cuevas")) {
                arrayCuevas.push(ser)
            }
        }
        textoArchivo += `\nSeres relacionados con los bosques: ${arrayBosque.join(", ")}.`
        //9.Indica qué seres están relacionados con las cuevas y qué elementos aparecen asociados a sus leyendas.
        textoArchivo += `\nSeres relacionados con cuevas: `
        for (const ser of arrayCuevas) {
            textoArchivo += `\n -${ser.nombre}: ${ser.leyenda.elementos.join(", ")}`;
        }
        //10.¿Cuál es el ser con mayor nivel de peligrosidad? Muestra su nombre y nivel.
        let arrayMayorPeligrosidad = [];
        let mayorPeligrosidad = 0;
        for (const ser of datos.seres) {
            if (ser.peligrosidad > mayorPeligrosidad) {
                mayorPeligrosidad = ser.peligrosidad;
            }
        }
        for (const ser of datos.seres) {
            if (ser.peligrosidad == mayorPeligrosidad) {
                arrayMayorPeligrosidad.push(ser.nombre)
            }
        }
        textoArchivo += `\nLos seres con mayor nivel de peligrosidad son ${arrayMayorPeligrosidad.join(" y ")} con un nivel ${mayorPeligrosidad} de peligrosidad.`;
        //11.¿Cuál es el ser con menor nivel de peligrosidad? Muestra su nombre y nivel.
        let arrayMenorPeligrosidad = [];
        let menorPeligrosidad = mayorPeligrosidad;
        for (const ser of datos.seres) {
            if (ser.peligrosidad < menorPeligrosidad) {
                menorPeligrosidad = ser.peligrosidad;
            }
        }
        for (const ser of datos.seres) {
            if (ser.peligrosidad == menorPeligrosidad) {
                arrayMenorPeligrosidad.push(ser.nombre)
            }
        }
        textoArchivo += `\nEl ser con el menor nivel de peligrosidad es ${arrayMenorPeligrosidad} con un nivel ${menorPeligrosidad} de peligrosidad.`;
        //12.Calcula la peligrosidad media de todos los seres.
        let mediaPeligrosidad = 0;
        for (const ser of datos.seres) {
            mediaPeligrosidad += ser.peligrosidad;
        }
        mediaPeligrosidad /= datos.seres.length;
        textoArchivo += `\nLa media de peligrosidad de todos los seres es: ${mediaPeligrosidad}.`;
        //13.Indica cuántos seres tienen una peligrosidad igual o superior a 4.
        let arrayPeligrosidad4 = [];
        for (const ser of datos.seres) {
            if (ser.peligrosidad >= 4) {
                arrayPeligrosidad4.push(ser);
            }
        }
        textoArchivo += `\nHay un total de ${arrayPeligrosidad4.length} seres con una peligrosidad igual o superior a 4.`;
        //14.Comprueba si existe algún ser que tenga "Tesoro" entre sus características.
        let arrayTesoros = [];
        let arrayRayos = []
        for (const ser of datos.seres) {
            if (ser.leyenda.elementos.includes("Tesoro")) {
                arrayTesoros.push(ser.nombre);
            }
            if (ser.leyenda.elementos.includes("Rayos")) {
                arrayRayos.push(ser.nombre);
            }
        }
        textoArchivo += `\nLos seres con Tesoro entre sus características son; ${arrayTesoros.join(", ")}.`;
        //15.Comprueba si existe algún ser cuya leyenda tenga como elemento "Rayos".
        textoArchivo += `\nEl ser con Rayos entre sus características son; ${arrayRayos}.`;
        //16.
        textoArchivo += `\n----Datos de las leyendas----`;
        for (const ser of datos.seres) {
            textoArchivo += `\n Nombre: ${ser.nombre}\n Leyenda: ${ser.leyenda.titulo}\n Época: ${ser.leyenda.epoca}\n`;
        }
        //17.Indica qué seres tienen una leyenda relacionada con la Noche de San Xuan.
        let arraySanJuan = [];
        for (const ser of datos.seres) {
            if (ser.leyenda.epoca.includes("Noche de San Xuan")) {
                arraySanJuan.push(ser.nombre);
            }
        }
        textoArchivo += `\nLos seres con leyenda relacionada con la Noche de San Xuan son; ${arraySanJuan.join(" y ")}.`;
        //18.Muestra todos los elementos de las leyendas que aparecen en el JSON, evitando repetir un elemento si aparece varias veces.
        let arrayElementos = [];
        for (const ser of datos.seres) {
            for (const elemento of ser.leyenda.elementos) {
                arrayElementos.push(elemento);
            }
        }
        let elementosUnicos = [];
        for (const elemento of arrayElementos) {
            if (!elementosUnicos.includes(elemento)) {
                elementosUnicos.push(elemento);
            }
        }
        textoArchivo += `\nElementos de todas las leyendas: ${elementosUnicos.join(", ")}.`;
        //Parte 4.
        function mostrarDatosSer(nombre) {
            let texto = "";
            for (const ser of datos.seres) {
                if (ser.nombre == nombre) {
                    texto += `---------${ser.nombre}---------`;
                    texto += `\n -Descripción: ${ser.descripcion}`;
                    texto += `\n -Lugares relacionados: ${ser.lugares.join(", ")}.`;
                    texto += `\n -Características: ${ser.caracteristicas.join(", ")}.`;
                    texto += `\n -Nivel de peligrosidad: ${ser.peligrosidad}.`;
                    texto += `\n -${ser.apareceDeNoche ? "Si aparece de noche" : "No aparece de noche"}.`;
                    texto += `\n -Nombre de su leyendad: ${ser.leyenda.titulo}.`;
                    texto += `\n -Época de la leyenda: ${ser.leyenda.epoca}.`
                    texto += `\n -Elementos de la leyenda: ${ser.leyenda.elementos.join(", ")}.`
                }
            }
            return texto;
        }
        textoArchivo += `\n${mostrarDatosSer("Mouro")}\n${mostrarDatosSer("Nuberu")}\n${mostrarDatosSer("Xana")}`;
        await fs.writeFile("informe_mitologia.txt", textoArchivo, "utf8");
        console.log("Archivo creado con exito :)");
    } catch (err) {
        console.error("Error al procesar los datos :(", err)
    }
}
procesarMitologia();

