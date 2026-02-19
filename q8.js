use('companyDB')

db.employees.insertMany([
  { name: "Anish", department: "IT", salary: 5000, age: 22 },
  { name: "Ravi", department: "HR", salary: 3500, age: 25 },
  { name: "Neha", department: "IT", salary: 6000, age: 24 },
  { name: "Amit", department: "Sales", salary: 4000, age: 28 },
  { name: "Pooja", department: "IT", salary: 4500, age: 23 }
])

db.employees.find()


//create a new field skills and add python as array

db.employees.updateMany(
  {},
  {$push:{skills:"Java"}}
)


db.employees.updateOne(
  {email:"cathy@gmail.com"},
  {$push:{skills:".NET"}}
)

db.employees.updateOne(
  {email:"cathy@gmail.com"},
  {$pop:{skills:1}}
)


db.employees.updateOne(
{email:"cathy@gmail.com"},
{$adddToSet:{skills:"Java"}}

)

db.employees.updateOne(
{email:"cathy@gmail.com"},
{$pull:{skills:"Java"}}

)







