import express from "express";

const app = express();

import employees from "#db/employees";

app.route("/").get((req, res) => {
  res.send("Hello Employees!");
});

app.route("/employees").get((req, res) => {
  res.send(employees);
});

app.route("/employees/:index").get((req, res) => {
  const { index } = req.params;
  const employee = employees[index];
  if (!employee)
    return res.status(404).send("There is no employee with that id");
  res.send(employee);
});

app.get("/employees/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

export default app;
