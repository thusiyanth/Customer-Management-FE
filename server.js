const express = require('express');
const cors = require('cors');
const app = express();
const port = 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Mock customer data
const customers = [
  {
    id: 1,
    customerName: 'John Doe',
    address1: '123 Main St',
    address2: 'Apt 4B',
    cityId: 1,
    email: 'john.doe@example.com',
    phone: '123-456-7890',
    mobile: '987-654-3210',
    identificationNo: 'ID12345',
    isLegal: true,
    isExistingCus: false
  },
  {
    id: 2,
    customerName: 'Jane Smith',
    address1: '456 Oak Ave',
    address2: 'Unit 7',
    cityId: 1,
    email: 'jane.smith@example.com',
    phone: '555-0102',
    mobile: '555-0102',
    identificationNo: 'ID12346',
    isLegal: true,
    isExistingCus: true
  },
  {
    id: 3,
    customerName: 'Bob Johnson',
    address1: '789 Pine Rd',
    address2: 'Suite 12',
    cityId: 2,
    email: 'bob.johnson@example.com',
    phone: '555-0103',
    mobile: '555-0103',
    identificationNo: 'ID12347',
    isLegal: false,
    isExistingCus: false
  }
];

// Routes
app.get('/api/v1/customers', (req, res) => {
  res.json({
    message: 'SUCCESS : Customer list retrieved successfully',
    status: 'OK',
    data: customers
  });
});

app.get('/api/v1/customers/:id', (req, res) => {
  const customer = customers.find(c => c.id === parseInt(req.params.id));
  if (customer) {
    res.json({
      message: 'SUCCESS : Customer retrieved successfully',
      status: 'OK',
      data: customer
    });
  } else {
    res.status(404).json({ 
      message: 'Customer not found',
      status: 'ERROR'
    });
  }
});

app.post('/api/v1/customers', (req, res) => {
  const newCustomer = {
    id: customers.length + 1,
    ...req.body
  };
  customers.push(newCustomer);
  res.status(201).json({
    message: 'SUCCESS : Customer created successfully',
    status: 'OK',
    data: newCustomer
  });
});

app.put('/api/v1/customers/:id', (req, res) => {
  const index = customers.findIndex(c => c.id === parseInt(req.params.id));
  if (index !== -1) {
    customers[index] = { ...customers[index], ...req.body };
    res.json({
      message: 'SUCCESS : Customer updated successfully',
      status: 'OK',
      data: customers[index]
    });
  } else {
    res.status(404).json({ 
      message: 'Customer not found',
      status: 'ERROR'
    });
  }
});

app.delete('/api/v1/customers/:id', (req, res) => {
  const index = customers.findIndex(c => c.id === parseInt(req.params.id));
  if (index !== -1) {
    customers.splice(index, 1);
    res.json({
      message: 'SUCCESS : Customer deleted successfully',
      status: 'OK'
    });
  } else {
    res.status(404).json({ 
      message: 'Customer not found',
      status: 'ERROR'
    });
  }
});

app.listen(port, () => {
  console.log(`Mock API server running at http://localhost:${port}`);
  console.log(`Available endpoints:`);
  console.log(`  GET    /api/v1/customers`);
  console.log(`  GET    /api/v1/customers/:id`);
  console.log(`  POST   /api/v1/customers`);
  console.log(`  PUT    /api/v1/customers/:id`);
  console.log(`  DELETE /api/v1/customers/:id`);
});
