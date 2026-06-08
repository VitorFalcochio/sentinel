from pydantic import BaseModel, Field
from datetime import datetime
from decimal import Decimal
from typing import Optional
from uuid import UUID


class CompanyCreate(BaseModel):
    name: str
    document: Optional[str] = None
    sector: Optional[str] = None
    employee_range: Optional[str] = None
    monthly_transaction_range: Optional[str] = None
    financial_system: Optional[str] = None


class Company(CompanyCreate):
    id: UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class ProfileCreate(BaseModel):
    name: str
    email: str
    role: str
    job_title: Optional[str] = None


class Profile(ProfileCreate):
    id: UUID
    auth_user_id: str
    company_id: UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class TransactionCreate(BaseModel):
    transaction_date: datetime
    description: str
    supplier_name: str
    amount: Decimal
    transaction_type: str
    category: Optional[str] = None
    payment_method: Optional[str] = None
    reference: Optional[str] = None
    supplier_document: Optional[str] = None
    external_id: Optional[str] = None


class Transaction(TransactionCreate):
    id: UUID
    company_id: UUID
    import_id: UUID
    normalized_description: str
    normalized_supplier_name: str
    metadata: dict = {}
    created_at: datetime

    class Config:
        from_attributes = True


class AnomalyCreate(BaseModel):
    primary_transaction_id: UUID
    anomaly_type: str
    risk_level: str
    risk_score: int
    confidence_score: Decimal
    potential_value: Decimal
    title: str
    explanation: str
    recommended_action: str
    metadata: Optional[dict] = None


class Anomaly(AnomalyCreate):
    id: UUID
    company_id: UUID
    status: str
    created_at: datetime
    updated_at: datetime
    resolved_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class ImportCreate(BaseModel):
    original_filename: str
    source_type: str = "csv"


class Import(ImportCreate):
    id: UUID
    company_id: UUID
    uploaded_by: str
    storage_path: str
    status: str
    row_count: int
    processed_rows: int
    failed_rows: int
    column_mapping: Optional[dict] = None
    error_message: Optional[str] = None
    created_at: datetime
    processed_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class HealthResponse(BaseModel):
    status: str
    version: str
    database: str
