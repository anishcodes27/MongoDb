db.employees.find(
  {email:"brian@gmail.com"},
).explain("executionStats")

db.employees.find(
  {email:"brian@gmail.com"},
).explain("executionStats")
