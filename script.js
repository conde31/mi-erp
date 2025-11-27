// Array en memoria para almacenar los productos
let products = [];

// Elementos del DOM
const productForm = document.getElementById('productForm');
const productsBody = document.getElementById('productsBody');
const searchInput = document.getElementById('searchInput');

// Función para validar producto antes de agregar
function validateProduct(code, name, price, stock) {
    if (!code || !name || !price || !stock) {
        alert('❌ Todos los campos son obligatorios');
        return false;
    }
    
    if (price <= 0) {
        alert('❌ El precio debe ser mayor a 0');
        return false;
    }
    
    if (stock < 0) {
        alert('❌ El stock no puede ser negativo');
        return false;
    }
    
    // Verificar si el código ya existe
    const existingProduct = products.find(p => p.code === code);
    if (existingProduct) {
        alert('❌ Ya existe un producto con ese código');
        return false;
    }
    
    return true;
}

// Agregar producto
productForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const code = document.getElementById('productCode').value;
    const name = document.getElementById('productName').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const stock = parseInt(document.getElementById('productStock').value);
    
    // Validar antes de agregar
    if (!validateProduct(code, name, price, stock)) {
        return;
    }
    
    const newProduct = {
        id: Date.now(),
        code: code,
        name: name,
        price: price,
        stock: stock
    };
    
    products.push(newProduct);
    renderProducts();
    productForm.reset();
    
    alert(`✅ Producto "${newProduct.name}" agregado correctamente!`);
});

// Renderizar productos en la tabla
function renderProducts(filteredProducts = products) {
    productsBody.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productsBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; color: #666; padding: 40px;">
                    No hay productos registrados
                </td>
            </tr>
        `;
        return;
    }
    
    filteredProducts.forEach(product => {
        const totalValue = product.price * product.stock;
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${product.code}</td>
            <td>${product.name}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td>${product.stock}</td>
            <td>$${totalValue.toFixed(2)}</td>
            <td>
                <button class="btn-edit" onclick="editProduct(${product.id})">Editar</button>
                <button class="btn-delete" onclick="deleteProduct(${product.id})">Eliminar</button>
            </td>
        `;
        
        productsBody.appendChild(row);
    });
}

// Buscar productos
searchInput.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) || 
        product.code.toLowerCase().includes(searchTerm)
    );
    renderProducts(filteredProducts);
});

// Eliminar producto
function deleteProduct(id) {
    const product = products.find(p => p.id === id);
    if (product && confirm(`¿Estás seguro de eliminar el producto "${product.name}"?`)) {
        products = products.filter(product => product.id !== id);
        renderProducts();
        alert('✅ Producto eliminado correctamente');
    }
}

// Editar producto
function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        // Llenar el formulario con los datos del producto
        document.getElementById('productCode').value = product.code;
        document.getElementById('productName').value = product.name;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productStock').value = product.stock;
        
        // Eliminar el producto viejo del array
        products = products.filter(p => p.id !== id);
        renderProducts();
        
        alert(`Editando producto: ${product.name}`);
    }
}

// Inicializar - tabla vacía al cargar la página
window.addEventListener('load', function() {
    renderProducts();
});