
db.createCollection("orders")

db.orders.insertOne({
    empid:ObjectId('6980892c83b14be4f88ce5b0'),
    product:"Laptop",
    orderValue:21000
})

// db.orders.insertOne({
//     empid:ObjectId('6983083041f76d7523628ca5'),
//     product:"Mouse",
//     orderValue:800
// })
// display the orders
db.orders.find()





db.orders.aggregate([
    {$project:{
        _id:0,
        empid:1,
        orderValue:1
    }
    }
])


db.orders.aggregate([
    {
     $lookup:{
          from:"employees",
          localField:"empid",
          foreignField:"_id",
          as:"users"
        }
    }
])



db.employees.aggregate(
    [
        {
            $lookup:{
                from:"orders",
                localField:"_id",
                foreignField:"empid",
                as:"orders"
            }
        },
        {$unwind:"$orders"}
    ]
)




db.employees.aggregate(
    [
        {$lookup:{
            from:"orders",
            let:{uid:"$_id"},
            pipeline:[{
                $match:{
                    $expr:{$eq:["$empid","$$uid"]}
                }
            }],
            as:"orders"
        }},
        {$project: {
            name:1,
            product:"$orders.product",
            orderValue:"$orders.orderValue"
        }}
    ]
)












