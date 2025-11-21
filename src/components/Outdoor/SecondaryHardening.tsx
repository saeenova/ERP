import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Plus, Edit, Trash2, ArrowRight } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

const secondaryData = [
  { id: 1, date: '2024-11-15', batch: 'BTH-2024-001', tunnelFrom: 'A', tunnelTo: 'B', bedFrom: '1', bedTo: '4', rowFrom: '2', rowTo: '1', cavity: '104', plants: 2200, notes: 'Plants hardened well' },
  { id: 2, date: '2024-11-14', batch: 'BTH-2024-003', tunnelFrom: 'B', tunnelTo: 'C', bedFrom: '3', bedTo: '2', rowFrom: '4', rowTo: '3', cavity: '72', plants: 1750, notes: 'Good progress' },
  { id: 3, date: '2024-11-13', batch: 'BTH-2024-007', tunnelFrom: 'A', tunnelTo: 'A', bedFrom: '2', bedTo: '5', rowFrom: '1', rowTo: '4', cavity: '104', plants: 3100, notes: 'Same tunnel transfer' }
];

export function SecondaryHardening() {
  return (
    <div className="p-6 space-y-6">
      {/* Entry Form */}
      <Card>
        <CardHeader>
          <CardTitle>Add Secondary Hardening Transfer</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Transfer Date</Label>
              <Input type="date" />
            </div>
            <div className="space-y-2">
              <Label>Batch</Label>
              <Input placeholder="BTH-2024-001" />
            </div>
            <div className="space-y-2 col-span-2"></div>

            {/* From Location */}
            <div className="space-y-2">
              <Label>Tunnel (From)</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A">Tunnel A</SelectItem>
                  <SelectItem value="B">Tunnel B</SelectItem>
                  <SelectItem value="C">Tunnel C</SelectItem>
                  <SelectItem value="D">Tunnel D</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Bed (From)</Label>
              <Input type="number" placeholder="1" />
            </div>
            <div className="space-y-2">
              <Label>Row (From)</Label>
              <Input type="number" placeholder="1" />
            </div>
            <div className="space-y-2 flex items-end justify-center">
              <ArrowRight className="w-6 h-6 text-green-600" />
            </div>

            {/* To Location */}
            <div className="space-y-2">
              <Label>Tunnel (To)</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A">Tunnel A</SelectItem>
                  <SelectItem value="B">Tunnel B</SelectItem>
                  <SelectItem value="C">Tunnel C</SelectItem>
                  <SelectItem value="D">Tunnel D</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Bed (To)</Label>
              <Input type="number" placeholder="1" />
            </div>
            <div className="space-y-2">
              <Label>Row (To)</Label>
              <Input type="number" placeholder="1" />
            </div>
            <div className="space-y-2"></div>

            <div className="space-y-2">
              <Label>Cavity</Label>
              <Input type="number" placeholder="104" />
            </div>
            <div className="space-y-2">
              <Label>Number of Plants</Label>
              <Input type="number" placeholder="2200" />
            </div>
            <div className="space-y-2 col-span-2">
              <Label>Notes</Label>
              <Textarea placeholder="Add transfer notes..." rows={1} />
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Transfer
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Transfers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Secondary Hardening Transfers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Date</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Batch</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">From Location</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600"></th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">To Location</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Cavity</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Plants</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Notes</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {secondaryData.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">{item.date}</td>
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {item.batch}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        T{item.tunnelFrom} / B{item.bedFrom} / R{item.rowFrom}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <ArrowRight className="w-4 h-4 text-gray-400 mx-auto" />
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700">
                        T{item.tunnelTo} / B{item.bedTo} / R{item.rowTo}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">{item.cavity}</td>
                    <td className="px-4 py-3 text-sm">{item.plants.toLocaleString()}</td>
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
