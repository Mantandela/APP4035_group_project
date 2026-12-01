//Logic for calling the data from database to frontend and vice versa

const express = require("express");
const router = express.Router();
const { ObjectId } = require("mongodb");   


// Post route to create new data in the database

router.post("/", async (req, res) => { // first route for pushing content from form to db router allows to define routes out of server,js
  try {
    const { name, regNumber, email, phoneNumber, department, clubs, role, freeTime, reason, skills } = req.body;
    if ([name, regNumber, email, phoneNumber, department, role, reason].some(
      value => typeof value !== "string" || !value.trim() // check if the data is of type string of it is empty
    )) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (!Array.isArray(clubs) || clubs.length === 0 || clubs.length > 3) { // clubs must be a list of 1 to 3 clubs
      return res.status(400).json({ message: "Please pick between 1 and 3 clubs" });
    }
    const registrations = req.app.locals.db.collection("registrations");
    const newRegistration = {
      name: name.trim(),
      regNumber: regNumber.trim(),
      email: email.trim(),
      phoneNumber: phoneNumber.trim(),
      department: department.trim(),
      clubs: clubs,
      role: role.trim(),
      freeTime: Array.isArray(freeTime) ? freeTime : [], // free time is optional
      reason: reason.trim(),
      skills: typeof skills === "string" ? skills.trim() : "", // skills are optional
      createdAt: new Date()
    };
    const result = await registrations.insertOne(newRegistration);
    res.status(201).json({
      message: "Registration saved successfully",
      id: result.insertedId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to save registration" });
  }
});

// get route for fetching new data 
router.get("/", async (req, res) => { // second route for retrieving content from db
  try {
    const registrations = req.app.locals.db.collection("registrations");
    const students = await registrations.find({})
      .sort({ createdAt: -1 }).toArray();
    res.status(200).json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to retrieve registrations" });
  }
});

// Put route for updating or editing data in the DB


router.put("/:id", async (req, res) => { // third route for editing a registration
  try {
    const { department, clubs, role } = req.body; // only these can be changed, name and email are never read here
    if ([department, role].some(
      value => typeof value !== "string" || !value.trim()
    )) {
      return res.status(400).json({ message: "Faculty and role are required" });
    }
    if (!Array.isArray(clubs) || clubs.length === 0 || clubs.length > 3) {
      return res.status(400).json({ message: "Please pick between 1 and 3 clubs" });
    }
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid registration id" });
    }
    const registrations = req.app.locals.db.collection("registrations");
    const result = await registrations.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { department: department.trim(), clubs: clubs, role: role.trim(), updatedAt: new Date() } }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Registration not found" });
    }
    res.status(200).json({ message: "Registration updated successfully" });
  } 
  
  catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update registration" });
  }
});

// Delete route for removing a registration from the DB

router.delete("/:id", async (req, res) => { // fourth route for deleting a registration
  try {
    if (!ObjectId.isValid(req.params.id)) { // check the id is a real MongoDB id
      return res.status(400).json({ message: "Invalid registration id" });
    }
    const registrations = req.app.locals.db.collection("registrations");
    const result = await registrations.deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) { // nothing was deleted, so the id was not found
      return res.status(404).json({ message: "Registration not found" });
    }
    res.status(200).json({ message: "Registration deleted successfully" });
  }

  catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete registration" });
  }
});

module.exports = router;