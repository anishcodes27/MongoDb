//user management

const { application } = require("express")

//switch to admin
db.createUser({
    user:"admin",
    pwd:"admin",
    roles:[{role:"root", db:"admin"}]
})

//mongosh --username admin -authenticationDatabase admin


db.createUser({
    user:"user1",
    pwd:"user1",
    roles:[{role:"read", db:"lpu26a"}]
})


db.createUser({
    user:"user3",
    pwd:"user3",
    roles:[{role:"read", db:"lpu26a"}]
})



//outside lpu26a

//mongosh --username user1 -authenticationDatabase lpu26a

//db.dropUser("user3")


10.10.10.10 - mongodb
10.12.100.1 -nodejs application

mongosh "mongodb://10.10.10.10:27017"

mongosh ",ongodb://admin:admin@"