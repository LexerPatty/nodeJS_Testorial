import mongoose from 'mongoose';

const mongoURL = 'mongodb+srv://pushpendudey44_db_user:iNEGNbiBGLz4C39G@cluster0.pk1xitp.mongodb.net/testNodeDB';

// Connect to MongoDB
mongoose.connect(mongoURL)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.error('Error connecting to MongoDB:', error);
    });

// Database connection
const db = mongoose.connection;

// Connection events
db.on('connected', () => {
    console.log('MongoDB Connected');
});

db.on('error', (error) => {
    console.error('MongoDB Connection Error:', error);
});

db.on('disconnected', () => {
    console.log('MongoDB Disconnected');
});

export default db;
