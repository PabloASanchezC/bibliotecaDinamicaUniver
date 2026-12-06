document.addEventListener('DOMContentLoaded', () => {
    const API_URL = 'https://api.bibliouniver.online';
    const formNuevoLibro = document.getElementById('formNuevoLibro');

    if (!formNuevoLibro) return;

    formNuevoLibro.addEventListener('submit', (e) => {
        e.preventDefault();

        const btnSubmit = formNuevoLibro.querySelector('button[type="submit"]');
        if (btnSubmit) {
            btnSubmit.disabled = true;
            btnSubmit.textContent = 'Guardando...';
        }

        const formData = new FormData();
        formData.append('categoria', document.getElementById('categoria').value);
        formData.append('subcategoria', document.getElementById('subcategoria').value);
        formData.append('titulo', document.getElementById('titulo').value);
        formData.append('autor', document.getElementById('autor').value);

        const archivoImagen = document.getElementById('imagen').files[0];
        const archivoLibro = document.getElementById('libro').files[0];

        if (archivoImagen) {
            formData.append('imagen', archivoImagen);
        }
        if (archivoLibro) {
            formData.append('libro', archivoLibro);
        }

        fetch(`${API_URL}/api/collections/libros/records`, {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al comunicarse con el servidor');
            }
            return response.json();
        })
        .then(data => {
            alert(`¡El libro "${data.titulo}" fue guardado en la Base de Datos!`);
            formNuevoLibro.reset();
        })
        .catch(err => {
            console.error('Hubo un error:', err);
            alert('No se pudo guardar el libro. Revisa la consola.');
        })
        .finally(() => {
            if (btnSubmit) {
                btnSubmit.disabled = false;
                btnSubmit.textContent = 'Guardar Libro';
            }
        });
    });
});
});
