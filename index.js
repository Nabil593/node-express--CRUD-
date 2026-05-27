const express = require("express");
const app = express();
require('dotenv').config();
const port = 5000;

// Demo Products
const products = [
  {
    id: "prod_987654321",
    name: "AeroGlide Wireless Ergonomic Mouse",
    sku: "AG-MS-01-BLK",
    is_active: true,
    price: 79.99,
    compare_at_price: 99.99,
    currency: "USD",
    brand: "TechVibe",
    category: "Electronics > Computer Accessories > Mice",
    description:
      "Experience ultimate comfort and precision with the AeroGlide. Features a 26K DPI optical sensor, silent clicks, and an ergonomic design that reduces wrist strain during long work or gaming sessions.",
    inventory: {
      quantity_in_stock: 142,
      low_stock_threshold: 20,
      backorder_allowed: false,
    },
    specifications: {
      connectivity: "2.4GHz Wireless, Bluetooth 5.2, USB-C",
      battery_life: "Up to 70 hours",
      weight: "68g",
      dimensions: {
        width: "6.5 cm",
        length: "12.2 cm",
        height: "4.1 cm",
      },
    },
    tags: ["wireless", "ergonomic", "ergonomic-mouse", "office", "gaming"],
    images: [
      {
        id: "img_01",
        url: "https://cdn.example.com/products/aeroglider-front.jpg",
        alt_text: "Front view of AeroGlide wireless mouse in matte black",
      },
      {
        id: "img_02",
        url: "https://cdn.example.com/products/aeroglider-side.jpg",
        alt_text: "Side view highlighting the ergonomic thumb rest",
      },
    ],
    ratings: {
      average_rating: 4.7,
      review_count: 312,
    },
    created_at: "2026-02-15T08:30:00Z",
    updated_at: "2026-05-20T14:15:22Z",
  },
];


// ----------Connect to Datavase-----------
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = process.env.MONGODB_URL;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    // await client.db("nab").command({ ping: 1 });

    const db = client.db("e-commerch");
    const productsCollection = db.collection("products");

    // --Get All products Api--:
    app.get('/products', async(req, res) => {
        const cursor = await productsCollection.find();
        const result = await cursor.toArray(); // Cursor use when somethimg extra emthod added like limit() or skip() etc. 
        res.send(result);
    })


    // --Get Single product Api--: 
    app.get('/products/:productId', async(req, res) => {
        // const { productId } = req.params;
        const productId = req.params.productId
        // console.log(productId)
        // const query = {_id: new ObjectId(productId)} // A query is a specific filter or condition used to find and retrieve exact data from a database.
        // console.log(query)
        const result = await productsCollection.findOne({_id: new ObjectId(productId)});
        res.send(result);
    })



    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);



// Demo Products Api
// app.get("/products", (req, res) => {
//     res.send(products)
// })

// Server Runing check Api
app.get("/", (req, res) => {
  res.send("Hello Server!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
