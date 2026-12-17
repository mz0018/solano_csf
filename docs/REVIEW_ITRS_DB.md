# Review ITRS Database

Ensure `backend/.env` has a valid `ITRS_MONGO_URI`:

```env
ITRS_MONGO_URI=mongodb://localhost:27017/your_db_name
```

From the `backend/` directory, run:

```bash
node scripts/itrs-db-checkup.js
```

This retrieves and displays the first 10 records from the `requests` collection in the `itrs_rating` database.

- **Database:** `itrs_rating`
- **Collection:** `requests`
- **Record limit:** `10`

To view more records, modify `.limit(10)` in `backend/scripts/itrs-db-checkup.js`.