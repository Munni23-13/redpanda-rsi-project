const fs = require('fs');
const csv = require('csv-parser');

const trades = [];

// Read CSV and print trades
fs.createReadStream('../trades_data.csv')
  .pipe(csv())
  .on('data', (row) => {
    trades.push(row);
  })
  .on('end', () => {
    console.log('Trades read from CSV:');
    console.log(trades.slice(0, 10)); // show first 10 rows
  });
