<?php

namespace App\Http\Controllers;

use App\Models\Reserva;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Carbon\Carbon;
use Illuminate\Support\Facades\Mail;

class ReservaController extends Controller
{
    // Estados en los que puede estar la reserva
    private const ESTADOS = ['activa', 'cancelada'];

    // GET /api/reservas
    public function list(): JsonResponse
    {
        $reservas = Reserva::with('usuario')->orderByDesc('fecha_reserva')->get();

        return response()->json(['data' => $reservas], 200);
    }

    // GET /api/reservas/5
    public function idReserva(int $id): JsonResponse
    {
        $reserva = Reserva::with('charla')
        ->where('id_charla', $id)
        ->where('id_usuario', $request->user()->id)
        ->first();

        if (!$reserva) {
            return response()->json(['mensaje' => 'Reserva no encontrada'], 404);
        }
    }

    // POST /api/reservas
    public function crearReserva(Request $request): JsonResponse
    {
        $datos = $request->validate([
            'id_charla' => 'required|exists:charla,id',
        ]);

        $idUsuario = $request->user()->id;

        // Evitar que el usuario reserve dos veces la misma charla si ya la tiene activa
        $existente = Reserva::where('id_usuario', $idUsuario)
            ->where('id_charla', $datos['id_charla'])
            ->first();

        if ($existente && $existente->estado === 'activa') {
            return response()->json(['mensaje' => 'Ya tienes una reserva activa para esta charla.'], 409);
        }

        // El QR lo genera el servidor (el cliente podría falsificarlo)
        if ($existente) {
            // Estaba cancelada; la reactivamos (la base de datos no permite dos filas usuario+charla)
            $existente->update([
                'estado' => 'activa',
                'fecha_reserva' => now(),
                'qr' => (string) Str::uuid(),
            ]);
            $reserva = $existente;
        } else {
            $reserva = Reserva::create([
                'id_usuario' => $idUsuario,
                'id_charla' => $datos['id_charla'],
                'fecha_reserva' => now(),
                'qr' => (string) Str::uuid(),
            ]);
        }

        $this->enviarConfirmacion($request->user(), $reserva);

        // refresh() para que aparezca estado = 'activa' (lo pone MySQL)
        return response()->json([
            'data' => $reserva->refresh(),
            'mensaje' => 'Reserva creada correctamente',
        ], 201);
    }

    // PUT /api/reservas/5   (por ejemplo, para cancelarla)
    public function modificarReserva(Request $request, int $id): JsonResponse
    {
        $reserva = Reserva::find($id);

        if (!$reserva) {
            return response()->json(['mensaje' => 'Reserva no encontrada'], 404);
        }

        if ((int) $reserva->id_usuario !== (int) $request->user()->id) {
            return response()->json(['mensaje' => 'No puedes modificar esta reserva'], 403);
        }

        $datos = $request->validate([
            'estado' => 'required|in:' . implode(',', self::ESTADOS),
        ]);

        $reserva->update($datos);

        return response()->json([
            'data' => $reserva,
            'mensaje' => 'Reserva actualizada correctamente',
        ], 200);
    }

    // DELETE /api/reservas/5
    public function eliminarReserva(int $id): JsonResponse
    {
        $reserva = Reserva::find($id);

        if (!$reserva) {
            return response()->json(['mensaje' => 'Reserva no encontrada'], 404);
        }

        $reserva->delete();

        return response()->json(['mensaje' => 'Reserva eliminada correctamente'], 200);
    }

    public function misReservas(Request $request): JsonResponse
    {
        $reservas = Reserva::with('charla')
            ->where('id_usuario', $request->user()->id)
            ->where('estado', 'activa')
            ->orderByDesc('fecha_reserva')
            ->get();

        return response()->json(['data' => $reservas], 200);
    }
    // GET /api/reservas/5/qr
    public function generarQr(Request $request, int $id): JsonResponse
    {
        $reserva =  Reserva::with('charla')
            ->where('id_charla', $id)
            ->where('id_usuario', $request->user()->id)
            ->first();;

        if (!$reserva || (int) $reserva->id_usuario !== (int) $request->user()->id) {
            return response()->json(['mensaje' => 'Reserva no encontrada'], 404);
        }

        if ($reserva->estado !== 'activa' || !$reserva->dentroHorario()) {
            return response()->json(['mensaje' => 'El QR no está disponible'], 403);
        }

        $ventana = intdiv(now()->timestamp, 30);

        return response()->json([
            'token' => "{$reserva->id}.{$ventana}.{$reserva->Qr($ventana)}",
        ]);
    }

    private function enviarConfirmacion($usuario, Reserva $reserva): void
    {
        $charla = $reserva->charla()->with('sala')->first();

        $texto = "Hola {$usuario->nombre},\n\n"
            . "Tu reserva se ha confirmado.\n\n"
            . "Charla: {$charla->nombre}\n"
            . "Ponente: {$charla->ponente}\n"
            . "Fecha: " . Carbon::parse($charla->fecha)->format('d/m/Y') . "\n"
            . "Hora: " . substr($charla->hora_inicio, 0, 5) . " - " . substr($charla->hora_fin, 0, 5) . "\n"
            . "Sala: {$charla->sala->nombre} ({$charla->sala->ubicacion})\n"
            . "Número de reserva: {$reserva->id}\n\n"
            . "Tu QR de acceso estará disponible en la web 15 minutos antes de la charla.";

        try {
            Mail::raw($texto, function ($mensaje) use ($usuario) {
                $mensaje->from('noreply@sabitech.com', 'Sabitech');
                $mensaje->to($usuario->email)->subject('Confirmación de reserva - Sabitech');
            });
        } catch (\Throwable $e) {
            report($e); // si falla el correo, la reserva se mantiene
        }
    }
}
