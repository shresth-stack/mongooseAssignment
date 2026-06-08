const express = require("express");
const { connection, StudentModel } = require("./connection");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("WELCOME");
});

app.get("/students", async (req, res) => {
    try {
        const students = await StudentModel.find();
        res.send(students);
    } catch (err) {
        res.send({
            msg: "Cannot fetch students",
            error: err.message
        });
    }
});

app.post("/students", async (req, res) => {
    try {
        const student = new StudentModel(req.body);

        await student.save();

        res.send("Student has been added");
    } catch (err) {
        res.send({
            msg: "Cannot add student",
            error: err.message
        });
    }
});

app.put("/students/:id", async (req, res) => {
    try {
        await StudentModel.updateOne(
            { _id: req.params.id },
            req.body
        );

        res.send("Student updated successfully");
    } catch (err) {
        res.send({
            msg: "Cannot update student",
            error: err.message
        });
    }
});

app.delete("/students/:id", async (req, res) => {
    try {
        await StudentModel.deleteOne({
            _id: req.params.id
        });

        res.send("Student deleted successfully");
    } catch (err) {
        res.send({
            msg: "Cannot delete student",
            error: err.message
        });
    }
});

app.listen(3000, async () => {
    try {
        await connection;
        console.log("MongoDB Connected Successfully");
    } catch (err) {
        console.log("Cannot connect to DB");
        console.log(err);
    }

    console.log("Server running at port 3000");
});