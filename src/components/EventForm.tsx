// EventForm.tsx
import { useForm } from 'react-hook-form';
import type { Evento } from '../models/Evento';

export default function EventForm({ onAddEvent }: { onAddEvent: (data: Evento) => void }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<Evento>();

  const onSubmit = (data: Evento) => {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    const local = new Date(now.getTime() - offset);
    data.timestamp = local.toISOString().slice(0, 19).replace('T', ' ');
    onAddEvent(data);
    reset();
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    marginBottom: '12px',
    borderRadius: '10px',
    border: '1.5px solid #ce93d8',
    backgroundColor: '#fdf4ff',
    color: '#6a1b9a',
    fontSize: '15px',
    outline: 'none',
    boxSizing: 'border-box' as const,
  };

  const errorStyle = {
    color: '#ab47bc',
    fontSize: '12px',
    marginTop: '-10px',
    marginBottom: '8px',
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ padding: '20px' }}>

      <input placeholder="Equipo" style={inputStyle}
        {...register('equipo', { required: 'El campo Equipo es obligatorio' })} />
      {errors.equipo && <p style={errorStyle}>⚠ {errors.equipo.message}</p>}

      <input type="number" placeholder="Etapa (1-4)" style={inputStyle}
        {...register('etapa', {
          required: 'El campo Etapa es obligatorio',
          min: { value: 1, message: 'Mínimo 1' },
          max: { value: 4, message: 'Máximo 4' },
          valueAsNumber: true,
        })} />
      {errors.etapa && <p style={errorStyle}>⚠ {errors.etapa.message}</p>}

      <input placeholder="Evento" style={inputStyle}
        {...register('evento', { required: 'El campo Evento es obligatorio' })} />
      {errors.evento && <p style={errorStyle}>⚠ {errors.evento.message}</p>}

      <input type="number" placeholder="Valor (numérico)" style={inputStyle}
        {...register('valor', {
          required: 'El campo Valor es obligatorio',
          valueAsNumber: true,
        })} />
      {errors.valor && <p style={errorStyle}>⚠ {errors.valor.message}</p>}

      <button type="submit" style={{
        width: '100%',
        padding: '12px',
        borderRadius: '10px',
        border: 'none',
        backgroundColor: '#ce93d8',
        color: '#4a0072',
        fontWeight: 'bold',
        fontSize: '15px',
        cursor: 'pointer',
      }}>
        Agregar Evento
      </button>
    </form>
  );
}