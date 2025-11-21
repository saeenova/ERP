import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { CheckCircle2, Circle, AlertCircle, Droplets, Bug, ArrowRightLeft } from 'lucide-react';

const timelineEvents = [
  { id: 1, date: '2024-10-15', type: 'primary', title: 'Primary Hardening Started', location: 'Tunnel A / Bed 1 / Row 2', details: '2400 plants, 104 cavity', status: 'completed' },
  { id: 2, date: '2024-10-22', type: 'fertilization', title: 'Fertilization Applied', details: 'NPK 19-19-19, 5 kg', operator: 'Amit Shah', status: 'completed' },
  { id: 3, date: '2024-10-29', type: 'secondary', title: 'Secondary Hardening Transfer', location: 'From T-A/B-1/R-2 → To T-B/B-4/R-1', details: '2350 plants transferred', status: 'completed' },
  { id: 4, date: '2024-11-02', type: 'contamination', title: 'Pest Infestation Detected', details: '45 plants affected, pesticide applied', status: 'resolved' },
  { id: 5, date: '2024-11-05', type: 'shifting', title: 'Location Shift', location: 'T-B/B-4/R-1 → T-B/B-5/R-3', details: 'Better sunlight exposure', status: 'completed' },
  { id: 6, date: '2024-11-08', type: 'fertilization', title: 'Foliar Spray', details: 'Micronutrient mix, 2 L', operator: 'Priya Patel', status: 'completed' },
  { id: 7, date: '2024-11-12', type: 'holding', title: 'Moved to Holding Area', details: '2305 plants ready for dispatch', status: 'active' },
  { id: 8, date: 'Pending', type: 'dispatch', title: 'Awaiting Dispatch', details: 'Order confirmed, vehicle pending', status: 'pending' }
];

export function BatchTimeline() {
  const getEventIcon = (type: string, status: string) => {
    if (status === 'pending') return <Circle className="w-5 h-5 text-gray-400" />;
    if (status === 'active') return <Circle className="w-5 h-5 text-green-600 fill-green-600" />;
    if (status === 'resolved') return <AlertCircle className="w-5 h-5 text-amber-600" />;
    
    switch (type) {
      case 'fertilization':
        return <Droplets className="w-5 h-5 text-green-600" />;
      case 'contamination':
        return <Bug className="w-5 h-5 text-red-600" />;
      case 'shifting':
      case 'secondary':
        return <ArrowRightLeft className="w-5 h-5 text-blue-600" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
    }
  };

  const getEventColor = (type: string, status: string) => {
    if (status === 'pending') return 'border-gray-300 bg-gray-50';
    if (status === 'active') return 'border-green-300 bg-green-50';
    
    switch (type) {
      case 'contamination':
        return 'border-red-300 bg-red-50';
      case 'fertilization':
        return 'border-green-300 bg-green-50';
      case 'shifting':
      case 'secondary':
        return 'border-blue-300 bg-blue-50';
      default:
        return 'border-gray-300 bg-gray-50';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Batch Selection */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Batch Timeline</CardTitle>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Select Batch:</span>
              <Select defaultValue="BTH-2024-001">
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="BTH-2024-001">BTH-2024-001</SelectItem>
                  <SelectItem value="BTH-2024-002">BTH-2024-002</SelectItem>
                  <SelectItem value="BTH-2024-003">BTH-2024-003</SelectItem>
                  <SelectItem value="BTH-2024-004">BTH-2024-004</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-gray-600">Batch Code</p>
              <p className="text-sm text-gray-900 mt-1">BTH-2024-001</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Crop</p>
              <p className="text-sm text-gray-900 mt-1">Banana</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Current Quantity</p>
              <p className="text-sm text-gray-900 mt-1">2,305 plants</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Status</p>
              <Badge className="bg-green-100 text-green-700 mt-1">In Holding</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Event Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>

            {/* Timeline Events */}
            <div className="space-y-6">
              {timelineEvents.map((event, index) => (
                <div key={event.id} className="relative flex gap-6">
                  {/* Icon */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-12 h-12 bg-white rounded-full border-2 border-gray-200 flex items-center justify-center">
                      {getEventIcon(event.type, event.status)}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-8">
                    <div className={`p-4 rounded-lg border-2 ${getEventColor(event.type, event.status)}`}>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="text-sm text-gray-900">{event.title}</h4>
                          <p className="text-xs text-gray-600 mt-1">{event.date}</p>
                        </div>
                        <Badge variant="outline" className={
                          event.status === 'completed' ? 'bg-green-100 text-green-700' :
                          event.status === 'active' ? 'bg-blue-100 text-blue-700' :
                          event.status === 'resolved' ? 'bg-amber-100 text-amber-700' :
                          'bg-gray-100 text-gray-700'
                        }>
                          {event.status}
                        </Badge>
                      </div>
                      {event.location && (
                        <p className="text-sm text-gray-700 mt-2">
                          <span className="text-xs text-gray-500">Location:</span> {event.location}
                        </p>
                      )}
                      {event.details && (
                        <p className="text-sm text-gray-700 mt-1">
                          <span className="text-xs text-gray-500">Details:</span> {event.details}
                        </p>
                      )}
                      {event.operator && (
                        <p className="text-sm text-gray-700 mt-1">
                          <span className="text-xs text-gray-500">Operator:</span> {event.operator}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-gray-600">Total Duration</p>
            <p className="text-xl text-gray-900 mt-1">28 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-gray-600">Survival Rate</p>
            <p className="text-xl text-green-600 mt-1">96.04%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-gray-600">Total Events</p>
            <p className="text-xl text-gray-900 mt-1">8</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-gray-600">Issues Resolved</p>
            <p className="text-xl text-amber-600 mt-1">1</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
