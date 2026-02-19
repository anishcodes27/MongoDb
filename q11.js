db.employees.aggregate(
    [
        {$match:{department:"IT"}},
        {$project:{name:1,email:1}},
        {$sort:{name:-1}},
        {$limit:3},
        {$skip:1}    
    ]
)



db.employees.aggregate(
    [
        {$group:{_id:"$department",total:{$sum:"$salary"}}},
        {$sort:{total:-1}},
        {$limit:3}

    ]
)


-

db.employees.aggregate(
    [
        {
            $group:{
                _id:"$department",
                Total:{$sum:"$salary"},
                Average:{$avg:"$salary"},
                Highest:{$max:"$salary"},
                Lowest:{$min:"$salary"},
                
            }
        },
    ]
);



db.employees.aggregate([
    {
        
        $project:{
            _id:0,
            name:1,
            salary:1,
            annualSal:{$multiply:[12,"$salary"]}
        }
    }
]
);






