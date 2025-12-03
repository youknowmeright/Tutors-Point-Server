require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const cookieParser = require('cookie-parser');



app.use(cors());
app.use(express.json());





// MongoDB URI
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@book-store-mern.8pieseo.mongodb.net/admin?retryWrites=true&w=majority&appName=Book-Store-Mern`;

// Create MongoClient
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // await client.connect();

    const tutorCollection = client.db('carrer-code').collection('tutors');
    const tutorialsCollection = client.db('carrer-code').collection('tutorials');

// fetch tutor without cate 
// GET all tutors
app.get("/tutors", async (req, res) => {
  try {
    const tutors = await tutorCollection.find().toArray();
    res.json(tutors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch tutors" });
  }
});

// GET single tutor by ID
// GET tutor by ID (works with string ID)
app.get("/tutor/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const tutor = await tutorCollection.findOne({ _id: id });

    if (!tutor) {
      return res.status(404).json({ message: "Tutor not found" });
    }

    res.status(200).json(tutor);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


// GET single tutor by ID using /tutors/details/:id
app.get("/tutors/details/:id", async (req, res) => {
  const { id } = req.params;
  try {
    // Assuming _id in DB is stored as a string
    const tutor = await tutorCollection.findOne({ _id: id });

    if (!tutor) {
      return res.status(404).json({ message: "Tutor not found" });
    }

    res.status(200).json(tutor);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});







    //for fetching tutors by cate
 app.get("/tutors/:category", async (req, res) => {
  try {
    const { category } = req.params;
    const tutors = await tutorCollection
      .find({ language: { $regex: new RegExp(`^${category}$`, 'i') } })
      .toArray();
    res.json(tutors);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

app.get('/tutorials/:id', async (req, res) => {
      const { id } = req.params;
      try {
        const tutorial = await tutorialsCollection.findOne({ _id: new ObjectId(id) });
        if (!tutorial) return res.status(404).json({ message: "Tutorial not found" });
        res.status(200).json(tutorial);
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
      }
    });

app.post('/tutorials', async (req, res) => {
      const tutorial = req.body;
      try {
        const result = await tutorialsCollection.insertOne(tutorial);
        res.status(201).json(result);
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
      }
    });


// DELETE /tutorials/:id
app.delete('/tutorials/:id', async (req, res) => {
      const { id } = req.params;
      try {
        const result = await tutorialsCollection.deleteOne({ _id: new ObjectId(id) });
        if (result.deletedCount === 1) {
          res.status(200).json({ message: 'Tutorial deleted successfully' });
        } else {
          res.status(404).json({ message: 'Tutorial not found' });
        }
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
      }
    });
// PUT /tutorials/:id
   app.put('/tutorials/:id', async (req, res) => {
      const { id } = req.params;
      const updateData = req.body;
      try {
        const result = await tutorialsCollection.updateOne(
          { _id: new ObjectId(id) },
          { $set: updateData }
        );
        if (result.matchedCount === 1) {
          res.status(200).json({ message: 'Tutorial updated successfully' });
        } else {
          res.status(404).json({ message: 'Tutorial not found' });
        }
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
      }
    });


    // GET all tutorials or filter by user email
app.get('/tutorials', async (req, res) => {
  const { email } = req.query; // get email from query param
  try {
    const query = email ? { email } : {}; // filter if email provided
    const tutorials = await tutorialsCollection.find(query).toArray();
    res.status(200).json(tutorials);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});











   


    await client.db("admin").command({ ping: 1 });
    // console.log("MongoDB Connected Successfully!");

  } finally {}
}

run().catch(console.dir);

// TEST
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Start server
app.listen(port, () => {
  // console.log(`Server running at http://localhost:${port}`);
});
