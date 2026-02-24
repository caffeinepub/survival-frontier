import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

interface ServerFiltersProps {
  filters: {
    difficulty: string;
    mapType: string;
    availability: string;
  };
  onFiltersChange: (filters: any) => void;
}

export default function ServerFilters({ filters, onFiltersChange }: ServerFiltersProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="space-y-2">
        <Label>Difficulty</Label>
        <Select
          value={filters.difficulty}
          onValueChange={(value) => onFiltersChange({ ...filters, difficulty: value })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Difficulties</SelectItem>
            <SelectItem value="Easy">Easy</SelectItem>
            <SelectItem value="Normal">Normal</SelectItem>
            <SelectItem value="Hard">Hard</SelectItem>
            <SelectItem value="Extreme">Extreme</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Map Type</Label>
        <Select value={filters.mapType} onValueChange={(value) => onFiltersChange({ ...filters, mapType: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Maps</SelectItem>
            <SelectItem value="Forest">Forest</SelectItem>
            <SelectItem value="Plains">Plains</SelectItem>
            <SelectItem value="Mountains">Mountains</SelectItem>
            <SelectItem value="Mixed">Mixed Biomes</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Availability</Label>
        <Select
          value={filters.availability}
          onValueChange={(value) => onFiltersChange({ ...filters, availability: value })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Servers</SelectItem>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="full">Full</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
