db.employees.createIndex({email:1})


db.employees.getIndexes()

db.employees.find({},{_id:0,name:1}).sort({name:1})



db.employees.find({},{_id:0,name:1}).collation({locale:"en",strength:2}).sort({name:1})


db.emplyees.aggregrate([
  {$match:{department:"IT"}},
  {$group:{_id:"$department",totalSalary:{$sum:"$salary"},avgSalary:{$avg:"$salary"}}}
])



db.employees.aggregrate(
  [
    {$sort:{name:1}},
  ]
)





