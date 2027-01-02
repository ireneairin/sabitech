<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Reserva extends Model
{
    protected $table = 'reserva';

    public $timestamps = false;

    // "qr" lo genera el servidor (no el cliente) y "estado" cambia al cancelar la reserva;
    // por eso están aquí: el controlador los pasa a create() / update()
    protected $fillable = [
        'estado',
        'fecha_reserva',
        'qr',
        'id_usuario',
        'id_charla',
    ];

    // Una reserva pertenece a UN usuario
    public function usuario(): BelongsTo
    {
        return $this->belongsTo(Usuario::class, 'id_usuario');
    }

    public function charla(): BelongsTo
    {
        return $this->belongsTo(Charla::class, 'id_charla');
    }

    public function Qr(int $ventana): string
    {
        return hash_hmac('sha256', "{$this->id}|{$ventana}|{$this->qr}", config('app.key'));
    }

    public function dentroHorario(): bool
    {
        $inicio = \Carbon\Carbon::parse($this->charla->fecha)
            ->setTimeFromTimeString($this->charla->hora_inicio);

        return now()->between($inicio->copy()->subMinutes(15), $inicio->copy()->addMinutes(10));
    }
}