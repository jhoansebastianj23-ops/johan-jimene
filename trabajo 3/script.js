const users = [
  { id: 1, name: "Laura Gómez", email: "laura@email.com", city: "Medellín" },
  { id: 2, name: "Carlos Ruiz", email: "carlos@email.com", city: "Bogotá" },
  { id: 3, name: "Sofía Martínez", email: "sofia@email.com", city: "Cali" },
  { id: 4, name: "Andrés López", email: "andres@email.com", city: "Barranquilla" },
  { id: 5, name: "Valentina Torres", email: "valentina@email.com", city: "Cartagena" }
];

const products = [
  { id: 101, userId: 1, name: "Laptop", price: 3500, status: "Enviado" },
  { id: 102, userId: 1, name: "Mouse Gamer", price: 150, status: "Entregado" },
  { id: 103, userId: 2, name: "Teclado Mecánico", price: 280, status: "En proceso" },
  { id: 104, userId: 3, name: "Monitor 24 pulgadas", price: 900, status: "Entregado" },
  { id: 105, userId: 3, name: "Base Refrigerante", price: 120, status: "Enviado" },
  { id: 106, userId: 4, name: "Audífonos Bluetooth", price: 200, status: "Cancelado" }
];

const searchBtn = document.getElementById("searchBtn");
const resultado = document.getElementById("resultado");

function delay() {
    return Math.floor(Math.random() * 1000) + 1000;
}

function buscarUsuario(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const user = users.find(u => u.id === id);
            user ? resolve(user) : reject("Usuario no encontrado");
        }, delay());
    });
}

function buscarProductos(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const userProducts = products.filter(p => p.userId === userId);
            userProducts.length > 0 ? resolve(userProducts) : reject("No tiene productos");
        }, delay());
    });
}

searchBtn.addEventListener("click", () => {

    const id = parseInt(document.getElementById("userId").value);
    resultado.innerHTML = "";
    searchBtn.disabled = true;

    buscarUsuario(id)
        .then(user => {
            resultado.innerHTML += `
                <div class="section">
                    <h3>Datos del Usuario</h3>
                    <p><strong>Nombre:</strong> ${user.name}</p>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Ciudad:</strong> ${user.city}</p>
                </div>
            `;
            return buscarProductos(user.id);
        })
        .then(userProducts => {

            let productosHTML = `
                <div class="section">
                    <h3>Productos del Usuario</h3>
            `;

            userProducts.forEach(p => {
                productosHTML += `
                    <div class="product">
                        <p><strong>Nombre:</strong> ${p.name}</p>
                        <p><strong>Precio:</strong> $${p.price}</p>
                        <p><strong>Estado:</strong> ${p.status}</p>
                    </div>
                `;
            });

            const ultimo = userProducts[userProducts.length - 1];

            productosHTML += `
                <div class="product last-product">
                    <h4>Última compra registrada</h4>
                    <p><strong>Nombre:</strong> ${ultimo.name}</p>
                    <p><strong>Precio:</strong> $${ultimo.price}</p>
                    <p><strong>Estado:</strong> ${ultimo.status}</p>
                </div>
                </div>
            `;

            resultado.innerHTML += productosHTML;
        })
        .catch(error => {
            resultado.innerHTML = `<p class="error">${error}</p>`;
        })
        .finally(() => {
            searchBtn.disabled = false;
        });
});