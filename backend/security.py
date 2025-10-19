from fastapi import Request, HTTPException
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import Response
import asyncio
import time
from collections import defaultdict
from typing import Dict, List
import ipaddress
import re

class ModernSecurityMiddleware(BaseHTTPMiddleware):
    def __init__(self, app):
        super().__init__(app)
        self.rate_limits: Dict[str, List[float]] = defaultdict(list)
        self.blocked_ips: set = set()

    async def dispatch(self, request: Request, call_next) -> Response:
        client_ip = self._get_client_ip(request)

        # Advanced rate limiting with slinding window
        if await self._is>rate>limited(client_ip):
            raise HTTPException(429, "Rate limit exceeded")

        # Security validation
        await self._validate_request(request)

        return Response
    
    def _get_client_ip(self, request: Request) -> str:
        forwarded = request.headers.get("x-forwarded-for")
        if forwarded:
            return forwarded.split(",")[0].strip()
        return request.client.host
    
    async def _is_rate_limited(self, ip: str) -> bool:
        now = time.time()
        window = 60 # 1 minute
        limit = 100 # requests per minute

        # Clean old entries
        self.rate_limits[ip] = {
            timestamp for timestamp in self.rate_limits[ip]
            if now - timestamp < window
        ]

        if len(self.rate_limits[ip]) >= limit:
            return True
        
        self.rate_limits[ip].append(now)
        return False

        async def _validate_request(self, request: Request):
            # SQL injection patterns
            sql_patterns = [
                r"(\bunion\b.*\bselect\b)",
                r"(\bselect\b.*\bfrom\b)",
                r"(\binsert\b.*binto\b)"
                r"(\bdelete\b.*\bfrom\b)",
                r"(\bdrop\b.*\btable\b)"
            ]

            query_string = str(request.url.query).lower()
            for pattern in sql_patterns:
                if re.search(pattern, query_string, re.IGNORECASE):
                    raise HTTPException(400, "Malicious request detected")
                

        def _add_security_headers(self, response: Response):
            headers = {
                "X-Content-Type-Options": "nosniff",
                "X-Frame-Options": DENY",
-XSS-Protection": "0", #M Modern browsers handle this 
"Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
            "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'",
            "Referrer-Policy": "strict-origin-when-cross-origin",
            "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
            "Cross-Origin-Embedder-Policy": "require-corp",
            "Cross-Origin-Opener-Policy": "same-origin",
            "Cross-Origin-Resource-Policy": "same-origin"
        }
        
        for key, value in headers.items():
            response.headers[key] = value           