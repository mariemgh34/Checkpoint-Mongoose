const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
mongoose.connect(process.env.MONGODB_URI).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB', err);
})
const personSchema = new mongoose.Schema({
    name: {
        type: String,required: true},
    age: {
        type: Number},
    favoriteFoods: [String]
});
const Person = mongoose.model('Persons', personSchema);
const createNewPerson = ()=>{
    const newPerson = new Person({
    name: "Mariem",
    age: 20,
    favoriteFoods: ["Pasta","Pizza"]
});
newPerson.save().then((person)=>{console.log(person)}).catch((err)=>{console.error(err)});

}
const createNewPersonWithCreate = ()=>{
    Person.create({
        name: "Mariemm2",
        age: 20,
        favoriteFoods: ["Pasta"]
    }).then((person)=>{console.log(person)}).catch((err)=>{console.error(err)});

}

createNewPersonWithCreate();
// model.find() to Search the Database
Person.find({name: "Mariem"}).then((persons)=>{console.log("Find person with the name Mariem",persons)}).catch((err)=>{console.error(err)});
// model.findOne() to Return a Single Matching Document from the Database
Person.findOne({favoriteFoods: "Pasta"}).then((person)=>{console.log("Find person with favorite food Pasta",person)}).catch((err)=>{console.error(err)});
// model.findById() to Search the Database By _id
Person.findById("6b06f38c6e59df7343e996b0").then((person)=>{console.log("Find person by ID",person)}).catch((err)=>{console.error(err)});
// adding a new food to the list of favorite foods for a person with a specific _id using model.findByIdAndUpdate()
Person.findByIdAndUpdate("6b06f38c6e59df7343e996b0",{$push: {favoriteFoods: "Burger"}},{new: true}).then((person)=>{console.log("Find person by ID and update favorite food",person)}).catch((err)=>{console.error(err)});
// model.find() with additional options
Person.find({favoriteFoods:"Pizza"}).sort({name: 1}).limit(2).select({age: 0}).then((persons)=>{console.log("Find persons with favorite food Burritos",persons)}).catch((err)=>{console.error(err)});
// model.findByIdAndDelete() to Search the Database By _id and Remove
Person.findByIdAndDelete("6b0704d51811618aa09ecf3b").then((person)=>{console.log("Find person by ID and remove",person)}).catch((err)=>{console.error(err)});
// model.findOneAndUpdate() to Search the Database By name and Update
Person.findOneAndUpdate({name: "Mariem"},{$set: {age: 20}},{new: true}).then((person)=>{console.log("Find person by name and update age",person)}).catch((err)=>{console.error(err)});
// model.deleteMany() to Remove All Matching Documents
Person.deleteMany({name: "Mary"}).then((result)=>{console.log("Remove all persons with the name Mary",result)}).catch((err)=>{console.error(err)});