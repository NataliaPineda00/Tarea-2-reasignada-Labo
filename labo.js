        let estudiantes = ["Gisel", "Abby", "Classroom", "Imeri"];

        function mostrarLista() {
            let contenido = "";

            if (estudiantes.length === 0) {
                contenido = "<p>No existen turnos pendientes.</p>";
            } else {

                for (let i = 0; i < estudiantes.length; i++) {
                    contenido += (i + 1) + ". " + estudiantes[i] + "<br>";
                }
            }

            document.getElementById("lista").innerHTML = contenido;
        }

        function agregarFinal() {
            let nombre = document.getElementById("nombre").value.trim();

            if (nombre === "") {
                alert("Debe ingresar un nombre válido.");
                return;
            }

            estudiantes.push(nombre);

            document.getElementById("nombre").value = "";
            mostrarLista();
        }

        function agregarInicio() {
            let nombre = document.getElementById("nombre").value.trim();

            if (nombre === "") {
                alert("Debe ingresar un nombre válido.");
                return;
            }

            estudiantes.unshift(nombre);

            document.getElementById("nombre").value = "";
            mostrarLista();
        }

        function atenderTurno() {

            if (estudiantes.length === 0) {
                alert("No existen turnos pendientes.");
                return;
            }

            let atendido = estudiantes.shift();
            alert("Estudiante atendido: " + atendido);

            mostrarLista();
        }

        function cancelarUltimo() {

            if (estudiantes.length === 0) {
                alert("No existen turnos pendientes.");
                return;
            }

            let eliminado = estudiantes.pop();
            alert("Turno cancelado: " + eliminado);

            mostrarLista();
        }

        function mostrarCantidad() {
            alert("Turnos pendientes: " + estudiantes.length);
        }

        mostrarLista();