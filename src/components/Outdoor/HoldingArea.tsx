import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Edit, Trash2 } from 'lucide-react';

const holdingData = [
  { id: 1, batch: 'BTH-2024-001', quantity: 2200, dateEntered: '2024-11-05', age: 10, health: 'Excellent', remarks: 'Ready for dispatch' },
  { id: 2, batch: 'BTH-2024-003', quantity: 1750, dateEntered: '2024-10-28', age: 18, health: 'Good', remarks: 'Customer payment pending' },
  { id: 3, batch: 'BTH-2024-006', quantity: 3100, dateEntered: '2024-10-20', age: 26, health: 'Fair', remarks: 'Ageing, priority dispatch' },
  { id: 4, batch: 'BTH-2024-009', quantity: 1500, dateEntered: '2024-11-10', age: 5, health: 'Excellent', remarks: 'Recently hardened' },
  { id: 5, batch: 'BTH-2024-012', quantity: 2800, dateEntered: '2024-10-15', age: 31, health: 'Poor', remarks: 'Urgent - Quality degrading' }
];

export function HoldingArea() {
  const getHealthColor = (health: string) => {
    switch (health) {
      case 'Excellent':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Good':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Fair':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Poor':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getAgeColor = (age: number) => {
    if (age <= 7) return 'bg-green-100 text-green-700';
    if (age <= 21) return 'bg-blue-100 text-blue-700';
    if (age <= 28) return 'bg-amber-100 text-amber-700';
    return 'bg-red-100 text-red-700';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-5 gap-4">
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <p className="text-xs text-green-700">Excellent Health</p>
            <p className="text-2xl text-green-900 mt-1">2</p>
            <p className="text-xs text-green-600 mt-1">batches</p>
          </CardContent>
        </Card>
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <p className="text-xs text-blue-700">Good Health</p>
            <p className="text-2xl text-blue-900 mt-1">1</p>
            <p className="text-xs text-blue-600 mt-1">batch</p>
          </CardContent>
        </Card>
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-4">
            <p className="text-xs text-amber-700">Fair Health</p>
            <p className="text-2xl text-amber-900 mt-1">1</p>
            <p className="text-xs text-amber-600 mt-1">batch</p>
          </CardContent>
        </Card>
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-4">
            <p className="text-xs text-red-700">Poor Health</p>
            <p className="text-2xl text-red-900 mt-1">1</p>
            <p className="text-xs text-red-600 mt-1">urgent</p>
          </CardContent>
        </Card>
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="p-4">
            <p className="text-xs text-purple-700">Total Plants</p>
            <p className="text-2xl text-purple-900 mt-1">11,350</p>
            <p className="text-xs text-purple-600 mt-1">in holding</p>
          </CardContent>
        </Card>
      </div>

      {/* Holding Area Table */}
      <Card>
        <CardHeader>
          <CardTitle>Holding Area Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Batch Name</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Quantity</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Date Entered</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Age in Holding</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Health Status</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Remarks</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {holdingData.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {item.batch}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">{item.quantity.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm">{item.dateEntered}</td>
                    <td className="px-4 py-3 text-sm">
                      <Badge className={getAgeColor(item.age)}>
                        {item.age} days
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline" className={getHealthColor(item.health)}>
                        {item.health}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{item.remarks}</td>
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

      {/* Alert Section */}
      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="text-red-900">Priority Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-red-200">
              <div>
                <p className="text-sm">Batch BTH-2024-012</p>
                <p className="text-xs text-gray-600">31 days in holding - Quality degrading</p>
              </div>
              <Badge className="bg-red-100 text-red-700">Urgent</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-amber-200">
              <div>
                <p className="text-sm">Batch BTH-2024-006</p>
                <p className="text-xs text-gray-600">26 days in holding - Priority dispatch recommended</p>
              </div>
              <Badge className="bg-amber-100 text-amber-700">Warning</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
