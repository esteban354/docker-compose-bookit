import StatusBadge from './StatusBadge';
import dayjs from 'dayjs';
import api from '../api/axios';

export default function AppointmentTable({ appointments, onUpdate }) {
    
    const handleStatusChange = async (id, status) => {
        try {
            await api.patch(`/appointments/${id}/status`, { status });
            onUpdate();
        } catch(e) {
            alert(e.message || 'Error al actualizar estado');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('¿Seguro quieres eliminar esta cita?')) return;
        try {
            await api.delete(`/appointments/${id}`);
            onUpdate();
        } catch(e) {
            alert('Error al eliminar');
        }
    };

    if (appointments.length === 0) {
        return <div className="text-[10px] uppercase font-bold tracking-widest text-center py-20 border border-dashed border-gray-200 text-gray-400">Sin registros</div>;
    }

    return (
        <div className="overflow-x-auto w-full">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-gray-100">
                        <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Cliente</th>
                        <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Horario</th>
                        <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Servicio</th>
                        <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Estado</th>
                        <th className="py-4 text-right text-[10px] font-bold uppercase tracking-widest text-gray-400">Control</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                    {appointments.map(a => (
                        <tr key={a.id} className="group hover:bg-gray-50 transition-colors">
                            <td className="py-4">
                                <div className="text-xs font-bold uppercase">{a.clientName}</div>
                                <div className="text-[10px] text-gray-400">{a.clientEmail}</div>
                            </td>
                            <td className="py-4">
                                <div className="text-xs font-medium">{dayjs(a.date).format('DD MMM')}</div>
                                <div className="text-[10px] text-gray-400">{a.time}</div>
                            </td>
                            <td className="py-4">
                                <span className="text-xs uppercase font-medium">{a.service?.name}</span>
                            </td>
                            <td className="py-4">
                                <StatusBadge status={a.status} />
                            </td>
                            <td className="py-4 text-right space-x-2">
                                {a.status === 'PENDING' && (
                                    <div className="inline-flex gap-2">
                                        <button onClick={() => handleStatusChange(a.id, 'DONE')} 
                                            className="text-[9px] font-bold uppercase tracking-widest hover:underline">Completar</button>
                                        <button onClick={() => handleStatusChange(a.id, 'CANCELLED')} 
                                            className="text-[9px] font-bold uppercase tracking-widest text-red-500 hover:underline">Cancelar</button>
                                        <button onClick={() => handleDelete(a.id)} 
                                            className="text-[9px] font-bold uppercase tracking-widest text-gray-300 hover:text-black">X</button>
                                    </div>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
