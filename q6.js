db.employees.find(
    {department:"HR"}
)

db.employees.find(
    {department:"HR", salary:{$gt:3000}}    
)


db.employees.find(
    {$and:[{department:"HR"}, {salary:{$gt:3000}}]}    //$and = ALL conditions must be true at the same time
)
 

db.employees.find(
    {$or:[{department:"HR"}, {salary:{$gt:3000}}]}
)


 