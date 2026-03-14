
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

const FilterBar = ({ filters, onFilterChange, onClearFilters }) => {
  const tribunals = ['STF', 'STJ', 'TJSP', 'TJRJ', 'TJMG', 'TST', 'TRF1', 'TRF2', 'TRF3'];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);
  const months = [
    { value: '01', label: 'Janeiro' },
    { value: '02', label: 'Fevereiro' },
    { value: '03', label: 'Março' },
    { value: '04', label: 'Abril' },
    { value: '05', label: 'Maio' },
    { value: '06', label: 'Junho' },
    { value: '07', label: 'Julho' },
    { value: '08', label: 'Agosto' },
    { value: '09', label: 'Setembro' },
    { value: '10', label: 'Outubro' },
    { value: '11', label: 'Novembro' },
    { value: '12', label: 'Dezembro' },
  ];

  const hasActiveFilters = filters.tribunal || filters.month || filters.year;

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1 w-full">
        <Select value={filters.tribunal} onValueChange={(value) => onFilterChange('tribunal', value)}>
          <SelectTrigger className="bg-background text-foreground">
            <SelectValue placeholder="Tribunal" />
          </SelectTrigger>
          <SelectContent>
            {tribunals.map((tribunal) => (
              <SelectItem key={tribunal} value={tribunal}>
                {tribunal}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.month} onValueChange={(value) => onFilterChange('month', value)}>
          <SelectTrigger className="bg-background text-foreground">
            <SelectValue placeholder="Mês" />
          </SelectTrigger>
          <SelectContent>
            {months.map((month) => (
              <SelectItem key={month.value} value={month.value}>
                {month.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.year} onValueChange={(value) => onFilterChange('year', value)}>
          <SelectTrigger className="bg-background text-foreground">
            <SelectValue placeholder="Ano" />
          </SelectTrigger>
          <SelectContent>
            {years.map((year) => (
              <SelectItem key={year} value={year.toString()}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={onClearFilters}
          className="whitespace-nowrap transition-all duration-200 hover:bg-destructive hover:text-destructive-foreground"
        >
          <X className="h-4 w-4 mr-2" />
          Limpar filtros
        </Button>
      )}
    </div>
  );
};

export default FilterBar;
