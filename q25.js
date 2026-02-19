//create folder dbshards
//create folders conf, confr, s1, s1r, s2, s2r
//inside dbshards
//Note: These 6 folders represent servers
//located in 6 different locations or countries

//new terminal

//mongod --configsvr -replSet cf --dbpath "/home/anish/Desktop/dbshards/conf" --port 27018


//new terminal
//mongod --configsvr -replSet cf --dbpath "/home/anish/Desktop/dbshards/confr" --port 27019

//new terminal

//mongosh --port 27018
rs.initiate({
_id:"cf",
members:[
    {_id:0, host: "127.0.0.1:27018"},
    {_id:1, host: "127.0.0.1:27019"},
],
});

rs.config()

rs.status()


//new terminal


//mongod --shardsvr -replSet s1 --dbpath "/home/anish/Desktop/dbshards/s1" --port 27020

//new terminal
//mongod --shardsvr -replSet s1 --dbpath "/home/anish/Desktop/dbshards/s1r" --port 27021


//new terminal

//mongosh --port 27020

rs.initiate({
_id:"s1",
members:[
    {_id:0, host: "127.0.0.1:27020"},
    {_id:1, host: "127.0.0.1:27021"},
],
});

rs.config()

rs.status()

//new terminal

//mongod --shardsvr -replSet s2 --dbpath "/home/anish/Desktop/dbshards/s2" --port 27022

//new terminal
//mongod --shardsvr -replSet s2 --dbpath "/home/anish/Desktop/dbshards/s2r" --port 27023


//new terminal

//mongosh --port 27022


rs.initiate({
_id:"s2",
members:[
    {_id:0, host: "127.0.0.1:27022"},
    {_id:1, host: "127.0.0.1:27023"},
],
});

rs.config()

rs.status()

//new terminal

//mongos --configdb cf/127.0.0.1:27018,127.0.0.1:27019 --port 27050

//new terminal
//mongosh --port 27050 

sh.addShard("s1/127.0.0.1:27020,127.0.0.1:27021")
sh.addShard("s2/127.0.0.1:27022,127.0.0.1:27023")
sh.status()

//use icici
sh.enableSharding("icici")
sh.shardCollection("icici.customers",{_id:1})


sh.getShardedDataDistribution()


//show collections

//db.customers.insertOne({_id:1,name:"customer1"})


//use config
db.settings.updateOne(
    {_id:"chunksize"},
    {$set:{value:1}},
    {upsert:true}
)



for(let i=2;i<=10000;i++){
    db.customers.insertOne({
        _id:i,
        name:"customer"+i
    })
}



