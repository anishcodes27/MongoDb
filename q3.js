db.employees.insertOne({
  name: "John Smith",
  email: "john@gmail.com",
  department: "IT",
  salary: 1456,
  location: ["FL", "OH"],
  date: Date()
});


show collections  //(to get all the collections)
db.employees.find()   //(to get the data)



// db.employees.insertMany([{},{},{}])

db.employees.insertMany([{
  name: "Lakshay",
  email: "lakshay@gmail.com",
  department: "HR",
  salary: 2456,
  location: ["FL", "TX"],
  date: Date()
},

{
  name: "Rita",
  email: "rita@gmail.com",
  department: "IT",
  salary: 3456,
  location: ["AZ", "TX"],
  date: Date()
},

{
  name: "Cathy",
  email: "cathy@gmail.com",
  department: "HR",
  salary: 4456,
  location: ["FL", "TX"],
  date: Date()
}])


