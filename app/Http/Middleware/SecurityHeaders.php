<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\View;
use Illuminate\Support\Facades\Vite;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeaders
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): Response  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // A fresh nonce is generated per request so inline tags can be allowed
        // without falling back to 'unsafe-inline'. Vite automatically adds the
        // nonce to the tags it renders (scripts, styles and font preloads).
        $nonce = Vite::useCspNonce();
        View::share('cspNonce', $nonce);

        $response = $next($request);

        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');
        $response->headers->set('X-Content-Type-Options', 'nosniff');
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
        $response->headers->set('Content-Security-Policy', $this->contentSecurityPolicy($nonce));

        // PHP's SAPI (e.g. `php artisan serve`) adds X-Powered-By before the
        // response reaches the framework, so removing it from the header bag
        // alone is not enough. Also strip it at the SAPI level when possible;
        // `expose_php = Off` in production prevents it from ever being set.
        $response->headers->remove('X-Powered-By');
        if (! headers_sent()) {
            header_remove('X-Powered-By');
        }

        return $response;
    }

    /**
     * Build the Content-Security-Policy for the current environment.
     */
    private function contentSecurityPolicy(string $nonce): string
    {
        $imgSources = "'self' data: blob: https://lh3.googleusercontent.com";
        $manifestSources = "'self'";

        // The Vite dev server runs on a separate origin and injects styles at
        // runtime, so it needs looser rules than the built production assets.
        $devOrigins = app()->environment('local') ? $this->viteDevOrigins() : null;

        if ($devOrigins === null) {
            // No dev server: lock scripts to self and the per-request nonce.
            // Styles intentionally allow 'unsafe-inline' (React/Radix), but a
            // nonce is not included there because CSP ignores 'unsafe-inline'
            // when a nonce source is present.
            $scriptSources = "'self' 'nonce-{$nonce}'";
            $styleSources = "'self' 'unsafe-inline'";
            $fontSources = "'self' data:";
            $connectSources = "'self'";
        } elseif ($devOrigins === []) {
            // CSP cannot express an IPv6 origin such as http://[::1]:5173,
            // which Vite sometimes writes to public/hot. Fall back to scheme
            // sources in local development only.
            $scriptSources = "'self' 'unsafe-inline' 'unsafe-eval' http: https:";
            $styleSources = "'self' 'unsafe-inline' http: https:";
            $fontSources = "'self' data: http: https:";
            $connectSources = "'self' http: https: ws: wss:";
            $imgSources .= ' http: https:';
            $manifestSources .= ' http: https:';
        } else {
            $httpOrigins = implode(' ', $devOrigins);
            $webSocketOrigins = implode(' ', array_map(
                fn (string $origin): string => preg_replace('/^http/', 'ws', $origin),
                $devOrigins,
            ));

            $scriptSources = "'self' 'unsafe-inline' 'unsafe-eval' {$httpOrigins}";
            $styleSources = "'self' 'unsafe-inline' {$httpOrigins}";
            $fontSources = "'self' data: {$httpOrigins}";
            $connectSources = "'self' {$httpOrigins} {$webSocketOrigins}";
            $imgSources .= " {$httpOrigins}";
            $manifestSources .= " {$httpOrigins}";
        }

        return implode('; ', [
            "default-src 'self'",
            "base-uri 'self'",
            "object-src 'none'",
            "frame-ancestors 'self'",
            "form-action 'self'",
            "script-src {$scriptSources}",
            "style-src {$styleSources}",
            // React/Radix set inline style attributes; scripts stay nonce-bound.
            "style-src-attr 'unsafe-inline'",
            "img-src {$imgSources}",
            "font-src {$fontSources}",
            "connect-src {$connectSources}",
            "manifest-src {$manifestSources}",
            "media-src 'self'",
            "worker-src 'self' blob:",
        ]);
    }

    /**
     * Get the origins the Vite dev server is serving assets from.
     *
     * Returns null when no dev server is running and an empty list when it is
     * running on a host CSP cannot represent (an IPv6 literal).
     *
     * @return list<string>|null
     */
    private function viteDevOrigins(): ?array
    {
        if (! Vite::isRunningHot()) {
            return null;
        }

        $hotUrl = trim((string) file_get_contents(Vite::hotFile()));
        $parts = parse_url($hotUrl);

        if ($parts === false || ! isset($parts['scheme'], $parts['host'])) {
            return [];
        }

        if (str_starts_with($parts['host'], '[')) {
            return [];
        }

        $origin = $parts['scheme'].'://'.$parts['host'];

        if (isset($parts['port'])) {
            $origin .= ':'.$parts['port'];
        }

        return [$origin];
    }
}
