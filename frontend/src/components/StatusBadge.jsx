export default function StatusBadge({ status }) {
    const format = {
        PENDING: 'border-gray-200 text-gray-500',
        DONE: 'border-black text-black bg-black/5',
        CANCELLED: 'border-red-200 text-red-300 line-through',
    }[status] || 'border-gray-100 text-gray-300';

    return (
        <span className={`px-2 py-0.5 border text-[9px] font-bold uppercase tracking-wider ${format}`}>
            {status}
        </span>
    );
}
