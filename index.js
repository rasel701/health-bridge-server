const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

console.log(process.env.DB_PASSWORD);

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.8tne59p.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});

async function run() {
  try {
    await client.connect();
    const database = client.db("health-bridge");
    const doctors = database.collection("doctors");
    const healthData = database.collection("health-post");

    app.get("/doctors", async (req, res) => {
      const result = await doctors.find().limit(6).toArray();
      res.send(result);
    });

    app.get("/doctors/:id", async (req, res) => {
      const { id } = req.params;
      console.log(id);
      const query = { _id: new ObjectId(id) };
      const result = await doctors.findOne(query);
      res.send(result);
    });

    app.post("/health-post", async (req, res) => {
      const data = req.body;
      const result = await healthData.insertOne(data);
      res.send(result);
    });

    app.get("/health-post", async (req, res) => {
      const { email } = req.query;
      const query = {};
      if (email) {
        query.email = email;
      }
      console.log(query);
      const result = await healthData.find(query).toArray();
      res.send(result);
    });

    app.get("/health-post/:id", async (req, res) => {
      const { id } = req.params;
      const query = { _id: new ObjectId(id) };
      const result = await healthData.findOne(query);
      res.send(result);
    });

    // app.get("/health-post", async (req, res) => {
    //   const email = req.query;
    //   console.log(email);
    //   const query = { email: email };
    //   const result = await healthData.find(query).toArray();
    //   res.send(result);
    // });

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

// QoHpeF9U8wxv3Rtk
// health-bridgh
