import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Sprout, AlertTriangle, Package, TreePine } from 'lucide-react';

const tunnelData = [
  { id: 1, tunnel: 'Tunnel A', beds: 12, occupancy: 85, batches: 8, status: 'active' },
  { id: 2, tunnel: 'Tunnel B', beds: 12, occupancy: 92, batches: 10, status: 'active' },
  { id: 3, tunnel: 'Tunnel C', beds: 10, occupancy: 60, batches: 6, status: 'active' },
  { id: 4, tunnel: 'Tunnel D', beds: 10, occupancy: 45, batches: 4, status: 'maintenance' }
];

const gridLayout = [
  { tunnel: 'A', bed: 1, row: 1, status: 'primary', batch: 'BTH-001' },
  { tunnel: 'A', bed: 1, row: 2, status: 'primary', batch: 'BTH-002' },
  { tunnel: 'A', bed: 1, row: 3, status: 'secondary', batch: 'BTH-003' },
  { tunnel: 'A', bed: 1, row: 4, status: 'empty', batch: null },
  { tunnel: 'A', bed: 2, row: 1, status: 'secondary', batch: 'BTH-004' },
  { tunnel: 'A', bed: 2, row: 2, status: 'primary', batch: 'BTH-005' },
  { tunnel: 'A', bed: 2, row: 3, status: 'empty', batch: null },
  { tunnel: 'A', bed: 2, row: 4, status: 'primary', batch: 'BTH-006' }
];

export function OutdoorDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Primary Hardening</p>
                <p className="text-2xl text-gray-900 mt-1">12</p>
                <p className="text-xs text-green-600 mt-1">batches active</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TreePine className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Secondary Hardening</p>
                <p className="text-2xl text-gray-900 mt-1">8</p>
                <p className="text-xs text-blue-600 mt-1">batches active</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Sprout className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Unsold Batches</p>
                <p className="text-2xl text-gray-900 mt-1">5</p>
                <p className="text-xs text-gray-600 mt-1">in holding area</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Contamination Today</p>
                <p className="text-2xl text-gray-900 mt-1">3</p>
                <p className="text-xs text-red-600 mt-1">cases reported</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tunnel Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Tunnel Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Tunnel</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Total Beds</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Occupancy</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Active Batches</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {tunnelData.map((tunnel) => (
                  <tr key={tunnel.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {tunnel.tunnel}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">{tunnel.beds}</td>
                    <td className="px-4 py-3 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${tunnel.occupancy > 80 ? 'bg-green-600' : tunnel.occupancy > 50 ? 'bg-blue-600' : 'bg-amber-600'}`}
                            style={{ width: `${tunnel.occupancy}%` }}
                          />
                        </div>
                        <span className="text-sm">{tunnel.occupancy}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm">{tunnel.batches}</td>
                    <td className="px-4 py-3 text-sm">
                      {tunnel.status === 'active' ? (
                        <Badge className="bg-green-100 text-green-700">Active</Badge>
                      ) : (
                        <Badge className="bg-amber-100 text-amber-700">Maintenance</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Visual Map */}
      <Card>
        <CardHeader>
          <CardTitle>Tunnel A - Bed Layout (Sample)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span>Primary Hardening</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span>Secondary Hardening</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-300 rounded"></div>
                <span>Empty</span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {gridLayout.map((cell, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-2 ${
                    cell.status === 'primary'
                      ? 'bg-green-50 border-green-300'
                      : cell.status === 'secondary'
                      ? 'bg-blue-50 border-blue-300'
                      : 'bg-gray-50 border-gray-300'
                  }`}
                >
                  <div className="text-xs text-gray-600">Bed {cell.bed} - Row {cell.row}</div>
                  {cell.batch ? (
                    <div className="text-sm mt-1">{cell.batch}</div>
                  ) : (
                    <div className="text-sm text-gray-400 mt-1">Empty</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
