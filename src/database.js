 const sqlite3 = require('sqlite3').verbose();                                                       
                                                                                                      
  const db = new sqlite3.Database('stocks.db');                                                       
                                                                                                      
  db.serialize(() => {
      db.run(`CREATE TABLE IF NOT EXISTS stocks (                                                     
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          symbol TEXT NOT NULL UNIQUE,                                                                
          company TEXT NOT NULL,          
          price REAL NOT NULL,
          volume INTEGER NOT NULL,                                                                    
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);                                                                                            
                                          
      db.run(`CREATE TABLE IF NOT EXISTS trades (
          id INTEGER PRIMARY KEY AUTOINCREMENT,                                                       
          symbol TEXT NOT NULL,
          price REAL NOT NULL,                                                                        
          quantity INTEGER NOT NULL,          
          type TEXT NOT NULL,             
          traded_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);                                                                                            
  });
                                                                                                      
  module.exports = db;                        
