// collectors/stfCollector.js
import { fetchHtml } from "./httpClient.js";

export async function collectFromSTF() {
  const url =
    "https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=30&sumula=2243"; // exemplo; ajuste para a página certa
  const $ = await fetchHtml(url);

  const results = [];

  // Exemplo genérico: ajustar os seletores baseado no HTML real
  $(".resultadoJurisprudencia").each((_, element) => {
    const numero = $(element).find(".numero").text().trim();
    const titulo = $(element).find(".titulo").text().trim();
    const tribunal = "STF";
    const data_publicacao = $(element).find(".dataPublicacao").text().trim(); // parse depois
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
