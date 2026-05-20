@echo off
cd /d "C:\laragon\www\microservice-ecommerce"

start "User Service" cmd /k "cd user-service && node src/app.js"
start "Customer Service" cmd /k "cd customer-service && node src/app.js"
start "Product Service" cmd /k "cd product-service && node src/app.js"
start "Transaction Service" cmd /k "cd transaction-service && node src/app.js"
start "API Gateway" cmd /k "cd api-gateway && node app.js"

echo All services started!