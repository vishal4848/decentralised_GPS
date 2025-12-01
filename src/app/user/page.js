'use client'
import { useState, useEffect } from 'react'
import VehicleMap from '@/components/VehicleMap'
import VehicleList from '@/components/VehicleList'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin, Users, LogOut, RefreshCw } from 'lucide-react'

// Mock data for vehicles
const mockVehicles = [
    {
        id: 1,
        name: 'Buggie 1',
        licensePlate: 'IIT JAMMU',
        latitude: 32.800825,
        longitude: 74.891560,
        speed: 0,
        status: 'idle',
        lastUpdate: '2 min ago'
    },
    {
        id: 2,
        name: 'Buggie 2',
        licensePlate: 'IIT JAMMU',
        latitude: 32.801224,
        longitude: 74.890486,
        speed: 0,
        status: 'idle',
        lastUpdate: '5 min ago'
    },
    {
        id: 3,
        name: 'Buggie 3',
        licensePlate: 'IIT JAMMU',
        latitude: 32.802132,
        longitude: 74.888541,
        speed: 0,
        status: 'idle',
        lastUpdate: '1 min ago'
    },
    {
        id: 4,
        name: 'Buggie 4',
        licensePlate: 'IIT JAMMU',
        latitude: 32.801581,
        longitude: 74.895930,
        speed: 0,
        status: 'idle',
        lastUpdate: '1 min ago'
    }
]

export default function UserPage() {
    const [vehicles, setVehicles] = useState(mockVehicles)
    const [selectedVehicle, setSelectedVehicle] = useState(mockVehicles[0])
    const [isLoading, setIsLoading] = useState(false)

    const refreshData = async () => {
        setIsLoading(true)
        // Simulate API call
        setTimeout(() => {
            setVehicles(prev => prev.map(vehicle => ({
                ...vehicle,
                lastUpdate: 'Just now'
            })))
            setIsLoading(false)
        }, 1000)
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <MapPin className="h-8 w-8 text-blue-600" />
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">GPS Tracker</h1>
                                <p className="text-sm text-gray-500">User Dashboard</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Button
                                onClick={refreshData}
                                disabled={isLoading}
                                variant="outline"
                                className="flex items-center space-x-2"
                            >
                                <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                                <span>Refresh</span>
                            </Button>
                            <Button variant="outline" className="flex items-center space-x-2">
                                <LogOut className="h-4 w-4" />
                                <span>Logout</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        <VehicleList
                            vehicles={vehicles}
                            onVehicleSelect={setSelectedVehicle}
                        />

                        {/* Stats Card */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Fleet Overview</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Total Vehicles</span>
                                    <span className="font-semibold">{vehicles.length}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Active</span>
                                    <span className="font-semibold text-green-600">
                                        {vehicles.filter(v => v.status === 'moving').length}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Idle</span>
                                    <span className="font-semibold text-yellow-600">
                                        {vehicles.filter(v => v.status === 'idle').length}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Map */}
                    <div className="lg:col-span-3">
                        <Card className="h-[600px]">
                            <CardHeader>
                                <CardTitle>
                                    Live Tracking - {selectedVehicle?.name}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="h-[calc(100%-80px)] p-0">
                                <VehicleMap
                                    vehicles={vehicles}
                                    center={[selectedVehicle?.latitude, selectedVehicle?.longitude]}
                                />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    )
}