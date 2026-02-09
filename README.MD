# Coffee Shop Website — Backend API

## Project Overview
This project is a backend API for a Coffee Shop web application.
It provides user authentication, profile management, order management, and integration with an external currency conversion API.

Main features:
* User registration and login with secure authentication
* JWT-based authorization stored in httpOnly cookies
* CRUD operations for user orders
* Integration with an external currency exchange API
* Centralized error handling and validation

The server runs on:
http://localhost:3000


## Authentication & Authorization
User authentication is implemented using JWT.
After successful login, a JWT token is generated and stored in an httpOnly cookie.
Protected routes require a valid token, which is verified by middleware and attached to the request object.
This approach improves security by preventing access to the token via client-side JavaScript.

## API Documentation
Auth Routes (Public):

* POST /api/auth/register
* POST /api/auth/login
* POST /api/auth/logout

User Routes (Private):

* GET /api/users/profile
* PUT /api/users/profile

Orders Routes (Private):

* POST /api/orders
* GET /api/orders
* GET /api/orders/:id
* PUT /api/orders/:id
* DELETE /api/orders/:id

## External API (Private):
* GET /api/currency/convert?from=KZT&to=USD&amount=1000 (requires authentication)

## Error Handling & Validation
Input validation is implemented in controllers.
Appropriate HTTP status codes are returned for different error cases.


