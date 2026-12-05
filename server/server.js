const app = require('./app');
const env = require('./config/env');
const connectDB = require('./config/db');
const { seedDatabase } = require('./scripts/seedData');

let memoryServer = null;

async function startServer() {
  try {
    try {
      await connectDB(env.mongodbUri, { serverSelectionTimeoutMS: 10000 });
      console.log('MongoDB connected successfully.');
    } catch (primaryErr) {
      if (env.nodeEnv !== 'development') {
        throw primaryErr;
      }
      console.warn(
        `Local MongoDB not reachable (${primaryErr.message}). Starting embedded MongoDB for local development...`
      );
      const { MongoMemoryServer } = require('mongodb-memory-server');
      memoryServer = await MongoMemoryServer.create({
        instance: {
          launchTimeout: 60000,
        },
      });
      const memUri = memoryServer.getUri();
      await connectDB(memUri);
      console.log('Embedded MongoDB started successfully.');
      const summary = await seedDatabase();
      console.log('Development database seeded:', summary);
    }

    app.listen(env.port, () => {
      console.log(`SAS Techs server running on http://localhost:${env.port} (${env.nodeEnv})`);
    });
  } catch (err) {
    console.error('Failed to start SAS Techs server:', err.message);
    process.exit(1);
  }
}

process.on('SIGINT', async () => {
  if (memoryServer) await memoryServer.stop();
  process.exit(0);
});

startServer();
