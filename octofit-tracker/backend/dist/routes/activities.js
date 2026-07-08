"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Activity_1 = require("../models/Activity");
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    const activities = await Activity_1.Activity.find().sort({ date: -1 });
    res.json(activities);
});
router.post('/', async (req, res) => {
    const activity = new Activity_1.Activity(req.body);
    await activity.save();
    res.status(201).json(activity);
});
exports.default = router;
