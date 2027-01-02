<?php

namespace App\Http\Controllers;

use App\Models\Acceso;
use App\Models\Reserva;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

// acceso.id_usuario es UNIQUE: solo hay UNA fila por usuario (la fecha de su último acceso)
class AccesoController extends Controller
{
    // GET /api/accesos
    public function list(): JsonResponse
    {
        $accesos = Acceso::with('usuario')->orderByDesc('fecha_hora')->get();

        return response()->json(['data' => $accesos], 200);
    }

    // GET /api/accesos/5
    public function idAcceso(int $id): JsonResponse
    {
        $acceso = Acceso::with('usuario')->find($id);

        if ($acceso) {
            return response()->json(['data' => $acceso], 200);
        }

        return response()->json(['mensaje' => 'Acceso no encontrado'], 404);
    }

    // POST /api/accesos   body: { "id_usuario": 3 }
    // Cuando exista el login, esta misma lógica se ejecutará dentro de él
    public function registrarAcceso(Request $request): JsonResponse
    {
        $datos = $request->validate([
            'id_usuario' => 'required|exists:usuario,id', // required: campo id_usuario tiene que venir en el cuerpo de la petición ;; exists:usuario,id (formato exists:tabla,columna - usuario es el nombre de la tabla, no del modelo): 'tiene que existir una fila en la tabla usuario cuya columna id valga eso'
        ]);

        // "Si ya hay un acceso de este usuario, actualiza la fecha; si no, créalo."
        $acceso = Acceso::updateOrCreate(
            ['id_usuario' => $datos['id_usuario']],   // cómo buscar la fila
            ['fecha_hora' => now()]                   // qué valores guardar
        );

        // wasRecentlyCreated es true si la fila se acaba de crear
        $codigo = $acceso->wasRecentlyCreated ? 201 : 200;

        return response()->json([
            'data' => $acceso,
            'mensaje' => 'Acceso registrado correctamente',
        ], $codigo);
    }

    // POST /api/accesos/qr   body: { "token": "..." }
    public function validarQr(Request $request): JsonResponse
    {
        // Cambiad 'admin' si creáis el rol staff
        if ($request->user()->rol !== 'admin') {
            return response()->json(['mensaje' => 'No autorizado'], 403);
        }

        $datos = $request->validate(['token' => 'required|string']);
        $partes = explode('.', $datos['token']);

        if (count($partes) !== 3) {
            return response()->json(['mensaje' => 'QR no válido'], 422);
        }

        [$id, $ventana, $firma] = $partes;
        $reserva = Reserva::with('charla')->find($id);

        if (!$reserva || !hash_equals($reserva->Qr((int) $ventana), $firma)) {
            return response()->json(['mensaje' => 'QR no válido'], 422);
        }

        $antiguedad = intdiv(now()->timestamp, 30) - (int) $ventana;

        if (!in_array($antiguedad, [0, 1]) || $reserva->estado !== 'activa' || !$reserva->dentroHorario()) {
            return response()->json(['mensaje' => 'QR caducado o no disponible'], 422);
        }

        $acceso = Acceso::updateOrCreate(
            ['id_usuario' => $reserva->id_usuario],
            ['fecha_hora' => now()]
        );

        return response()->json(['data' => $acceso, 'mensaje' => 'Acceso permitido']);
    }
}
