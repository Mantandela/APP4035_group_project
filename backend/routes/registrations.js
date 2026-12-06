// Logic for handling registration data from the frontend and database

const express = require("express");
const router = express.Router();
const { ObjectId } = require("mongodb");

// POST: Create a new registration
router.post("/", async (req, res) => {
    try {
        const {
            name,
            regNumber,
            email,
            phoneNumber,
            department,
            clubs,
            role,
            freeTime,
            reason,
            skills
        } = req.body;

        if (
            [
                name,
                regNumber,
                email,
                phoneNumber,
                department,
                role,
                reason
            ].some(value => typeof value !== "string" || !value.trim())
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (
            !Array.isArray(clubs) ||
            clubs.length === 0 ||
            clubs.length > 3
        ) {
            return res.status(400).json({
                message: "Please pick between 1 and 3 clubs"
            });
        }

        const registrations = req.app.locals.db.collection("registrations");

        const newRegistration = {
            name: name.trim(),
            regNumber: regNumber.trim(),
            email: email.trim(),
            phoneNumber: phoneNumber.trim(),
            department: department.trim(),
            clubs,
            role: role.trim(),
            freeTime: Array.isArray(freeTime) ? freeTime : [],
            reason: reason.trim(),
            skills: typeof skills === "string" ? skills.trim() : "",
            createdAt: new Date()
        };

        const result = await registrations.insertOne(newRegistration);

        res.status(201).json({
            message: "Registration saved successfully",
            id: result.insertedId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to save registration"
        });
    }
});


// GET: Retrieve all registrations
router.get("/", async (req, res) => {
    try {
        const registrations = req.app.locals.db.collection("registrations");

        const students = await registrations
            .find({})
            .sort({ createdAt: -1 })
            .toArray();

        res.status(200).json(students);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve registrations"
        });
    }
});


// PUT: Update an existing registration
router.put("/:id", async (req, res) => {
    try {
        const { department, clubs, role } = req.body;

        if (
            [department, role].some(
                value => typeof value !== "string" || !value.trim()
            )
        ) {
            return res.status(400).json({
                message: "Faculty and role are required"
            });
        }

        if (
            !Array.isArray(clubs) ||
            clubs.length === 0 ||
            clubs.length > 3
        ) {
            return res.status(400).json({
                message: "Please pick between 1 and 3 clubs"
            });
        }

        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid registration id"
            });
        }

        const registrations = req.app.locals.db.collection("registrations");

        const result = await registrations.updateOne(
            {
                _id: new ObjectId(req.params.id)
            },
            {
                $set: {
                    department: department.trim(),
                    clubs,
                    role: role.trim(),
                    updatedAt: new Date()
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Registration not found"
            });
        }

        res.status(200).json({
            message: "Registration updated successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to update registration"
        });
    }
});


// DELETE: Remove a registration
router.delete("/:id", async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid registration id"
            });
        }

        const registrations = req.app.locals.db.collection("registrations");

        const result = await registrations.deleteOne({
            _id: new ObjectId(req.params.id)
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Registration not found"
            });
        }

        res.status(200).json({
            message: "Registration deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to delete registration"
        });
    }
});

module.exports = router;