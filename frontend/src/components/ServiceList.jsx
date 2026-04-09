import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function ServiceList() {
    const [services, setServices] = useState([]);

    useEffect(() => {
        api.get('/services').then(data => setServices(data)).catch(console.error);
    }, []);

    return (
        <div className="space-y-6">
            <h2 className="text-xs font-bold uppercase tracking-tighter border-b border-black pb-2 w-full">Servicios Disponibles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {services.map(s => (
                    <div key={s.id} className="border border-gray-200 p-4 transition-colors hover:border-black">
                        <h3 className="font-bold text-sm uppercase">{s.name}</h3>
                        <p className="text-gray-500 text-xs mt-2 leading-relaxed">{s.description}</p>
                        <p className="text-black text-[10px] font-bold mt-4 uppercase">{s.durationMinutes} MINUTOS</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
