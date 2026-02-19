db.employees.findOne()       //gives the first entry

//db.employees.find({},{})   

db.employees.find({department:"HR"})  

db.employees.find(
    {department:"HR"},
    {name:1}           //1 means true, means to display just the name, we can also write true instead of one
) 



db.employees.find(
    {department:"HR", salary: 3000},
    {_id:0,name:1,salary:1}           //_id=0 to not display the id
)                                     //if you want the field, write 1, if not then remove , just for id it is 0


db.employees.find(
    {department:"HR", salary: 3000},
    {_id:0,name:1,salary:1}          
)


db.employees.find().limit(3)     //only first 3 documents will be shown

db.employees.find().skip(1)      //skips the first and shows the rest

db.employees.find().limit(3).skip(1)    //skips the first, shows 2nd , 3rd, 4th

db.employees.find().sort({name:1})       //pass single value/argument as an object   //name=1 means it will sort the names in ascending order
db.employees.find().sort({name:-1})      //for descending

db.employees.find().limit(3).skip(1).sort({name:-1})

db.employees.find().count()      //gives the number of entries
