import json
import os
import re
import sys
from decimal import Decimal
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from shared.db import calculate_summary, list_orders  # noqa: E402

ALLOWED_STATUSES = {"PENDING", "PAID"}
DATE_PATTERN = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def _json_default(obj):
    if isinstance(obj, Decimal):
        return float(obj)
    raise TypeError(f"Object of type {type(obj).__name__} is not JSON serializable")


def _response(status_code: int, payload: dict) -> dict:
    return {
        "statusCode": status_code,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": os.environ.get("ALLOWED_ORIGIN", "*"),
            "Access-Control-Allow-Methods": "GET,OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type,Authorization",
        },
        "body": json.dumps(payload, default=_json_default, ensure_ascii=False),
    }


def _extract_method(event: dict) -> str:
    return (
        event.get("requestContext", {}).get("http", {}).get("method")
        or event.get("httpMethod")
        or "GET"
    ).upper()


def _extract_path(event: dict) -> str:
    return event.get("rawPath") or event.get("path") or "/orders"


def _extract_query_params(event: dict) -> dict:
    params = event.get("queryStringParameters")
    return params if isinstance(params, dict) else {}


def lambda_handler(event, context):
    event = event or {}
    method = _extract_method(event)

    if method == "OPTIONS":
        return _response(200, {"ok": True})

    if method != "GET":
        return _response(405, {"error": f"Method {method} not allowed"})

    path = _extract_path(event)
    params = _extract_query_params(event)

    business_id = params.get("business_id")
    raw_status = params.get("status")
    date_str = params.get("date")
    raw_limit = params.get("limit", "50")

    status = None
    if raw_status:
        status = raw_status.strip().upper()
        if status not in ALLOWED_STATUSES:
            return _response(
                400,
                {"error": "Invalid 'status' query parameter. Expected PENDING or PAID"},
            )

    if date_str and not DATE_PATTERN.match(date_str.strip()):
        return _response(
            400,
            {"error": "Invalid 'date' query parameter. Expected YYYY-MM-DD"},
        )

    try:
        limit = max(1, min(int(raw_limit), 200))
    except ValueError:
        return _response(400, {"error": "Invalid 'limit' query parameter"})

    try:
        orders = list_orders(
            business_id=business_id,
            status=status,
            limit=limit,
        )
        if date_str:
            target_date = date_str.strip()
            orders = [o for o in orders if str(o.get("date", "")) == target_date]

        summary = calculate_summary(orders, date_str=date_str.strip() if date_str else None)

        if path.rstrip("/").endswith("/summary"):
            return _response(200, {"summary": summary})

        return _response(
            200,
            {
                "orders": orders,
                "summary": summary,
            },
        )
    except Exception as exc:
        return _response(500, {"error": str(exc)})