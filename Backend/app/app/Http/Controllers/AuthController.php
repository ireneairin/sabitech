<?php

namespace App\Http\Controllers;

use App\Models\Usuario;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // POST /api/register
    public function register(Request $request): JsonResponse
    {
        $datos = $request->validate([
            'nombre'   => 'required|string|max:100',
            'apellido' => 'required|string|max:100',
            'ciudad'   => 'required|string|max:100',
            'telefono' => ['required', 'string', 'max:20', 'regex:/^\+?[0-9 ]{9,20}$/'],
            'email'    => 'required|email|max:255|unique:App\Models\Usuario,email',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $datos['password'] = Hash::make($datos['password']);
        $usuario = Usuario::create($datos);
        $usuario->refresh(); // recupera el rol por defecto de la BD

        return $this->respuesta($usuario, 'Cuenta creada correctamente', 201);
    }

    // POST /api/login
    public function login(Request $request): JsonResponse
    {
        $datos = $request->validate([
            'email'    => 'required|email',
            'password' => 'required',
        ]);

        $usuario = Usuario::where('email', $datos['email'])->first();

        if (!$usuario || !Hash::check($datos['password'], $usuario->password)) {
            return response()->json(['mensaje' => 'Email o contraseña incorrectos'], 401);
        }

        return $this->respuesta($usuario, 'Sesión iniciada correctamente');
    }

    // POST /api/logout
    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['mensaje' => 'Sesión cerrada correctamente']);
    }

    private function respuesta(Usuario $usuario, string $mensaje, int $estado = 200): JsonResponse
    {
        $permisos = $usuario->rol === 'admin' ? ['*'] : ['profile:read', 'items:read'];
        $token = $usuario->createToken('web', $permisos, now()->addMinutes(30));

        return response()->json([
            'token'   => $token->plainTextToken,
            'rol'     => $usuario->rol,
            'data'    => $usuario,
            'mensaje' => $mensaje,
        ], $estado);
    }
}