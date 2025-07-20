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
