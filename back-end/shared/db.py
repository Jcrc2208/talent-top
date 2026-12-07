import os
from datetime import datetime, timezone
from decimal import Decimal
import boto3
from botocore.exceptions import ClientError



#SUGERENCIA: SE ACEPTAN SUGERENCIAS TAMBIÉN


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def get_table(table_name: str | None = None):
    resolved_name = (
        table_name
        or os.environ.get("ORDERS_TABLE_NAME")
        or os.environ.get("TABLE_NAME")
        or "PeyEnterpriseOrders"
    )
    dynamodb = boto3.resource("dynamodb")
    return dynamodb.Table(resolved_name)


def create_order(
    order_id: str,
    business_id: str,
    amount: float | int | str | Decimal,
    concept: str,
    pey_reference: str = "",
    customer_phone: str = "",
    table_name: str | None = None,
) -> dict:
    """Crea una orden en estado PENDING."""
    table = get_table(table_name)
    now = _now_iso()
    order_date = now[:10]

    item = {
        "PK": f"BUSINESS#{business_id}",
        "SK": f"ORDER#{order_id}",
        "order_id": order_id,
        "business_id": business_id,
        "pey_reference": pey_reference,
        "customer_phone": customer_phone,
        "amount": Decimal(str(amount)),
        "concept": concept,
        "status": "PENDING",
        "date": order_date,
        "created_at": now,
        "updated_at": now,
    }
    table.put_item(Item=item)
    return item


def mark_order_paid(
    business_id: str,
    order_id: str,
    pey_tx_id: str = "",
    table_name: str | None = None,
) -> dict:
    """
    Provisional para una orden de PENDING a PAID de forma idempotente.
    Si el webhook llega repetido o ya se cobró, no duplica estados ni recibos.
    """
    table = get_table(table_name)
    now = _now_iso()

    try:
        resp = table.update_item(
            Key={
                "PK": f"BUSINESS#{business_id}",
                "SK": f"ORDER#{order_id}",
            },
            UpdateExpression=(
                "SET #st = :paid, paid_at = :now, updated_at = :now, pey_tx_id = :tx"
            ),
            ConditionExpression="attribute_exists(PK) AND #st = :pending",
            ExpressionAttributeNames={"#st": "status"},
            ExpressionAttributeValues={
                ":paid": "PAID",
                ":pending": "PENDING",
                ":now": now,
                ":tx": pey_tx_id,
            },
            ReturnValues="ALL_NEW",
        )
        return {"updated": True, "order": resp.get("Attributes")}
    except ClientError as exc:
        code = exc.response.get("Error", {}).get("Code")
        if code == "ConditionalCheckFailedException":
            return {"updated": False, "reason": "ALREADY_PAID_OR_NOT_FOUND"}
        raise


def list_orders(
    business_id: str | None = None,
    status: str | None = None,
    limit: int = 50,
    table_name: str | None = None,
) -> list[dict]:
    """
    Voy a listar órdenes. Si se pasa business_id usa query; si no, hace scan limitado
    para facilitar pruebas o vistas generales.
    """
    table = get_table(table_name)

    if business_id:
        resp = table.query(
            KeyConditionExpression="PK = :pk AND begins_with(SK, :prefix)",
            ExpressionAttributeValues={
                ":pk": f"BUSINESS#{business_id}",
                ":prefix": "ORDER#",
            },
            Limit=limit,
        )
    else:
        resp = table.scan(Limit=limit)

    items = resp.get("Items", [])
    if status:
        target_status = status.upper()
        items = [item for item in items if str(item.get("status", "")).upper() == target_status]

    items.sort(key=lambda x: str(x.get("created_at", "")), reverse=True)
    return items


def calculate_summary(orders: list[dict], date_str: str | None = None) -> dict:
    """Provisional para calcular las métricas de órdenes pagadas, pendientes y totales."""
    filtered = orders
    if date_str:
        filtered = [o for o in orders if str(o.get("date", "")) == date_str]

    paid_orders = [o for o in filtered if str(o.get("status", "")).upper() == "PAID"]
    pending_orders = [o for o in filtered if str(o.get("status", "")).upper() == "PENDING"]

    total_paid = sum((Decimal(str(o.get("amount", "0"))) for o in paid_orders), Decimal("0"))
    total_pending = sum(
        (Decimal(str(o.get("amount", "0"))) for o in pending_orders), Decimal("0")
    )

    return {
        "date": date_str or _now_iso()[:10],
        "total_orders": len(filtered),
        "paid_count": len(paid_orders),
        "pending_count": len(pending_orders),
        "total_paid": float(total_paid),
        "total_pending": float(total_pending),
    }