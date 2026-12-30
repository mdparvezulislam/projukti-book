from __future__ import annotations

import hashlib
import hmac
import time
from collections import defaultdict, deque


def create_signed_token(book_id: str, profile: str, secret: str, ttl_seconds: int) -> tuple[str, int]:
    expires_at = int(time.time()) + ttl_seconds
    payload = f"{book_id}:{profile}:{expires_at}".encode("utf-8")
    sig = hmac.new(secret.encode("utf-8"), payload, hashlib.sha256).hexdigest()
    return f"{expires_at}.{sig}", expires_at


def verify_signed_token(book_id: str, profile: str, token: str, secret: str) -> bool:
    parts = token.split(".")
    if len(parts) != 2:
        return False
    exp_str, provided_sig = parts
    try:
        expires_at = int(exp_str)
    except ValueError:
        return False
    if expires_at < int(time.time()):
        return False
    payload = f"{book_id}:{profile}:{expires_at}".encode("utf-8")
    expected_sig = hmac.new(secret.encode("utf-8"), payload, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected_sig, provided_sig)


class SlidingWindowRateLimiter:
    """In-memory per-key sliding-window rate limiter (use Redis in multi-replica prod)."""

    def __init__(self, max_requests: int = 60, window_seconds: int = 60) -> None:
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._hits: dict[str, deque[float]] = defaultdict(deque)

    def allow(self, key: str) -> bool:
        now = time.monotonic()
        bucket = self._hits[key]
        cutoff = now - self.window_seconds
        while bucket and bucket[0] < cutoff:
            bucket.popleft()
        if len(bucket) >= self.max_requests:
            return False
        bucket.append(now)
        return True
