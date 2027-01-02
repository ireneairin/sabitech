<?php

use App\Http\Controllers\{AccesoController, AsisteController, AuthController, CharlaController,
    ConsultaController, GestionaController, ImparteController, ReservaController,
    SalaController, UsuarioController};
use App\Models\Usuario;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Formato:  Route::MÉTODO('/url', [Controlador::class, 'método']);
// ->whereNumber('id') exige que {id} sea un número (si no, Laravel responde 404).

// ---------------- PÚBLICAS ----------------
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/salas', [SalaController::class, 'list']);
Route::get('/salas/{id}', [SalaController::class, 'idSala'])->whereNumber('id');
Route::get('/charlas', [CharlaController::class, 'list']);
Route::get('/charlas/{id}', [CharlaController::class, 'idCharla'])->whereNumber('id');
Route::get('/charlas/{idCharla}/ponentes', [ImparteController::class, 'list'])->whereNumber('idCharla');
Route::post('/consultas', [ConsultaController::class, 'crearConsulta']);

// ---------------- QR ----------------

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/charlas/{id}/qr', [ReservaController::class, 'generarQr']);
    Route::post('/accesos/qr', [AccesoController::class, 'validarQr']);
});

// ---------------- CON SESIÓN ----------------
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', fn (Request $request) => $request->user());

    Route::get('/mis-reservas', [ReservaController::class, 'misReservas']);
    Route::post('/reservas', [ReservaController::class, 'crearReserva']);

    // ---------------- SOLO ADMIN ----------------
    Route::middleware('role:admin')->group(function () {
        Route::middleware('abilities:usuarios:manage')->get('/admin/usuarios',
            fn () => Usuario::select('id', 'nombre', 'apellido', 'email', 'rol')->get());

        Route::apiResource('usuarios', UsuarioController::class)->only([]);
        Route::get('/usuarios', [UsuarioController::class, 'list']);
        Route::get('/usuarios/{id}', [UsuarioController::class, 'idUsuario'])->whereNumber('id');
        Route::post('/usuarios', [UsuarioController::class, 'crearUsuario']);
        Route::put('/usuarios/{id}', [UsuarioController::class, 'modificarUsuario'])->whereNumber('id');
        Route::delete('/usuarios/{id}', [UsuarioController::class, 'eliminarUsuario'])->whereNumber('id');

        Route::post('/salas', [SalaController::class, 'crearSala']);
        Route::put('/salas/{id}', [SalaController::class, 'modificarSala'])->whereNumber('id');
        Route::delete('/salas/{id}', [SalaController::class, 'eliminarSala'])->whereNumber('id');

        Route::post('/charlas', [CharlaController::class, 'crearCharla']);
        Route::put('/charlas/{id}', [CharlaController::class, 'modificarCharla'])->whereNumber('id');
        Route::delete('/charlas/{id}', [CharlaController::class, 'eliminarCharla'])->whereNumber('id');

        Route::get('/accesos', [AccesoController::class, 'list']);
        Route::get('/accesos/{id}', [AccesoController::class, 'idAcceso'])->whereNumber('id');
        Route::post('/accesos', [AccesoController::class, 'registrarAcceso']);

        Route::get('/consultas', [ConsultaController::class, 'list']);
        Route::get('/consultas/{id}', [ConsultaController::class, 'idConsulta'])->whereNumber('id');
        Route::put('/consultas/{id}', [ConsultaController::class, 'modificarConsulta'])->whereNumber('id');
        Route::delete('/consultas/{id}', [ConsultaController::class, 'eliminarConsulta'])->whereNumber('id');

        Route::get('/reservas', [ReservaController::class, 'list']);
        Route::get('/reservas/{id}', [ReservaController::class, 'idReserva'])->whereNumber('id');
        Route::put('/reservas/{id}', [ReservaController::class, 'modificarReserva'])->whereNumber('id');
        Route::delete('/reservas/{id}', [ReservaController::class, 'eliminarReserva'])->whereNumber('id');

        //Relaciones N a N entre charlas y usuarios (asistentes, gestores y ponentes)
        foreach ([
            'asistentes' => AsisteController::class,
            'gestores'   => GestionaController::class,
            'ponentes'   => ImparteController::class,
        ] as $ruta => $controlador) {
            if ($ruta !== 'ponentes') { // el listado de ponentes ya es público
                Route::get("/charlas/{idCharla}/$ruta", [$controlador, 'list'])->whereNumber('idCharla');
            }
            Route::post("/charlas/{idCharla}/$ruta", [$controlador, 'agregar'])->whereNumber('idCharla');
            Route::delete("/charlas/{idCharla}/$ruta/{idUsuario}", [$controlador, 'quitar'])
                ->whereNumber(['idCharla', 'idUsuario']);
        }
    });
});