import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Edit, Trash2, ArrowRight } from 'lucide-react';

const shiftingData = [
  { id: 1, date: '2024-11-15', batch: 'BTH-2024-002', oldLocation: 'T-A / B-1 / R-2', newLocation: 'T-B / B-3 / R-1', plants: 2800, reason: 'Better sunlight', notes: 'Plants showing good growth' },
  { id: 2, date: '2024-11-14', batch: 'BTH-2024-005', oldLocation: 'T-C / B-2 / R-4', newLocation: 'T-C / B-5 / R-2', plants: 1500, reason: 'Space optimization', notes: 'Routine shifting' },
  { id: 3, date: '2024-11-13', batch: 'BTH-2024-008', oldLocation: 'T-B / B-4 / R-1', newLocation: 'T-A / B-2 / R-3', plants: 3200, reason: 'Temperature control', notes: 'Moved to cooler section' }
];

export function ShiftingRegister() {
  return (
    <div className="p-6 space-y-6">
      {/* Entry Form */}
      <Card>
        <CardHeader>
          <CardTitle>Record Shifting</CardTitle>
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
              <Label>Number of Plants</Label>
              <Input type="number" placeholder="2800" />
            </div>
            <div className="space-y-2">
              <Label>Old Location</Label>
              <Input placeholder="T-A / B-1 / R-2" />
            </div>
            <div className="space-y-2">
              <Label>New Location</Label>
              <Input placeholder="T-B / B-3 / R-1" />
            </div>
            <div className="space-y-2">
              <Label>Reason</Label>
              <Input placeholder="Better sunlight" />
            </div>
            <div className="space-y-2 col-span-3">
              <Label>Notes</Label>
              <Textarea placeholder="Add any notes..." rows={2} />
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <Button className="bg-green-600 hover:bg-green-700">
              Record Shifting
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Shifting History Table */}
      <Card>
        <CardHeader>
          <CardTitle>Shifting History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Date</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Batch</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Old Location</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600"></th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">New Location</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Plants</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Reason</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Notes</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {shiftingData.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">{item.date}</td>
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {item.batch}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline" className="bg-amber-50 text-amber-700">
                        {item.oldLocation}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <ArrowRight className="w-4 h-4 text-green-600 mx-auto" />
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        {item.newLocation}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">{item.plants.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm">{item.reason}</td>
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
