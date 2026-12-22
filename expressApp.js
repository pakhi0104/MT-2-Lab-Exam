import express from "express";
const app = express();
app.use(express.json());

const events = [
  { id: 1, name: "Web Dev Bootcamp", club: "Coding Club", category: "Technical", fee: 200, seatsLeft: 30 },
  { id: 2, name: "Photography Walk", club: "Photo Club", category: "Cultural", fee: 100, seatsLeft: 0 },
  { id: 3, name: "24-Hour Hackathon", club: "Coding Club", category: "Technical", fee: 300, seatsLeft: 12 }
];

const find = (id) => events.find((e) => e.id === Number(id));
const notFound = (res) => res.status(404).json({ message: "Event not found" });

app.get("/", (req, res) => res.send("<h1>Welcome to the College Fest!</h1>"));
app.get("/rules", (req, res) =>
  res.send("<ul><li>Carry your ID card</li><li>Arrive on time</li><li>Fee is non-refundable</li></ul>"));

app.get("/events", (req, res) => res.json(events));
app.get("/events/:id", (req, res) => {
  const event = find(req.params.id);
  if (!event) return notFound(res);
  res.json(event);
});

app.post("/events", (req, res) => {
  const { id, name, club, category, fee, seatsLeft } = req.body || {};
  if ([id, name, club, category, fee, seatsLeft].some((v) => v === undefined || v === ""))
    return res.status(400).json({ message: "All fields are required" });
  if (typeof fee !== "number" || fee <= 0)
    return res.status(400).json({ message: "Fee must be a positive number" });
  if (find(id)) return res.status(409).json({ message: "Id already exists" });

  const event = { id: Number(id), name, club, category, fee, seatsLeft };
  events.push(event);
  res.status(201).json({ message: "Event added successfully", event });
});

app.put("/events/:id", (req, res) => {
  const event = find(req.params.id);
  if (!event) return notFound(res);
  Object.assign(event, req.body, { id: event.id });
  res.json(event);
});

app.delete("/events/:id", (req, res) => {
  const index = events.findIndex((e) => e.id === Number(req.params.id));
  if (index === -1) return notFound(res);
  events.splice(index, 1);
  res.json({ message: "Event deleted" });
});

app.post("/events/:id/register", (req, res) => {
  const event = find(req.params.id);
  if (!event) return notFound(res);
  if (event.seatsLeft <= 0) return res.status(400).json({ message: "No seats left" });
  event.seatsLeft--;
  res.json(event);
});

app.use((req, res) => res.status(404).json({ message: "Route not found" }));
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed")
    return res.status(400).json({ message: "Invalid JSON" });
  res.status(500).json({ message: "Server error" });
});

app.listen(3000, () => console.log("Express Server running at http://localhost:3000"));