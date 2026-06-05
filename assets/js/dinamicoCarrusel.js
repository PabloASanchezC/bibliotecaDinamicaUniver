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
                contenedor.innerHTML = `<div class="swiper-slide"><p>No hay libros disponibles en esta categoría.</p></div>`;
                return;
            }

            let htmlSlides = "";

            // 4. Construimos el carrusel con las rutas dinámicas
            librosFiltrados.forEach(libro => {
                const urlImagen = `https://rack-edt-subscriptions-technology.trycloudflare.com/api/files/libros/${libro.id}/${libro.imagen}`;
                const urlPdf = `https://rack-edt-subscriptions-technology.trycloudflare.com/api/files/libros/${libro.id}/${libro.libro}`;

                htmlSlides += `
                    <div class="swiper-slide">
                        <div class="icons"> 
                            <a href="../index.html" style="color: inherit;"><i class="fa-solid fa-circle-arrow-left"></i></a>
                        </div>
                        <div class="product-content">
                            <div class="product-txt">
                                <span>${libro.subcategoria}</span>
                                <h3>${libro.titulo}</h3>
                                <p>Autor: ${libro.autor}</p>
                            </div>
                            <div class="product-img">
                                <img src="${urlImagen}" alt="${libro.titulo}">
                            </div>
                        </div>
                        <a href="${urlPdf}" class="btn-swiper" target="_blank">Ver</a>
                    </div>
                `;
            });

            // 5. Inyectamos las tarjetas y encendemos Swiper
            contenedor.innerHTML = htmlSlides;
            inicializarCarrusel();
        })
        .catch(error => console.error('Error en el catálogo dinámico:', error));
});

function inicializarCarrusel() {
    new Swiper(".mySwiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "auto",
        loop: false, // Apagado temporalmente porque tienes pocos libros
        coverflowEffect: {
            depth: 500,
            modifier: 1,
            slideShadows: true,
            rotate: 0,
            stretch: 0
        }
    });
}