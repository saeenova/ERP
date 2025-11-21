import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Edit, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

const contaminationData = [
  { id: 1, date: '2024-11-15', batch: 'BTH-2024-002', location: 'T-A / B-1 / R-2', type: 'Pest infestation', affected: 45, action: 'Pesticide treatment applied', notes: 'Monitoring closely' },
  { id: 2, date: '2024-11-14', batch: 'BTH-2024-005', location: 'T-C / B-2 / R-4', type: 'Disease', affected: 120, action: 'Isolated and treated', notes: 'Fungal disease detected' },
  { id: 3, date: '2024-11-12', batch: 'BTH-2024-008', location: 'T-B / B-3 / R-1', type: 'Physical damage', affected: 30, action: 'Removed damaged plants', notes: 'Wind damage' }
];

export function OutdoorContamination() {
  return (
    <div className="p-6 space-y-6">
      {/* Entry Form */}
      <Card>
        <CardHeader>
          <CardTitle>Record Contamination / Issue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Date</Label>
              <Input type="date" />
            </div>
            <div className="space-y-2">
              <Label>Batch</Label>
              <Input placeholder="BTH-2024-001" />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input placeholder="T-A / B-1 / R-2" />
            </div>
            <div className="space-y-2">
              <Label>Contamination Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pest">Pest Infestation</SelectItem>
                  <SelectItem value="disease">Disease</SelectItem>
                  <SelectItem value="physical">Physical Damage</SelectItem>
                  <SelectItem value="bacterial">Bacterial</SelectItem>
                  <SelectItem value="fungal">Fungal</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Affected Plants</Label>
              <Input type="number" placeholder="45" />
            </div>
            <div className="space-y-2">
              <Label>Action Taken</Label>
              <Input placeholder="Treatment applied" />
            </div>
            <div className="space-y-2 col-span-3">
              <Label>Notes</Label>
              <Textarea placeholder="Add detailed notes..." rows={3} />
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <Button className="bg-red-600 hover:bg-red-700">
              Record Issue
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Contamination History Table */}
      <Card>
        <CardHeader>
          <CardTitle>Contamination & Issues Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Date</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Batch</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Location</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Type</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Affected Plants</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Action Taken</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Notes</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {contaminationData.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">{item.date}</td>
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {item.batch}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline">{item.location}</Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge className={
                        item.type === 'Pest infestation' ? 'bg-red-100 text-red-700' :
                        item.type === 'Disease' ? 'bg-orange-100 text-orange-700' :
                        'bg-amber-100 text-amber-700'
                      }>
                        {item.type}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge className="bg-red-100 text-red-700">{item.affected}</Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">{item.action}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{item.notes}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
