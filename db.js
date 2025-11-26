// db.js — fully safe mock version
const db = {
  get: function(query, params, callback) {
    // Always return null for queries
    callback(null, null);
  },
  run: function(query, params, callback) {
    // Simulate a successful insert with lastID
    this.lastID = 1; // make lastID available
    callback.call(this, null); // ensure callback runs with correct "this"
  }
};

module.exports = db;
