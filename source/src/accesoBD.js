var Connection = require('tedious').Connection;
var config = {
  // server: 'your_server.databasxe.windows.net',  //update me
  server: 'PC-PSEGARRA',
  authentication: {
    type: 'ntlm',
    options: {
      domain: 'PREFNET',
      userName: 'psegarra', //update me
      password: 'Heisenberg-11'  //update me
    }
  },
  options: {
    // trustedServerCertficate is esential for the connection
    trustServerCertificate: true,
    database: 'PrefWebDW'  //update me
  }
};
var connection = new Connection(config);
connection.on('connect', function (err) {
  if (err) {
    console.log('Connection Failed');
    throw err;
  }
  console.log('Custom connection Succeeded');
  executeStatements();
});

connection.connect();

var Request = require('tedious').Request;
var TYPES = require('tedious').TYPES;

function executeStatements() {
  // var request = new Request("SELECT c.CustomerID, c.CompanyName,COUNT(soh.SalesOrderID) AS OrderCount FROM SalesLT.Customer AS c LEFT OUTER JOIN SalesLT.SalesOrderHeader AS soh ON c.CustomerID = soh.CustomerID GROUP BY c.CustomerID, c.CompanyName ORDER BY OrderCount DESC;", function(err) { 

  // Querys
  // Query que muestra los 10 primeros clientes (PrefWebClientKey) con más registros asociados
  const TOP_CLIENT_REGISTERS = "SELECT TOP (12) C.PrefWebClientName AS Cliente, COUNT(*) AS TotalRegistros FROM dbo.FactSalesDocs F INNER JOIN dbo.DimPrefWebClients C ON F.PrefWebClientKey = C.PrefWebClientKey GROUP BY C.PrefWebClientName ORDER BY TotalRegistros DESC;"
  // Query que muestra las últimas 30 fechas y muestra los documentos creados en cada dia
  const ACCUMULATED_RECORDS = "SELECT TOP 30 SalesDocDateKey, COUNT(*) AS TotalRegistros FROM dbo.FactSalesDocs GROUP BY SalesDocDateKey ORDER BY CAST(SalesDocDateKey AS INT) DESC;"
  // A la anterior Query se le añaden dos columnas donde 'PWB-Oknoplast' es el cliente (luego será variable) y muestre del total de documentos cuantos pertenecen a ese cliente
  const FILTER_RECORDS_BY_CLIENT = "SELECT TOP 30 f.SalesDocDateKey, COUNT(*) AS TotalRegistros, 'PWB-Oknoplast' AS PrefWebClientName, COUNT(CASE WHEN p.PrefWebClientName = 'PWB-Oknoplast' THEN 1 END) AS RegistrosPorCliente FROM dbo.FactSalesDocs f JOIN dbo.DimPrefWebClients p ON f.PrefWebClientKey = p.PrefWebClientKey GROUP BY f.SalesDocDateKey ORDER BY CAST(f.SalesDocDateKey AS INT) DESC;"

  /* TOP_CLIENT_REGISTERS */
  var top_clients_registers = new Request(TOP_CLIENT_REGISTERS, function (err) {
    if (err) {
      console.log(err);
    }
  });

  var result = "";
  console.log('Ejecutando la consulta TOP_CLIENT_REGISTERS: ');
  top_clients_registers.on('row', function (columns) {
    columns.forEach(function (column) {
      if (column.value === null) {
        console.log('NULL');
      } else {
        result += column.value + " ";
      }
    });
    console.log(result);
    result = "";
  });

  top_clients_registers.on('done', function (rowCount, more) {
    console.log(rowCount + ' rows returned');
  });

  top_clients_registers.on('done', function (rowCount, more) {
    console.log(rowCount + ' rows returned');
  });

  connection.execSql(top_clients_registers);

  // Close the connection after the final event emitted by the request, after the callback passes
  top_clients_registers.on("requestCompleted", function (rowCount, more) {
    connection.close();
  });
}  