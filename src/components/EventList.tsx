// EventList.tsx
import type { Evento } from '../models/Evento';

export default function EventList({ events }: { events: Evento[] }) {
  if (events.length === 0) return null;

  const ultimo = events[events.length - 1];

  const cardStyle = {
    backgroundColor: '#f3e5f5',
    borderRadius: '12px',
    padding: '16px',
    marginBottom: '24px',
    border: '1px solid #ce93d8',
  };

  const labelStyle = {
    color: '#7b1fa2',
    fontWeight: 'bold' as const,
  };

  const thStyle = {
    backgroundColor: '#e1bee7',
    color: '#4a0072',
    padding: '10px 14px',
    textAlign: 'left' as const,
    fontWeight: 'bold' as const,
  };

  const tdStyle = {
    padding: '10px 14px',
    color: '#4a0072',
    borderBottom: '1px solid #e1bee7',
  };

  return (
    <div style={{ padding: '0 20px 20px' }}>

      {/* Último evento */}
      <h3 style={{ color: '#7b1fa2', marginBottom: '12px' }}>Último Evento</h3>
      <div style={cardStyle}>
        <p><span style={labelStyle}>Equipo:</span> {ultimo.equipo}</p>
        <p><span style={labelStyle}>Etapa:</span> {ultimo.etapa}</p>
        <p><span style={labelStyle}>Evento:</span> {ultimo.evento}</p>
        <p><span style={labelStyle}>Valor:</span> {ultimo.valor}</p>
        <p><span style={labelStyle}>Timestamp:</span> {ultimo.timestamp}</p>
      </div>

      {/* Tabla de todos los eventos */}
      <h3 style={{ color: '#7b1fa2', marginBottom: '12px' }}>
        Todos los Eventos ({events.length})
      </h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#fdf4ff', borderRadius: '12px', overflow: 'hidden' }}>
        <thead>
          <tr>
            <th style={thStyle}>Equipo</th>
            <th style={thStyle}>Etapa</th>
            <th style={thStyle}>Evento</th>
            <th style={thStyle}>Valor</th>
            <th style={thStyle}>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {events.map((ev, i) => (
            <tr key={i} style={{ backgroundColor: i % 2 === 0 ? '#fdf4ff' : '#f3e5f5' }}>
              <td style={tdStyle}>{ev.equipo}</td>
              <td style={tdStyle}>{ev.etapa}</td>
              <td style={tdStyle}>{ev.evento}</td>
              <td style={tdStyle}>{ev.valor}</td>
              <td style={tdStyle}>{ev.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}