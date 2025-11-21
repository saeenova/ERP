import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

const primaryData = [
  { id: 1, date: '2024-11-15', batch: 'BTH-2024-001', crop: 'Banana', tunnel: 'A', bed: '1', row: '2', cavity: '104', plants: 2400, workers: 3, waitingPeriod: '14 days', notes: 'Good acclimatization' },
  { id: 2, date: '2024-11-14', batch: 'BTH-2024-002', crop: 'Strawberry', tunnel: 'A', bed: '2', row: '1', cavity: '104', plants: 3200, workers: 4, waitingPeriod: '10 days', notes: 'Monitor closely' },
  { id: 3, date: '2024-11-13', batch: 'BTH-2024-003', crop: 'Rose', tunnel: 'B', bed: '3', row: '4', cavity: '72', plants: 1800, workers: 2, waitingPeriod: '21 days', notes: 'Excellent quality' },
  { id: 4, date: '2024-11-12', batch: 'BTH-2024-004', crop: 'Gerbera', tunnel: 'B', bed: '1', row: '3', cavity: '104', plants: 2600, workers: 3, waitingPeriod: '14 days', notes: 'Standard process' }
];

export function PrimaryHardening() {
  const [isFormExpanded, setIsFormExpanded] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    date: '',
    batch: '',
    crop: '',
    tunnel: '',
    bed: '',
    row: '',
    cavity: '',
    plants: '',
    workers: '',
    waitingPeriod: '',
    notes: ''
  });

  const handleEdit = (item: typeof primaryData[0]) => {
    setEditingId(item.id);
    setFormData({
      date: item.date,
      batch: item.batch,
      crop: item.crop.toLowerCase(),
      tunnel: item.tunnel,
      bed: item.bed.toString(),
      row: item.row.toString(),
      cavity: item.cavity.toString(),
      plants: item.plants.toString(),
      workers: item.workers.toString(),
      waitingPeriod: item.waitingPeriod,
      notes: item.notes
    });
    setIsFormExpanded(true);
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      date: '',
      batch: '',
      crop: '',
      tunnel: '',
      bed: '',
      row: '',
      cavity: '',
      plants: '',
      workers: '',
      waitingPeriod: '',
      notes: ''
    });
  };

  const handleSubmit = () => {
    // Here you would typically save the data
    console.log('Saving:', editingId ? 'Update' : 'Add', formData);
    handleCancel();
  };

  return (
    <div className="p-6 space-y-6">
      {/* Entry Form */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{editingId ? 'Edit Primary Hardening Entry' : 'Add Primary Hardening Entry'}</CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsFormExpanded(!isFormExpanded)}
            >
              {isFormExpanded ? 'Hide Form' : 'Show Form'}
            </Button>
          </div>
        </CardHeader>
        {isFormExpanded && (
          <CardContent>
            <div className="grid grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Date</Label>
                <Input 
                  type="date" 
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Batch Name</Label>
                <Input 
                  placeholder="BTH-2024-001" 
                  value={formData.batch}
                  onChange={(e) => setFormData({...formData, batch: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Crop</Label>
                <Select value={formData.crop} onValueChange={(value) => setFormData({...formData, crop: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select crop" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="banana">Banana</SelectItem>
                    <SelectItem value="strawberry">Strawberry</SelectItem>
                    <SelectItem value="rose">Rose</SelectItem>
                    <SelectItem value="gerbera">Gerbera</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Tunnel</Label>
                <Select value={formData.tunnel} onValueChange={(value) => setFormData({...formData, tunnel: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select tunnel" />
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
                <Label>Bed</Label>
                <Input 
                  type="number" 
                  placeholder="1" 
                  value={formData.bed}
                  onChange={(e) => setFormData({...formData, bed: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Row</Label>
                <Input 
                  type="number" 
                  placeholder="1" 
                  value={formData.row}
                  onChange={(e) => setFormData({...formData, row: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Cavity</Label>
                <Input 
                  type="number" 
                  placeholder="104" 
                  value={formData.cavity}
                  onChange={(e) => setFormData({...formData, cavity: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Number of Plants</Label>
                <Input 
                  type="number" 
                  placeholder="2400" 
                  value={formData.plants}
                  onChange={(e) => setFormData({...formData, plants: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Number of Workers</Label>
                <Input 
                  type="number" 
                  placeholder="3" 
                  value={formData.workers}
                  onChange={(e) => setFormData({...formData, workers: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Waiting Period</Label>
                <Input 
                  placeholder="14 days" 
                  value={formData.waitingPeriod}
                  onChange={(e) => setFormData({...formData, waitingPeriod: e.target.value})}
                />
              </div>
              <div className="space-y-2 col-span-2">
                <Label>Notes</Label>
                <Textarea 
                  placeholder="Add any notes..." 
                  rows={1} 
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              {editingId && (
                <Button variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              )}
              <Button className="bg-green-600 hover:bg-green-700" onClick={handleSubmit}>
                <Plus className="w-4 h-4 mr-2" />
                {editingId ? 'Update Entry' : 'Add Entry'}
              </Button>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Recent Entries Table */}
      <Card>
        <CardHeader>
          <CardTitle>Primary Hardening Entries</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Date</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Batch Name</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Crop</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Location</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Cavity</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Plants</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Workers</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Waiting Period</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Notes</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {primaryData.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">{item.date}</td>
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {item.batch}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">{item.crop}</td>
                    <td className="px-4 py-3 text-sm">
                      <div className="text-sm">T{item.tunnel} / B{item.bed} / R{item.row}</div>
                    </td>
                    <td className="px-4 py-3 text-sm">{item.cavity}</td>
                    <td className="px-4 py-3 text-sm">{item.plants.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm">{item.workers}</td>
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline">{item.waitingPeriod}</Badge>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{item.notes}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="h-8 w-8 p-0"
                          onClick={() => handleEdit(item)}
                        >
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
