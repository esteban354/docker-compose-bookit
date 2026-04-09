import { useState, useEffect } from 'react';
import api from '../api/axios';
import ServiceList from '../components/ServiceList';
import AppointmentForm from '../components/AppointmentForm';
import AppointmentTable from '../components/AppointmentTable';

export default function Home() {
    const [appointments, setAppointments] = useState([]);
    const [statusFilter, setStatusFilter] = useState('');

    const fetchAppointments = async () => {
        try {
            const endpoint = statusFilter ? `/appointments?status=${statusFilter}` : '/appointments';
            const data = await api.get(endpoint);
            setAppointments(data);
        } catch(e) {
            console.error('Error fetching appointments', e);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, [statusFilter]);

    return (
        <div className="max-w-5xl mx-auto px-6 py-12">
            <header className="mb-16">
                <h1 className="text-3xl font-light uppercase tracking-widest text-black">BookIt</h1>
                <div className="h-px bg-black w-12 mt-2"></div>
                <p className="text-gray-400 text-sm mt-4">Sistema de Reservas / Minimalist Interface</p>
            </header>

            <main className="space-y-16">
                <section>
                    <ServiceList />
                </section>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    <div className="md:col-span-4">
                        <AppointmentForm onAppointmentCreated={fetchAppointments} />
                    </div>
                    
                    <div className="md:col-span-8 space-y-8">
                        <div className="flex items-center justify-between border-b border-black pb-2">
                            <h2 className="text-sm font-bold uppercase tracking-tighter">Citas Registradas</h2>
                            <select 
                                value={statusFilter} 
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="text-xs uppercase font-medium bg-transparent outline-none cursor-pointer"
                            >
                                <option value="">Todas</option>
                                <option value="PENDING">Pendientes</option>
                                <option value="DONE">Atendidas</option>
                                <option value="CANCELLED">Canceladas</option>
                            </select>
                        </div>
                        <AppointmentTable appointments={appointments} onUpdate={fetchAppointments} />
                    </div>
                </div>
            </main>
        </div>
    );
}
