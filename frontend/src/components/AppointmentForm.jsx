import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function AppointmentForm({ onAppointmentCreated }) {
    const [services, setServices] = useState([]);
    const [formData, setFormData] = useState({
        clientName: '',
        clientEmail: '',
        date: '',
        time: '',
        serviceId: ''
    });
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        api.get('/services').then(data => setServices(data)).catch(console.error);
    }, []);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);
        try {
            await api.post('/appointments', formData);
            setFormData({ clientName: '', clientEmail: '', date: '', time: '', serviceId: '' });
            onAppointmentCreated();
        } catch (err) {
            setError(err.message || 'Error al crear la cita');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <h2 className="text-xs font-bold uppercase tracking-tighter border-b border-black pb-2">Agendar Cita</h2>
            {error && <div className="text-red-500 text-[10px] uppercase font-bold">{error}</div>}
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-gray-400">Nombre</label>
                    <input required type="text" name="clientName" value={formData.clientName} onChange={handleChange} 
                        className="w-full border border-gray-200 p-2 text-sm focus:border-black outline-none transition-all placeholder-gray-300" placeholder="Nombre completo" />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-gray-400">Email</label>
                    <input required type="email" name="clientEmail" value={formData.clientEmail} onChange={handleChange} 
                        className="w-full border border-gray-200 p-2 text-sm focus:border-black outline-none transition-all placeholder-gray-300" placeholder="email@ejemplo.com" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase text-gray-400">Fecha</label>
                        <input required type="date" name="date" value={formData.date} onChange={handleChange} 
                            className="w-full border border-gray-200 p-2 text-sm focus:border-black outline-none transition-all" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase text-gray-400">Hora</label>
                        <input required type="time" name="time" value={formData.time} onChange={handleChange} 
                            className="w-full border border-gray-200 p-2 text-sm focus:border-black outline-none transition-all" />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-gray-400">Servicio</label>
                    <select required name="serviceId" value={formData.serviceId} onChange={handleChange} 
                        className="w-full border border-gray-200 p-2 text-sm focus:border-black outline-none transition-all bg-transparent">
                        <option value="">Seleccionar...</option>
                        {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                </div>
                <button type="submit" disabled={submitting} 
                    className="w-full border border-black text-black font-bold text-xs py-3 uppercase tracking-widest hover:bg-black hover:text-white transition-all disabled:opacity-30">
                    {submitting ? 'Enviando...' : 'Confirmar Reserva'}
                </button>
            </form>
        </div>
    );
}
