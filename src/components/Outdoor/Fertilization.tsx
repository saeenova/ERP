import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Edit, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

const fertilizationData = [
  { id: 1, date: '2024-11-15', batch: 'BTH-2024-001', activity: 'Fertilization', materials: 'NPK 19-19-19', quantity: '5 kg', operator: 'Amit Shah', notes: 'Weekly application' },
  { id: 2, date: '2024-11-14', batch: 'BTH-2024-002', activity: 'Pest control', materials: 'Neem oil spray', quantity: '2 L', operator: 'Priya Patel', notes: 'Preventive measure' },
  { id: 3, date: '2024-11-13', batch: 'BTH-2024-003', activity: 'Irrigation', materials: 'Water', quantity: '500 L', operator: 'Rahul Desai', notes: 'Regular watering' },
  { id: 4, date: '2024-11-12', batch: 'BTH-2024-004', activity: 'Fertilization', materials: 'Urea', quantity: '3 kg', operator: 'Neha Singh', notes: 'Nitrogen boost' }
];

export function Fertilization() {
  return (
    <div className="p-6 space-y-6">
      {/* Entry Form */}
      <Card>
        <CardHeader>
          <CardTitle>Record Fertilization & Maintenance</CardTitle>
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
              <Label>Activity Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select activity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fertilization">Fertilization</SelectItem>
                  <SelectItem value="pest-control">Pest Control</SelectItem>
                  <SelectItem value="irrigation">Irrigation</SelectItem>
                  <SelectItem value="pruning">Pruning</SelectItem>
                  <SelectItem value="weeding">Weeding</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Materials Used</Label>
              <Input placeholder="NPK 19-19-19" />
            </div>
            <div className="space-y-2">
              <Label>Quantity</Label>
              <Input placeholder="5 kg" />
            </div>
            <div className="space-y-2">
              <Label>Operator</Label>
              <Input placeholder="Enter name" />
            </div>
            <div className="space-y-2 col-span-3">
              <Label>Notes</Label>
              <Textarea placeholder="Add any notes..." rows={2} />
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <Button className="bg-green-600 hover:bg-green-700">
              Record Activity
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Activity Log Table */}
      <Card>
        <CardHeader>
          <CardTitle>Fertilization & Maintenance Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Date</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Batch</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Activity Type</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Materials Used</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Quantity</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Operator</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Notes</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {fertilizationData.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">{item.date}</td>
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {item.batch}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge className={
                        item.activity === 'Fertilization' ? 'bg-green-100 text-green-700' :
                        item.activity === 'Pest control' ? 'bg-red-100 text-red-700' :
                        item.activity === 'Irrigation' ? 'bg-blue-100 text-blue-700' :
                        'bg-purple-100 text-purple-700'
                      }>
                        {item.activity}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">{item.materials}</td>
                    <td className="px-4 py-3 text-sm">{item.quantity}</td>
                    <td className="px-4 py-3 text-sm">{item.operator}</td>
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
