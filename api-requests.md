# Node.js Assessment API - cURL & Postman Requests


Base URL: `http://localhost:5001`

---

## 1. Upload API


**Postman Setup:**
- **Method:** `POST`
- **URL:** `http://localhost:5001/api/upload`
- **Body:** Select `form-data`, add a key named `file`, change the key type from "Text" to "File", and select `data-sheet.csv` in the value column.

**cURL:**
```bash
curl -X POST http://localhost:5001/api/upload \
  -F "file=@/path/to/your/data-sheet.csv"
```

### Dedicated CSV Upload
A specialized endpoint using streaming for processing heavy CSVs properly.

**Postman Setup:**
- **Method:** `POST`
- **URL:** `http://localhost:5001/api/upload/csv`
- **Body:** Select `form-data`, add a key named `file`, change the key type from "Text" to "File", and select `data-sheet.csv`.

**cURL:**
```bash
curl -X POST http://localhost:5001/api/upload/csv \
  -F "file=@/path/to/your/data-sheet.csv"
```

---

## 2. User CRUD

### Get All Users
```bash
curl -X GET http://localhost:5001/api/users
```

### Get Single User
*(Replace `:id` with an actual User ObjectId from your database)*
```bash
curl -X GET http://localhost:5001/api/users/:id
```

### Create User
**Postman Setup**: Body -> `raw` -> `JSON`
```bash
curl -X POST http://localhost:5001/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "firstname": "John Doe",
    "dob": "1990-01-01",
    "address": "123 Main St",
    "phone": "555-1234",
    "state": "NY",
    "zip": "10001",
    "email": "johndoe@example.com",
    "gender": "Male",
    "userType": "Active Client"
}'
```

### Update User
```bash
curl -X PUT http://localhost:5001/api/users/:id \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "555-9999",
    "state": "CA"
}'
```

### Delete User
```bash
curl -X DELETE http://localhost:5001/api/users/:id
```

---

## 3. Account CRUD

### Get All Accounts
```bash
curl -X GET http://localhost:5001/api/accounts
```

### Get Single Account
```bash
curl -X GET http://localhost:5001/api/accounts/:id
```

### Create Account
**Postman Setup**: Body -> `raw` -> `JSON`
```bash
curl -X POST http://localhost:5001/api/accounts \
  -H "Content-Type: application/json" \
  -d '{
    "accountName": "John Doe Personal Account",
    "accountType": "Personal"
}'
```

### Update Account
```bash
curl -X PUT http://localhost:5001/api/accounts/:id \
  -H "Content-Type: application/json" \
  -d '{
    "accountType": "Commercial"
}'
```

### Delete Account
```bash
curl -X DELETE http://localhost:5001/api/accounts/:id
```

---

## 4. Policy CRUD

### Get All Policies
*This endpoint automatically populates details from the associated User, Agent, Account, LOB, and Carrier collections.*
```bash
curl -X GET http://localhost:5001/api/policies
```

### Get Single Policy
```bash
curl -X GET http://localhost:5001/api/policies/:id
```

### Create Policy
*Note: You must provide valid MongoDB ObjectIds for the references.*
**Postman Setup**: Body -> `raw` -> `JSON`
```bash
curl -X POST http://localhost:5001/api/policies \
  -H "Content-Type: application/json" \
  -d '{
    "policyNumber": "POL-123456789",
    "policyMode": "Annual",
    "policyType": "Single",
    "policyStartDate": "2023-01-01T00:00:00.000Z",
    "policyEndDate": "2024-01-01T00:00:00.000Z",
    "premiumAmount": 1500,
    "premiumAmountWritten": 1500,
    "agentRef": "65f241a8e1b2c3d4e5f6g7h8",
    "userRef": "65f241a8e1b2c3d4e5f6g7h9",
    "accountRef": "65f241a8e1b2c3d4e5f6g7h0",
    "lobRef": "65f241a8e1b2c3d4e5f6g7h1",
    "carrierRef": "65f241a8e1b2c3d4e5f6g7h2"
}'
```

### Update Policy
```bash
curl -X PUT http://localhost:5001/api/policies/:id \
  -H "Content-Type: application/json" \
  -d '{
    "premiumAmount": 1600,
    "policyMode": "Semi-Annual"
}'
```

### Delete Policy
```bash
curl -X DELETE http://localhost:5001/api/policies/:id
```
