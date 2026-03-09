// App.tsx
import { useState } from 'react';
import type { Evento } from './models/Evento';
import EventForm from './components/EventForm';
import EventList from './components/EventList';

export default function App() {
  const [events, setEvents] = useState<Evento[]>([]);

  function onAddEvent(data: Evento) {
    setEvents(prev => [...prev, data]);
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#fdf4ff',
      display: 'flex',
      justifyContent: 'center',
      padding: '40px 16px',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '680px',
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 4px 24px #e1bee7',
        overflow: 'hidden',
      }}>

        {/* Encabezado */}
        <div style={{
          backgroundColor: '#e1bee7',
          padding: '24px 20px',
          borderBottom: '2px solid #ce93d8',
        }}>
          <h1 style={{
            margin: 0,
            color: '#4a0072',
            fontSize: '24px',
            fontWeight: 'bold',
          }}>
            🎛 Centro de Control de Eventos
          </h1>
          <p style={{ margin: '6px 0 0', color: '#7b1fa2', fontSize: '14px' }}>
            Lab Semana 6 — Controles Estándar de UI
          </p>
        </div>

        {/* Formulario */}
        <EventForm onAddEvent={onAddEvent} />

        {/* Lista */}
        <EventList events={events} />

      </div>
    </div>
  );
}
