import readline from "readline";
import fs from "fs";
import path from "path";

function parseArgs() {
  const args = process.argv.slice(2);
  const options = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith("--")) {
      const key = args[i].substring(2);
      const value = args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : true;
      options[key] = value;
      if (value !== true) {i++;}
    }
  }
  return options;
}

export async function run() {
  const options = parseArgs();
  
  if (options.help) {
    console.log(`
Usage: ares-datasource [options]

Options:
  --type <datasource|query>    Type of file to generate (datasource or query setting)
  --name <name>                Name of the datasource or query
  --driver <driver>            Driver (for datasource)
  --connection <connection>    Connection setting (for query)
  --outDir <dir>               Output directory
  --help                       Show this help
    `);
    return;
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  const question = (query) => new Promise((resolve) => rl.question(query, resolve));

  let type = options.type;
  if (!type) {
    console.log("Welcome to the aReS Datasource CLI");
    const choice = await question("What do you want to generate?\n1. DataSource Setting\n2. DataSourceQuery Setting\nEnter 1 or 2: ");
    type = choice.trim() === "1" ? "datasource" : choice.trim() === "2" ? "query" : null;
  }

  if (type === "datasource") {
    await generateDatasource(options, question);
  } else if (type === "query" || type === "mapper") {
    await generateQuery(options, question);
  } else {
    console.log("Invalid choice or type. Use --type datasource or --type query.");
  }
  
  rl.close();
}

async function generateDatasource(options, question) {
  let name = options.name;
  if (!name) {
    name = await question("DataSource Name (e.g. mainDb): ");
  }
  if (!name.trim()) {
    console.error("Name is required.");
    return;
  }
  
  let driver = options.driver;
  if (!driver) {
    // eslint-disable-next-line no-useless-assignment
    driver = await question("Driver (e.g. mysql, postgres, file): ");
  }
  
  let outDir = options.outDir;
  if (!outDir) {
    outDir = await question("Output directory (default: ./src/datasources): ");
  }
  const targetDir = path.resolve(process.cwd(), outDir?.trim() || "./src/datasources");
  
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  
  const fileName = `${name}DataSource.js`;
  const targetPath = path.join(targetDir, fileName);
  
  const content = `// TODO: Import your specific driver here, e.g. import { MySQLDriver } from "@ares/datasource-mysql"

export const ${name}DataSourceSettings = {
  name: "${name}",
  environments: {
    test: {
      default: {
        driver: "/* TODO: Insert Driver class here */",
        host: "localhost",
        user: "root",
        password: "",
        database: "${name}_db"
      }
    },
    production: {
      default: {
        driver: "/* TODO: Insert Driver class here */",
        host: "localhost",
        user: "root",
        password: "",
        database: "${name}_db"
      }
    }
  }
};
`;

  fs.writeFileSync(targetPath, content, "utf8");
  console.log(`\nDataSource setting generated successfully at: ${targetPath}`);
}

async function generateQuery(options, question) {
  let name = options.name;
  if (!name) {
    name = await question("DataSourceQuery Name (e.g. getUser): ");
  }
  if (!name.trim()) {
    console.error("Name is required.");
    return;
  }
  
  let connectionSetting = options.connection;
  if (!connectionSetting) {
    connectionSetting = await question("Connection Setting (default: default): ");
  }
  
  let outDir = options.outDir;
  if (!outDir) {
    outDir = await question("Output directory (default: ./src/queries): ");
  }
  const targetDir = path.resolve(process.cwd(), outDir?.trim() || "./src/queries");
  
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  
  const fileName = `${name}Query.js`;
  const targetPath = path.join(targetDir, fileName);
  
  const content = `export const ${name}DataSourceQuerySettings = {
  name: "${name}",
  dataSource: "/* TODO: Insert DataSource reference or name here */",
  connectionSetting: "${connectionSetting || 'default'}",
  
  // Set to true if this query should open a database transaction
  transactional: false,
  
  // The query to be executed. Placeholders can be used.
  query: "SELECT * FROM /* TODO: TABLE */ WHERE /* TODO: CONDITION */",
  
  // Alternatively, you can use an action function for more complex logic:
  // action: async (aReS, data, metadata) => { ... }
  
  // Executed on success
  onSuccess: async (data, metadata, featureUseId, result) => {
    return result;
  },
  
  // Executed on failure
  onFailure: async (data, metadata, featureUseId, error) => {
    throw error;
  }
};
`;

  fs.writeFileSync(targetPath, content, "utf8");
  console.log(`\nDataSourceQuery setting generated successfully at: ${targetPath}`);
}
