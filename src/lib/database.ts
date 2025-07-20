
export async function connectToOracle() {
  if (
    !process.env.ORACLE_CONNECTION_STRING ||
    !process.env.ORACLE_USER ||
    !process.env.ORACLE_PASSWORD
  ) {
    throw new Error("Missing Oracle connection environment variables.");
  }

  const oracledb = await import("oracledb");

  const connection = await oracledb.getConnection({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONNECTION_STRING,
  });

  return connection;
}

export async function executeQuery(sql: string, params: any[] = []) {
  try {
    const oracledb = await import("oracledb");
    const connection = await connectToOracle();
    const result = await connection.execute(sql, params, {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
      autoCommit: true,
    });
    await connection.close();
    return result.rows;
  } catch (error) {
    console.error("Oracle query error:", error);
    throw error;
  }
}

export const dashboardQueries = {
  status: `
    SELECT STATUS, COUNT(PAYMENTID) as COUNTORDERS
    FROM PAYMENT
    WHERE STATUS IS NOT NULL
    GROUP BY STATUS
  `,

  topProducts: `
    SELECT p.NAME, SUM(oi.QUANTITY) as TOTALQUANTITY
    FROM ORDERITEM oi
    JOIN PRODUCT p ON oi.PRODUCTID = p.PRODUCTID
    WHERE oi.QUANTITY IS NOT NULL
    GROUP BY p.NAME
    ORDER BY TOTALQUANTITY DESC
  `,

  paymentMethod: `
    SELECT METHOD, SUM(AMOUNT) as TOTALREVENUE
    FROM PAYMENT
    WHERE METHOD IS NOT NULL AND AMOUNT IS NOT NULL
    GROUP BY METHOD
  `,

  revenueCity: `
    SELECT c.CITYNAME, SUM(p.AMOUNT) as TOTALREVENUE
    FROM PAYMENT p
    JOIN ORDERS o ON p.ORDERID = o.ORDERID
    JOIN CUSTOMER cu ON o.CUSTOMERID = cu.CUSTOMERID
    JOIN CITY c ON cu.CITYID = c.CITYID
    WHERE p.AMOUNT IS NOT NULL AND c.CITYNAME IS NOT NULL
    GROUP BY c.CITYNAME
    ORDER BY TOTALREVENUE DESC
  `,

  productsCategory: `
    SELECT c.CATEGORYNAME, COUNT(p.PRODUCTID) as PRODUCTCOUNT
    FROM PRODUCT p
    JOIN CATEGORY c ON p.CATEGORYID = c.CATEGORYID
    WHERE c.CATEGORYNAME IS NOT NULL
    GROUP BY c.CATEGORYNAME
  `,

  suppliersProduct: `
    SELECT s.SUPPLIERNAME, COUNT(p.PRODUCTID) as PRODUCTCOUNT
    FROM PRODUCT p
    JOIN SUPPLIER s ON p.SUPPLIERID = s.SUPPLIERID
    WHERE s.SUPPLIERNAME IS NOT NULL
    GROUP BY s.SUPPLIERNAME
  `,

  ordersEmployee: `
    SELECT e.FULLNAME, COUNT(o.ORDERID) as ORDERCOUNT
    FROM ORDERS o
    JOIN EMPLOYEE e ON o.EMPLOYEEID = e.EMPLOYEEID
    WHERE e.FULLNAME IS NOT NULL
    GROUP BY e.FULLNAME
  `,
};
