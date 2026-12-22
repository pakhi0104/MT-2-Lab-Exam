# College Event Registration Application

MT2 Lab Exam (Set G): a REST API built with Express.js, plus MongoDB queries.

## Requirements
- Node.js
- MongoDB and mongosh
- Postman

## Run Part A
```bash
npm install
node expressApp.js
```
Server: http://localhost:3000

## Endpoints
| Method | Route | Purpose |
|---|---|---|
| GET | / | Welcome message |
| GET | /rules | Event rules |
| GET | /events | View all events |
| GET | /events/:id | View one event |
| POST | /events | Add an event |
| PUT | /events/:id | Update an event |
| DELETE | /events/:id | Delete an event |
| POST | /events/:id/register | Register a student |

## Run Part B
Open `mongosh` and run the queries in `events.mongodb.js` in order.
Run the setup only once.

## Screenshots
See the `screenshots/` folder.