const { getDatabase } = require("../database");

function runQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    getDatabase().run(sql, params, function (error) {
      if (error) {
        return reject(error);
      }
      resolve(this);
    });
  });
}

function getQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    getDatabase().get(sql, params, (error, row) => {
      if (error) {
        return reject(error);
      }
      resolve(row);
    });
  });
}

async function saveUrl(originalUrl, shortCode) {
  await runQuery("INSERT INTO urls (original_url, short_code) VALUES (?, ?)", [originalUrl, shortCode]);
}

async function getUrlByCode(shortCode) {
  return getQuery("SELECT * FROM urls WHERE short_code = ?", [shortCode]);
}

module.exports = {
  saveUrl,
  getUrlByCode,
};
