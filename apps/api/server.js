import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 8090;

app.use(cors());
app.use(express.json());

let documents = [];

app.post("/import", (req, res) => {
  const importedDocs = req.body; // array
  documents = [...documents, ...importedDocs];
  console.log(`Imported ${importedDocs.length} documents`);
  res.status(204).send();
});

function applyFilters(docs, { tribunal, year, month, search }) {
  let result = [...docs];

  if (tribunal) {
    result = result.filter(
      (doc) =>
        doc.tribunal && doc.tribunal.toLowerCase() === tribunal.toLowerCase(),
    );
  }

  if (year) {
    result = result.filter((doc) => {
      if (!doc.data_publicacao) return false;
      const d = new Date(doc.data_publicacao);
      const y = d.getFullYear();
      const m = d.getMonth() + 1;
      const yearNum = Number(year);

      if (month) {
        const monthNum = Number(month);
        return y === yearNum && m === monthNum;
      }

      return y === yearNum;
    });
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter((doc) => {
      const numero = doc.numero?.toLowerCase() || "";
      const titulo = doc.titulo?.toLowerCase() || "";
      const tribunalValue = doc.tribunal?.toLowerCase() || "";
      return (
        numero.includes(q) || titulo.includes(q) || tribunalValue.includes(q)
      );
    });
  }

  return result.sort((a, b) => {
    const da = a.data_publicacao ? new Date(a.data_publicacao).getTime() : 0;
    const db = b.data_publicacao ? new Date(b.data_publicacao).getTime() : 0;
    return db - da;
  });
}

app.get("/summaries", (req, res) => {
  const {
    tribunal = "",
    year = "",
    month = "",
    search = "",
    page = "1",
    perPage = "12",
  } = req.query;

  const filtered = applyFilters(documents, {
    tribunal,
    year,
    month,
    search,
  });

  const pageNum = Math.max(1, Number(page) || 1);
  const perPageNum = Math.max(1, Number(perPage) || 12);
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPageNum));
  const start = (pageNum - 1) * perPageNum;
  const end = start + perPageNum;
  const items = filtered.slice(start, end);

  res.json({
    page: pageNum,
    perPage: perPageNum,
    totalItems,
    totalPages,
    items,
  });
});

app.get("/summaries/:id", (req, res) => {
  const { id } = req.params;
  const doc = documents.find((d) => d.id === id);
  if (!doc) {
    return res.status(404).json({ message: "Documento não encontrado" });
  }
  res.json(doc);
});

app.get("/summaries-stats", (req, res) => {
  if (documents.length === 0) {
    return res.json({
      totalThisMonth: 0,
      courts: 0,
      latestDate: null,
    });
  }

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  const totalThisMonth = documents.filter((doc) => {
    if (!doc.data_publicacao) return false;
    const d = new Date(doc.data_publicacao);
    return d.getFullYear() === currentYear && d.getMonth() + 1 === currentMonth;
  }).length;

  const courts = new Set(documents.map((doc) => doc.tribunal).filter(Boolean))
    .size;

  const sortedByDate = [...documents].sort((a, b) => {
    const da = a.data_publicacao ? new Date(a.data_publicacao).getTime() : 0;
    const db = b.data_publicacao ? new Date(b.data_publicacao).getTime() : 0;
    return db - da;
  });

  const latestDate = sortedByDate[0].data_publicacao || null;

  res.json({
    totalThisMonth,
    courts,
    latestDate,
  });
});

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`);
});
