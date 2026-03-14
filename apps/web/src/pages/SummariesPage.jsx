import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { useSearchParams } from "react-router-dom";
import FilterBar from "@/components/FilterBar.jsx";
import SearchBox from "@/components/SearchBox.jsx";
import SummaryCard from "@/components/SummaryCard.jsx";
import LoadingState from "@/components/LoadingState.jsx";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, ChevronLeft, ChevronRight } from "lucide-react";
import { fetchSummaries } from "@/lib/apiClient";

const SummariesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const perPage = 12;

  const [filters, setFilters] = useState({
    tribunal: searchParams.get("tribunal") || "",
    month: searchParams.get("month") || "",
    year: searchParams.get("year") || "",
  });

  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || "",
  );

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        setLoading(true);

        const result = await fetchSummaries({
          tribunal: filters.tribunal,
          year: filters.year,
          month: filters.month,
          search: searchQuery.trim() || "",
          page: currentPage,
          perPage,
        });

        setDocuments(result.items || []);
        setTotalPages(result.totalPages || 1);
        setTotalItems(result.totalItems || 0);
      } catch (error) {
        console.error("Error fetching documents:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, [filters, searchQuery, currentPage]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);

    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const handleClearFilters = () => {
    setFilters({ tribunal: "", month: "", year: "" });
    setSearchQuery("");
    setCurrentPage(1);
    setSearchParams({});
  };

  const handleSearch = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);

    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set("search", value);
    } else {
      newParams.delete("search");
    }
    setSearchParams(newParams);
  };

  const activeFiltersCount = [
    filters.tribunal,
    filters.month,
    filters.year,
    searchQuery,
  ].filter(Boolean).length;

  return (
    <>
      <Helmet>
        <title>Súmulas - Radar Jurídico</title>
        <meta
          name="description"
          content="Explore o acervo completo de súmulas, jurisprudências e acórdãos dos tribunais brasileiros com filtros avançados."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-3">
              Súmulas
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore o acervo completo de documentos jurídicos
            </p>
          </div>

          {/* Search and Filters */}
          <div className="space-y-4 mb-8">
            <SearchBox
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Buscar por número, tribunal ou palavra-chave..."
            />
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
            />
          </div>

          {/* Active Filters Display */}
          {activeFiltersCount > 0 && (
            <div className="mb-6 flex items-center gap-3 flex-wrap">
              <span className="text-sm text-muted-foreground">
                Filtros ativos:
              </span>
              {filters.tribunal && (
                <Badge variant="secondary">Tribunal: {filters.tribunal}</Badge>
              )}
              {filters.month && (
                <Badge variant="secondary">Mês: {filters.month}</Badge>
              )}
              {filters.year && (
                <Badge variant="secondary">Ano: {filters.year}</Badge>
              )}
              {searchQuery && (
                <Badge variant="secondary">Busca: {searchQuery}</Badge>
              )}
            </div>
          )}

          {/* Results Count */}
          {!loading && (
            <div className="mb-6">
              <p className="text-sm text-muted-foreground">
                {totalItems}{" "}
                {totalItems === 1
                  ? "documento encontrado"
                  : "documentos encontrados"}
              </p>
            </div>
          )}

          {/* Documents Grid */}
          {loading ? (
            <LoadingState type="cards" count={12} />
          ) : documents.length === 0 ? (
            <div className="text-center py-20">
              <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">
                Nenhum documento encontrado
              </h3>
              <p className="text-muted-foreground mb-6">
                Tente ajustar os filtros ou realizar uma nova busca
              </p>
              {activeFiltersCount > 0 && (
                <Button onClick={handleClearFilters} variant="outline">
                  Limpar filtros
                </Button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {documents.map((doc) => (
                  <SummaryCard key={doc.id} document={doc} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(1, prev - 1))
                    }
                    disabled={currentPage === 1}
                    className="transition-all duration-200"
                  >
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Anterior
                  </Button>

                  <div className="flex items-center gap-2">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }

                      return (
                        <Button
                          key={pageNum}
                          variant={
                            currentPage === pageNum ? "default" : "outline"
                          }
                          size="sm"
                          onClick={() => setCurrentPage(pageNum)}
                          className="w-10 transition-all duration-200"
                        >
                          {pageNum}
                        </Button>
                      );
                    })}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="transition-all duration-200"
                  >
                    Próxima
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default SummariesPage;
