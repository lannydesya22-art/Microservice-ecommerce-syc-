require('dotenv').config({ path: __dirname + '/.env' });
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const SERVICES = {
    users: process.env.USER_SERVICE_URL || 'http://localhost:3001',
    customers: process.env.CUSTOMER_SERVICE_URL || 'http://localhost:3002',
    products: process.env.PRODUCT_SERVICE_URL || 'http://localhost:3003',
    transactions: process.env.TRANSACTION_SERVICE_URL || 'http://localhost:3004'
};

const proxy = (serviceName) => async (req, res) => {
    try {
        const url = `${SERVICES[serviceName]}${req.originalUrl}`;
        console.log(`[${req.method}] ${url}`);
        
        const response = await axios({
            method: req.method,
            url: url,
            data: req.body,
            headers: {
                'Content-Type': 'application/json'
            },
            timeout: 10000
        });
        
        res.status(response.status).json(response.data);
    } catch (error) {
        console.error(`Proxy error for ${serviceName}:`, error.message);
        res.status(error.response?.status || 500).json({
            message: error.response?.data?.message || 'Service error',
            error: error.message
        });
    }
};

app.use('/api/users', proxy('users'));
app.use('/api/customers', proxy('customers'));
app.use('/api/products', proxy('products'));
app.use('/api/transactions', proxy('transactions'));

app.get('/', (req, res) => {
    res.json({
        message: 'API Gateway Running',
        services: SERVICES
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
    console.log(`User Service: ${SERVICES.users}`);
    console.log(`Customer Service: ${SERVICES.customers}`);
    console.log(`Product Service: ${SERVICES.products}`);
    console.log(`Transaction Service: ${SERVICES.transactions}`);
}); 