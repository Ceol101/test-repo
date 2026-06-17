CREATE DATABASE mini_grocery_pos;

USE mini_grocery_pos;

CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    category_id INT NOT NULL,
    sku VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,
    image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE transactions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    receipt_number VARCHAR(50) UNIQUE NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE transaction_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    transaction_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (transaction_id) REFERENCES transactions(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO categories (name)
VALUES
('Beverages'),
('Snacks'),
('Biscuits'),
('Instant Noodles'),
('Canned Goods'),
('Personal Care'),
('Household');

SHOW TABLES;

SELECT * FROM categories;

INSERT INTO products (category_id, sku, name, price, stock, image)
VALUES
(1, 'BEV001', 'Coca-Cola 330ml', 25.00, 100, '/images/products/beverages/coca-cola.png'),
(1, 'BEV002', 'Pepsi 330ml', 25.00, 100, '/images/products/beverages/pepsi.png'),
(2, 'SNK001', 'Piattos Cheese', 20.00, 50, '/images/products/snacks/piattos.png');