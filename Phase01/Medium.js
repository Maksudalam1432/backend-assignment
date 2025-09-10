import express from "express";

const app = express();
app.use(express.json());

const list = [];
let idcounter = 1;

// POST - Create item
app.post("/item", (req, res) => {
    const { name, age } = req.body;
    const list01 = { id: idcounter++, name, age };
    list.push(list01);
    res.send("Data inserted successfully");
});

// GET - All items
app.get("/item", (req, res) => {
    res.json(list);
});

// GET - Single item
app.get("/item/:id", (req, res) => {
    const ans = list.find(i => i.id === parseInt(req.params.id));
    if (ans) {
        res.json(ans);
    } else {
        res.status(404).json({ message: "Item not found" });
    }
});

// PUT - Update item
app.put("/item/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const item = list.find(i => i.id === id);

    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }

    const { name, age } = req.body;
    if (name) item.name = name;
    if (age) item.age = age;

    res.json({ message: "Item updated successfully", item });
});

// DELETE - Delete item
app.delete("/item/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = list.findIndex(i => i.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "Item not found" });
    }
    const removed = list.splice(index, 1);
    res.json({ message: "Item deleted", item: removed[0] });
});

app.listen(3000, () => console.log("Server running on port 3000"));

export default app