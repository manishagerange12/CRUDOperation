const express = require('express')
const app = express()

const HOST = "127.0.0.1"
const PORT = 3000

app.use(express.static("public/"))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// view engine
app.set("view engine", "ejs")

// database
const connection = require('./config/db')
const ProductSchema = require("./model/ProductSchema")

// home route
app.get('/', (req, res) => {
    res.render('home.ejs')
})

// add product
app.post('/addproduct', async (req, res) => {
    try {

        const result = new ProductSchema(req.body)

        await result.save()

        console.log("Product added successfully")

        // res.send("<h1>Product Added Successfully</h1>")
        res.redirect('/view_product')

    } catch (err) {

        console.log("Internal Server Error", err)
        res.send("<h1>Internal Server Error</h1>")

    }
})

//view product read Operation
app.get('/view_product', async (req, res) => {
   try {

      const result = await ProductSchema.find()
    
      console.log("Product data fetched successfully")



      // data traversing
      const obj = { data: result }

      res.render('view_product.ejs', obj)

   } catch (err) {

      console.log("Internal server Error", err)
      res.send("<h1>Internal Server Error</h1>")

   }
})


//delete operation

app.get('/delete/:id',async(req,res)=>{
      try{

        let id=req.params.id
//    res.send("delete product",+id)
   await ProductSchema.findByIdAndDelete(id)
   
res.redirect('/view_product')

   console.log("product deleted successfully")

      }catch(err){
 console.log("Internal server Error", err)
  res.send("<h1>Internal Server Error</h1>",err)
      }
})


//edit route
app.get('/edit/:id',async(req,res)=>{
    try{
       let id=req.params.id
    //    res.send("product Id=."+id)

       //read operation by id
       const result=await ProductSchema.findById(id)
    //    res.send(result)
       const obj={data:result}
   res.render('edit.ejs',obj)

    }catch(err){
       
    }
})

app.post('/updateproduct/:id',async(req,res)=>{
    try{
        let id=req.params.id
        // res.send(id)
        // res.send(req.body)
        await ProductSchema.findByIdAndUpdate(id,req.body)
        // res.send("<h1>send successfully</h1>")
        res.redirect('/view_product')
    }catch(err){

    }
})






app.listen(PORT, HOST, () => {
    console.log(`server is Up...http://${HOST}:${PORT}`)
})