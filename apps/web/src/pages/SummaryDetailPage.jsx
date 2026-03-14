
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import LoadingState from '@/components/LoadingState.jsx';
import { ArrowLeft, ExternalLink, Calendar, Building2, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { fetchSummaryById } from '@/lib/apiClient';

const SummaryDetailPage = () => {
  const { id } = useParams();
  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        setLoading(true);
        const doc = await fetchSummaryById(id);
        setDocument(doc);
      } catch (err) {
        console.error('Error fetching document:', err);
        setError('Documento não encontrado');
      } finally {
        setLoading(false);
      }
    };

    fetchDocument();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <LoadingState type="detail" />
        </div>
      </div>
    );
  }

  if (error || !document) {
    return (
      <>
        <Helmet>
          <title>Documento não encontrado - Radar Jurídico</title>
        </Helmet>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Documento não encontrado</h1>
            <p className="text-muted-foreground mb-6">O documento solicitado não existe ou foi removido</p>
            <Link to="/summaries">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar para súmulas
              </Button>
            </Link>
          </div>
        </div>
      </>
    );
  }

  const formattedDate = format(new Date(document.data_publicacao), "dd 'de' MMMM 'de' yyyy", { locale: ptBR });

  return (
    <>
      <Helmet>
        <title>{`${document.numero} - ${document.tribunal} - Radar Jurídico`}</title>
        <meta name="description" content={document.titulo} />
      </Helmet>

      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Back Button */}
          <Link to="/summaries">
            <Button variant="ghost" className="mb-6 transition-all duration-200 hover:bg-accent">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar para súmulas
            </Button>
          </Link>

          {/* Document Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="secondary" className="text-base px-3 py-1">
                {document.tribunal}
              </Badge>
              <span className="text-muted-foreground">{document.numero}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
              {document.titulo}
            </h1>
          </div>

          {/* Document Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Data de publicação</p>
                    <p className="font-semibold">{formattedDate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Tribunal</p>
                    <p className="font-semibold">{document.tribunal}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Document Content */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">Conteúdo</h2>
              <div className="prose prose-slate max-w-none">
                {document.conteudo ? (
                  <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                    {document.conteudo}
                  </p>
                ) : (
                  <p className="text-muted-foreground italic">
                    Conteúdo não disponível para este documento
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* External Link */}
          {document.link_fonte && (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold mb-1">Fonte original</h3>
                    <p className="text-sm text-muted-foreground">
                      Acesse o documento no site oficial
                    </p>
                  </div>
                  <a
                    href={document.link_fonte}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="transition-all duration-200 active:scale-[0.98]">
                      Acessar fonte
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  );
};

export default SummaryDetailPage;
