
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { FileText, Building2, Calendar, ArrowRight } from 'lucide-react';
import StatCard from '@/components/StatCard.jsx';
import SummaryCard from '@/components/SummaryCard.jsx';
import SearchBox from '@/components/SearchBox.jsx';
import LoadingState from '@/components/LoadingState.jsx';
import { motion } from 'framer-motion';
import { fetchSummaries, fetchSummariesStats } from '@/lib/apiClient';

const DashboardPage = () => {
  const [recentSummaries, setRecentSummaries] = useState([]);
  const [stats, setStats] = useState({ total: 0, courts: 0, latest: '-' });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [summariesResponse, statsResponse] = await Promise.all([
          fetchSummaries({ page: 1, perPage: 5 }),
          fetchSummariesStats(),
        ]);

        setRecentSummaries(summariesResponse.items || []);

        const latestDateFormatted = statsResponse.latestDate
          ? new Date(statsResponse.latestDate).toLocaleDateString('pt-BR')
          : '-';

        setStats({
          total: statsResponse.totalThisMonth || 0,
          courts: statsResponse.courts || 0,
          latest: latestDateFormatted,
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      window.location.href = `/summaries?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <>
      <Helmet>
        <title>Dashboard - Radar Jurídico</title>
        <meta name="description" content="Acompanhe as últimas súmulas e jurisprudências dos principais tribunais brasileiros em tempo real." />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1695487562553-c71a77e6c656"
              alt="Biblioteca jurídica com livros de direito"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-primary/70" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight" style={{ letterSpacing: '-0.02em' }}>
                Monitoramento jurídico inteligente
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                Acompanhe súmulas, jurisprudências e acórdãos dos principais tribunais brasileiros em um só lugar
              </p>
              <div className="max-w-2xl mx-auto pt-4">
                <div className="flex gap-3">
                  <div className="flex-1">
                    <SearchBox
                      value={searchQuery}
                      onChange={setSearchQuery}
                      placeholder="Buscar por número, tribunal ou palavra-chave..."
                    />
                  </div>
                  <Button
                    size="lg"
                    onClick={handleSearch}
                    className="bg-white text-primary hover:bg-white/90 transition-all duration-200 active:scale-[0.98]"
                  >
                    Buscar
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {loading ? (
              <LoadingState type="stats" />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                  title="Documentos este mês"
                  value={stats.total}
                  icon={FileText}
                  delay={0}
                />
                <StatCard
                  title="Tribunais monitorados"
                  value={stats.courts}
                  icon={Building2}
                  delay={0.1}
                />
                <StatCard
                  title="Última publicação"
                  value={stats.latest}
                  icon={Calendar}
                  delay={0.2}
                />
              </div>
            )}
          </div>
        </section>

        {/* Recent Summaries Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold leading-snug">Publicações recentes</h2>
                <p className="text-muted-foreground mt-2">Últimas súmulas e jurisprudências publicadas</p>
              </div>
              <Link to="/summaries">
                <Button variant="outline" className="transition-all duration-200 active:scale-[0.98]">
                  Ver todas
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            {loading ? (
              <LoadingState type="cards" count={5} />
            ) : recentSummaries.length === 0 ? (
              <div className="text-center py-16">
                <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Nenhum documento encontrado</h3>
                <p className="text-muted-foreground">Ainda não há documentos cadastrados no sistema</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recentSummaries.map((doc, index) => (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <SummaryCard document={doc} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                Explore o acervo completo
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Acesse milhares de súmulas, jurisprudências e acórdãos com filtros avançados por tribunal, data e palavra-chave
              </p>
              <Link to="/summaries">
                <Button size="lg" className="transition-all duration-200 active:scale-[0.98]">
                  Explorar súmulas
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default DashboardPage;
