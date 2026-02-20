const express=require('express')
const app = express();
const port = 8080;
const mongoose = require('mongoose');
const Listings = require('./models/listing');
const path = require("path");
const methodOverride = require("method-override");
const ejsmate = require('ejs-mate')
const wrapAsync=require("./utils/wrapAsync");
const ExpressError = require('./utils/ExpressError');
const {listingSchema} = require('./schema.js');


app.engine('ejs', ejsmate);
app.set("view engine" ,"ejs")
app.set("views" ,path.join(__dirname,"views"))
app.use( express.static (path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}) );
app.use(methodOverride("_method"));  

main().then(() => console.log(" connected to db")).catch(err => console.log(err));


async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wonderlust');

   
}






//put route
app.put("/listings/:id",

  wrapAsync(async (req,res)=>{
    let{id}=req.params;
    await Listings.findByIdAndUpdate(id,{...req.body.listings});
    res.redirect(`/listings/${id}`);
}))
//delete route
app.delete("/listings/:id",
  wrapAsync(async (req,res)=>{
    let{id}=req.params;
    await Listings.findByIdAndDelete(id);
    res.redirect("/listings");
}) )

const validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body);
  if (error) {
    throw new ExpressError(
      400,
      error.details.map(e => e.message).join(",")
    );
  }
  next();
};

//edit route
app.get("/listings/:id/edit", async(req,res)=>{
    let{id}=req.params;
    
  const listing =await  Listings.findById(id)
  res.render("listings/edit.ejs",{listing})

})
//new route
app.get("/listings/new",(req ,res)=>{
  res.render("listings/new.ejs")

})
//create route
app.post("/listings",
  validateListing,
  wrapAsync(async (req,res)=>{
  const newListing = new Listings(req.body.listings);
  await newListing.save();
  res.redirect("/listings");
 
}
 
  )
);



//index route
app.get("/listings", async(req,res)=>{
  const alllistings=await  Listings.find({})
  res.render("listings/index.ejs",{alllistings})

})

//show route
app.get("/listings/:id", async(req,res)=>{
    let{id}=req.params;

  const listing =await  Listings.findById(id)
  res.render("listings/show.ejs",{listing})

})




// app.get("/add-listing",async (req,res)=>{
//     const listing = new listingModel({
//         title:"sunny beach",    
//         description:"A beautiful sunny beach",
//         image:"",
//         location:"Goa",
//         country:"India"
//     });
//     await listing.save();
//     res.send("listing added")
// })

app.all(/(.*)/, (req, res, next) => {
  next(new ExpressError(404, "page not found"));
});

app.use((err,req,res,next)=>{
  let {statusCode=500,message="something went wrong"}=err;
    res.render("listings/error.ejs",{message})
}
)

app.get("/",(req,res)=>{
    res.send("hii i am root")
})

app.listen(port,()=>{
    console.log("app is listing")
})