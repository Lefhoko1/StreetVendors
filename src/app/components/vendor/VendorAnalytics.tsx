import { ArrowLeft, TrendingUp, Package, DollarSign, Users } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface VendorAnalyticsProps {
  onBack: () => void;
}

export function VendorAnalytics({ onBack }: VendorAnalyticsProps) {
  const weeklyData = [
    { day: 'Mon', sales: 35000 },
    { day: 'Tue', sales: 42000 },
    { day: 'Wed', sales: 38000 },
    { day: 'Thu', sales: 51000 },
    { day: 'Fri', sales: 48000 },
    { day: 'Sat', sales: 62000 },
    { day: 'Sun', sales: 55000 },
  ];

  const topProducts = [
    { name: 'Nzamele - Passion Fruit', sold: 145, revenue: 43500 },
    { name: 'Coca Cola 500ml', sold: 98, revenue: 49000 },
    { name: 'Samosa (3pcs)', sold: 76, revenue: 45600 },
    { name: 'Chapati', sold: 65, revenue: 13000 },
  ];

  const stats = [
    {
      label: 'Weekly Revenue',
      value: '331,000 RWF',
      change: '+12%',
      icon: DollarSign,
      color: 'text-green-600 bg-green-50',
    },
    {
      label: 'Products Sold',
      value: '384',
      change: '+8%',
      icon: Package,
      color: 'text-blue-600 bg-blue-50',
    },
    {
      label: 'Customer Visits',
      value: '127',
      change: '+15%',
      icon: Users,
      color: 'text-purple-600 bg-purple-50',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-[#2E8B57] text-white p-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">Business Analytics</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium text-green-600">{stat.change}</span>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Weekly Sales Chart */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-[#2E8B57]" />
            <h2 className="font-semibold text-gray-900">Weekly Sales</h2>
          </div>
          
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#2E8B57"
                strokeWidth={3}
                dot={{ fill: '#2E8B57', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Selling Products */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-900 mb-3">Top Selling Products</h2>
          <div className="space-y-3">
            {topProducts.map((product, index) => (
              <div
                key={product.name}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <div className="w-8 h-8 bg-[#FFC145] rounded-full flex items-center justify-center font-bold text-gray-900">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{product.name}</p>
                  <p className="text-xs text-gray-600">{product.sold} sold</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-[#2E8B57]">
                    {product.revenue.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-600">RWF</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights */}
        <div className="bg-gradient-to-br from-[#2E8B57] to-[#256e47] text-white rounded-xl p-4">
          <h3 className="font-semibold mb-2">💡 Business Insights</h3>
          <ul className="space-y-1 text-sm text-white/90">
            <li>• Your best day is Saturday with 62,000 RWF in sales</li>
            <li>• Nzamele products are your top performers</li>
            <li>• Customer visits increased by 15% this week</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
