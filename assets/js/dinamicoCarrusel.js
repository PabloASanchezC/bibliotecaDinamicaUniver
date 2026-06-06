document.addEventListener('DOMContentLoaded', () => {
    // 1. Definir las variables clave ANTES de hacer el fetch (¡Esto era lo que faltaba!)
    const categoriaActual = document.body.getAttribute('data-categoria');
    const contenedor = document.getElementById('swiper-contenedor-libros');

    // Si por alguna razón no estamos en una página válida, detenemos el script
    if (!categoriaActual || !contenedor) return;

    // 2. Hacer fetch a la API de PocketBase
    fetch('https://rack-edt-subscriptions-technology.trycloudflare.com/api/collections/libros/records')
        .then(response => {
            if (!response.ok) throw new Error("No se pudo conectar a la base de datos");
            return response.json();
        })
        .then(data => {
            // PocketBase guarda los registros dentro de "items"
            const todoElCatalogo = data.items; 
            
            // 3. Filtramos dejando solo la clasificación de esta página
            const librosFiltrados = todoElCatalogo.filter(libro => libro.categoria === categoriaActual);

            if (librosFiltrados.length === 0) {
                contenedor.innerHTML = `<p style="text-align:center; padding: 50px;">No hay documentos disponibles en esta categoría.</p>`;
                return;
            }
            let htmlCards = `<div class="institucional-grid">`;

            // 4. Construimos el carrusel con las rutas dinámicas
            librosFiltrados.forEach(libro => {
                const urlImagen = `https://rack-edt-subscriptions-technology.trycloudflare.com/api/files/libros/${libro.id}/${libro.imagen}`;
                const urlPdf = `https://rack-edt-subscriptions-technology.trycloudflare.com/api/files/libros/${libro.id}/${libro.libro}`;

                htmlCards += `
                    <div class="book-card">
                        <div class="book-info-top">
                            <h3 class="book-title">${libro.titulo}</h3>
                            <p class="book-author">${libro.autor}</p>
                            <span class="book-badge">${libro.subcategoria}</span>
                        </div>
                        
                        <a href="${urlPdf}" target="_blank" class="book-cover-link">
                            <div class="book-cover">
                                <img src="${urlImagen}" alt="${libro.titulo}">
                            </div>
                        </a>
                        
                        <div class="book-info-bottom">
                            <p>Haz clic en la portada para abrir el documento en PDF.</p>
                        </div>
                    </div>
                `;
            });

            htmlCards += `</div>`;
            contenedor.innerHTML = htmlCards;
            
        })
        .catch(error => console.error('Error en el catálogo dinámico:', error));
});
