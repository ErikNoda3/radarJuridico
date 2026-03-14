// collectors/stjCollector.js
import { fetchHtml } from "./httpClient.js";

export async function collectFromSTJ() {
  const url = "https://processo.stj.jus.br/jurisprudencia"; // exemplo; ajuste
  const $ = await fetchHtml(url);

  const results = [];

  $(".resultadoJurisprudencia").each((_, element) => {
    const numero = $(element).find(".numero").text().trim();
    const titulo = $(element).find(".titulo").text().trim();
    const tribunal = "STJ";
    const data_publicacao = $(element).find(".dataPublicacao").text().trim();
    const conteudo = $(element).find(".ementa, .resumo").text().trim();
    const link_fonte = new URL(
      $(element).find("a.detalhes").attr("href"),
      url,
    ).toString();

    results.push({
      numero,
      titulo,
      tribunal,
      data_publicacao,
      conteudo,
      link_fonte,
    });
  });

  return results;
}
