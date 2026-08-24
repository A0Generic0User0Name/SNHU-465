# Travlr Getaways Full Stack Web Application

## Project Overview

Travlr Getaways is a full stack travel web application developed using the MEAN stack: MongoDB, Express, Angular, and Node.js. The project includes a customer-facing website for viewing available travel packages and an Angular single-page application (SPA) for administrative functions. The administrator side allows authorized users to log in and manage trip information through a RESTful API connected to MongoDB.

## Architecture

Throughout this project, I worked with multiple types of frontend development. The customer-facing portion uses Express, HTML, JavaScript, Handlebars templates, and CSS. Express routes requests to controllers, and Handlebars allows information retrieved from the backend to be inserted into HTML templates before the completed page is sent to the browser.

The administrator side uses Angular as a single-page application. Angular is different because much of the interface and application logic runs in the browser. I created reusable components for features such as the trip listing, individual trip cards, adding and editing trips, navigation, and login. The SPA can update information without requiring the browser to completely reload the website after every action.

MongoDB was used for the backend because it is a NoSQL database that works well with the JSON-style data used throughout the application. Trip records can be stored as documents with fields such as the trip code, name, length, start date, resort, price, image, and description. Mongoose was used to define schemas and models and to connect the Node.js and Express application to MongoDB.

## Functionality

JSON and JavaScript are related, but they are not the same thing. JavaScript is a programming language that can contain variables, functions, classes, and application logic. JSON is a data format used to represent and exchange information. In this project, JSON helped connect the frontend and backend. The REST API returned trip information as JSON, which Angular could receive and use to create the trip cards displayed in the administrator application.

I refactored the application several times as the project became more complex. One example was moving from static trip information to data retrieved from MongoDB through the REST API. I also separated functionality into Express routes, controllers, and models instead of keeping everything together. On the Angular side, I used reusable components and services instead of duplicating the same code throughout the application. For example, trip information could be displayed using reusable trip components while the TripData service handled communication with the API.

Reusable UI components make the application easier to maintain and expand. A component can be changed in one location rather than making the same change to multiple pages. Components also separate the user interface into smaller sections that are easier to understand, test, and troubleshoot.

## Testing

Testing the RESTful API helped me understand the relationship between HTTP methods, endpoints, and the database. GET requests were used to retrieve trip information, POST requests were used to create new trips, and PUT requests were used to update existing trips. Endpoints such as `/api/trips` and `/api/trips/:tripCode` determine which resource the client wants to access.

I used Postman to test the API separately from the Angular application. This was useful because I could determine whether a problem was occurring in the backend API or in the frontend. I also used MongoDB Compass to confirm that records were actually being created or changed in the database.

Adding security made testing more complex. I created registration and login endpoints and used Passport and JSON Web Tokens (JWTs) for authentication. After a successful login, the server generates a token that Angular stores in the browser. Protected requests include the token in the Authorization header. I tested protected endpoints in Postman both with and without a valid token. Requests without a valid token returned a 401 Unauthorized response, while requests containing a valid token were allowed to make changes.

The Angular application also uses an HTTP interceptor to automatically include the JWT with authenticated API requests. This allows administrative features such as adding and editing trips to use the secured endpoints. The Add Trip and Edit Trip controls are only available when an administrator is logged in.

## Reflection

This course helped me understand how the individual parts of web development work together to create a complete application. Before working through the project, it was easier to think of the frontend, server, API, and database as separate topics. Building Travlr Getaways showed me how a request can start in the browser, travel through an API and server, interact with a database, and return information that is displayed to the user.

I gained experience with MongoDB, Express, Angular, Node.js, RESTful APIs, Mongoose, Handlebars, JSON, Postman, Git, and GitHub. I also gained experience debugging problems between different layers of an application. During development, I had to troubleshoot routing problems, Angular configuration problems, API communication, database models, CORS, and authentication.

One of the most useful skills I developed was learning how to break a full stack problem into smaller parts. Instead of trying to troubleshoot the entire application at once, I learned to test individual components such as the database connection, API endpoint, Angular service, or authentication token. This makes it easier to identify where a problem is occurring.

The project also gave me practical experience implementing authentication instead of only learning about it conceptually. I created password authentication, JWT generation, protected API endpoints, login and logout functionality, and authenticated requests from Angular. These skills, along with experience developing a complete MEAN stack application, will help make me a more marketable candidate for software development and web development positions.