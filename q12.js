db.employees.find(
    {},
    {name:1,dept:1}
)


db.employees.find(
    {},
    {name:1,dept:"$department"}
)



db.users.insertOne(
    {
        name:"Harshit",
        age:20,
        address:{addr1:"20 vedian city",city:"Jamshedpur",state:"Jharkhand"}
    }
)



db.users.find(
    {},
    {
        name:1,
        age:1,
        "address.city":1
    },
)



db.users.find(
    {},
    {
        name:1,
        age:1,
        city:"$address.city",
        state:"$address.state",
    }
)


db.users.updateOne(
    {name:"Harshit","address.city":"Jamshedpur"},
    {$set:{name:"Samarth"}}
)



//add skills array for all users and populate java,python

db.users.updateMany(
    {},
    {$set:{skills:["JAVA","Python"] }}
)


db.users.find(
    {},
    {
        name:1,
        skills:1,
    }
)


db.users.updateOne(
    {name:"Harshit"},
    {$push:{skills:".net"}}
)


db.users.aggregate(
    [
    {$project:{
        name:1,
        skills:1,

    }},
    {$unwind:"$skills"}
]
)





