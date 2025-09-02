<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckUserRole
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, string $role): Response
    {
        $user = $request->user();
        
        if (!$user) {
            return redirect()->route('login');
        }

        switch ($role) {
            case 'admin_utama':
                if (!$user->isAdminUtama()) {
                    abort(403, 'Access denied. HR privileges required.');
                }
                break;
                
            case 'admin_gudang':
                if (!$user->isAdminGudang()) {
                    abort(403, 'Access denied. Warehouse admin privileges required.');
                }
                break;
                
            case 'admin_administrasi':
                if (!$user->isAdminAdministrasi()) {
                    abort(403, 'Access denied. Administration admin privileges required.');
                }
                break;
                
            case 'employee':
                if (!$user->isEmployee() || !$user->employee) {
                    abort(403, 'Access denied. Employee profile required.');
                }
                break;
                
            case 'admin':
                if (!$user->isAdmin()) {
                    abort(403, 'Access denied. Admin privileges required.');
                }
                break;
                
            default:
                abort(403, 'Invalid role specified.');
        }

        return $next($request);
    }
}