// collectors/index.js
import { collectFromSTF } from "./stfCollector.js";
import { collectFromSTJ } from "./stjCollector.js";
import axios from "axios";

async function runCollector() {
  const [stfDocs, stjDocs] = await Promise.all([
    collectFromSTF(),
    collectFromSTJ(),
  ]);

  const allDocs = [...stfDocs, ...stjDocs];

  // Enviar para a sua API (exemplo: POST /import)
  await axios.post("http://localhost:8090/import", allDocs);
}

runCollector()
  .then(() => {
    console.log("Coleta concluída com sucesso");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Erro ao executar coletor:", err);
    process.exit(1);
  });
