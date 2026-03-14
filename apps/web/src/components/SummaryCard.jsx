
import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const SummaryCard = ({ document }) => {
  const formattedDate = format(new Date(document.data_publicacao), "dd 'de' MMMM 'de' yyyy", { locale: ptBR });

  return (
    <Card className="border-border hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <Badge variant="secondary" className="font-medium">
            {document.tribunal}
          </Badge>
          <span className="text-sm text-muted-foreground whitespace-nowrap">{document.numero}</span>
        </div>
        <h3 className="text-lg font-semibold leading-snug line-clamp-2">{document.titulo}</h3>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground line-clamp-3">{document.conteudo || 'Sem conteúdo disponível'}</p>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-3 pt-4 border-t mt-auto">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <FileText className="h-4 w-4" />
          <span>{formattedDate}</span>
        </div>
        <Link to={`/summaries/${document.id}`}>
          <Button size="sm" className="transition-all duration-200 active:scale-[0.98]">
            Ver detalhes
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default SummaryCard;
