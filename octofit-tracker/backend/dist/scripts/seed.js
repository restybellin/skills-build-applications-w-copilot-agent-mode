"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const User_1 = require("../models/User");
const Team_1 = require("../models/Team");
const Activity_1 = require("../models/Activity");
const Leaderboard_1 = require("../models/Leaderboard");
const Workout_1 = require("../models/Workout");
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            User_1.User.deleteMany({}),
            Team_1.Team.deleteMany({}),
            Activity_1.Activity.deleteMany({}),
            Leaderboard_1.Leaderboard.deleteMany({}),
            Workout_1.Workout.deleteMany({}),
        ]);
        const users = await User_1.User.insertMany([
            {
                username: 'maya',
                email: 'maya@example.com',
                password: 'password123',
            },
            {
                username: 'liam',
                email: 'liam@example.com',
                password: 'password123',
            },
            {
                username: 'sophia',
                email: 'sophia@example.com',
                password: 'password123',
            },
        ]);
        const teams = await Team_1.Team.insertMany([
            {
                name: 'River Runners',
                description: 'A fast-paced running team focused on endurance.',
                members: users.slice(0, 2).map((user) => user.username),
            },
            {
                name: 'Peak Striders',
                description: 'A strength and mobility-focused team for daily training.',
                members: [users[2].username],
            },
        ]);
        await Activity_1.Activity.insertMany([
            {
                type: 'run',
                duration: 35,
                userId: users[0]._id.toString(),
                date: new Date('2026-07-08T06:30:00Z'),
            },
            {
                type: 'strength',
                duration: 45,
                userId: users[1]._id.toString(),
                date: new Date('2026-07-08T18:00:00Z'),
            },
            {
                type: 'yoga',
                duration: 25,
                userId: users[2]._id.toString(),
                date: new Date('2026-07-08T20:15:00Z'),
            },
        ]);
        await Leaderboard_1.Leaderboard.insertMany([
            { userId: users[0]._id.toString(), score: 920, rank: 1 },
            { userId: users[1]._id.toString(), score: 845, rank: 2 },
            { userId: users[2]._id.toString(), score: 780, rank: 3 },
        ]);
        await Workout_1.Workout.insertMany([
            {
                name: 'Tempo Run',
                duration: 30,
                difficulty: 'Intermediate',
                description: 'A structured running workout to improve pace endurance.',
            },
            {
                name: 'Upper Body Strength',
                duration: 40,
                difficulty: 'Beginner',
                description: 'A short circuit focusing on push-ups, rows, and planks.',
            },
            {
                name: 'Recovery Flow',
                duration: 20,
                difficulty: 'Easy',
                description: 'A calm mobility and stretching routine for recovery days.',
            },
        ]);
        console.log(`Seeded ${users.length} users, ${teams.length} teams, activities, leaderboard entries, and workouts.`);
        console.log('Database seeding complete');
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
