//create forlder mongo_replica
//create folders usa, uk, india
//inside mongo-replica folder

//write in command promt:-
//mongod -replSet rs1 --dbpath "/home/anish/Desktop/mongo_replica/usa" --port 27018
//mongod -replSet rs1 --dbpath "/home/anish/Desktop/mongo_replica/uk" --port 27019
//mongod -replSet rs1 --dbpath "/home/anish/Desktop/mongo_replica/india" --port 27020


//mongosh --port 27018



rs.initiate({
    _id:"rs1",
    members:[
        {_id:0,host:"127.0.0.1:27018"},
        {_id:1,host:"127.0.0.1:27019"},
        {_id:2,host:"127.0.0.1:27020"}
    ]
})


rs.config()

rs.status()


//in new terminal

//mongosh "mongodb://127.0.0.1:27018,127.0.0.1:27019,127.0.0.1:27020/?replicaSet=rs1"


//use mydatabse

//db.users.insertOne({name:"Sumanth",age:21})


//in new terminal

//mongosh --port 27018

// use mydatabase

// db.users.find()



//in new terminal
//mongosh --port 27019
//db.getMongo(),setReadPref("secondary")


//in new terminal
//mongosh --port 27020
//db.getMongo(),setReadPref("secondary")
//use mydatabse
//db.users.find()