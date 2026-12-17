
import 'dotenv/config';
import mongoose from 'mongoose';

async function viewRequests() {
  let conn;

  try {
    conn = await mongoose
      .createConnection(process.env.ITRS_MONGO_URI)
      .asPromise();

    const db = conn.useDb('itrs_rating');

    console.log('Selected database:', db.db.databaseName);
    console.log('Selected collection: requests');

    const records = await db.db
      .collection('requests')
      .find({})
      .limit(10)
      .toArray();

    console.log('Total displayed:', records.length);
    console.dir(records, {
      depth: null,
      colors: true
    });

  } catch (error) {
    console.error('Error retrieving requests:', error);
    process.exitCode = 1;
  } finally {
    if (conn) {
      await conn.close();
    }
  }
}

viewRequests();
