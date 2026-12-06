document.addEventListener('DOMContentLoaded', () => {
    const API_URL = 'https://api.bibliouniver.online';
    const categoriaActual = document.body.getAttribute('data-categoria');
    const contenedor = document.getElementById('swiper-contenedor-libros');

    if (!categoriaActual || !contenedor) return;

    fetch(`${API_URL}/api/collections/libros/records?perPage=500`)
        .then(response => {
            if (!response.ok) throw new Error('No se pudo conectar a la base de datos');
            return response.json();
        })
        .then(data => {
            const todoElCatalogo = data.items;
            const librosFiltrados = todoElCatalogo.filter(libro => libro.categoria === categoriaActual);

            if (librosFiltrados.length === 0) {
                contenedor.innerHTML = `<p style="text-align:center; padding: 50px;">No hay documentos disponibles en esta categoría.</p>`;
                return;
            }

            let htmlCards = `<div class="institucional-grid">`;

            librosFiltrados.forEach(libro => {
                const urlImagen = libro.imagen
                    ? `${API_URL}/api/files/libros/${libro.id}/${libro.imagen}`
                    : '../assets/images/banner.jpeg';
                const urlPdf = `${API_URL}/api/files/libros/${libro.id}/${libro.libro}`;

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
