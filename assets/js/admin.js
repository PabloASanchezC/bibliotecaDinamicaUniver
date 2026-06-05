document.addEventListener('DOMContentLoaded', () => {
    const formNuevoLibro = document.getElementById('formNuevoLibro');

    if (!formNuevoLibro) return;

    formNuevoLibro.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que la página se recargue

        // 1. Crear el objeto FormData para enviar archivos binarios
        const formData = new FormData();

        // 2. Agregar los campos de texto usando los IDs exactos
        formData.append('categoria', document.getElementById('categoria').value);
        formData.append('subcategoria', document.getElementById('subcategoria').value);
        formData.append('titulo', document.getElementById('titulo').value);
        formData.append('autor', document.getElementById('autor').value);

        // 3. Capturar los archivos reales
        const archivoImagen = document.getElementById('imagen').files[0];
        const archivoLibro = document.getElementById('libro').files[0];

        // 4. Agregar los archivos al FormData (si existen)
        if (archivoImagen) {
            formData.append('imagen', archivoImagen);
        }
        if (archivoLibro) {
            formData.append('libro', archivoLibro);
        }

        console.log("Datos preparados para enviar:", formData);
        
        // ... (código donde creas el formData y haces los append) ...

        console.log("Enviando datos a PocketBase...");
        
        // 5. Petición POST a la API de PocketBase
        fetch('https://rack-edt-subscriptions-technology.trycloudflare.com/api/collections/libros/records', { 
            method: 'POST', 
            body: formData
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Error al comunicarse con el servidor");
            }
            return response.json();
        })
        .then(data => {
            alert(`¡El libro "${data.titulo}" fue guardado en la Base de Datos!`);
            formNuevoLibro.reset();
        })
        .catch(err => {
            console.error("Hubo un error:", err);
            alert("No se pudo guardar el libro. Revisa la consola.");
        });

        alert("¡Formulario procesado correctamente en el Frontend!");
        formNuevoLibro.reset();
    });
});