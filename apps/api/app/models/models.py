from sqlalchemy import Column, String, Integer, DateTime, ForeignKey, Text, DECIMAL, JSON, Boolean, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from sqlalchemy.dialects.postgresql import UUID
import uuid
from app.db.base import Base
import enum as py_enum


class Company(Base):
    __tablename__ = "companies"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(255), nullable=False)
    document = Column(String(20), nullable=True)
    sector = Column(String(100), nullable=True)
    employee_range = Column(String(50), nullable=True)
    monthly_transaction_range = Column(String(50), nullable=True)
    financial_system = Column(String(100), nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

    profiles = relationship("Profile", back_populates="company")
    imports = relationship("Import", back_populates="company")
    transactions = relationship("Transaction", back_populates="company")
    anomalies = relationship("Anomaly", back_populates="company")
    investigations = relationship("Investigation", back_populates="company")
    audit_logs = relationship("AuditLog", back_populates="company")


class Profile(Base):
    __tablename__ = "profiles"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    auth_user_id = Column(String(255), nullable=False)
    company_id = Column(UUID(as_uuid=True), ForeignKey("companies.id"), nullable=False)
    name = Column(String(255), nullable=False)
    email = Column(String(255), nullable=False)
    role = Column(String(50), nullable=False)
    job_title = Column(String(100), nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

    company = relationship("Company", back_populates="profiles")


class Import(Base):
    __tablename__ = "imports"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    company_id = Column(UUID(as_uuid=True), ForeignKey("companies.id"), nullable=False)
    uploaded_by = Column(String(255), nullable=False)
    original_filename = Column(String(255), nullable=False)
    storage_path = Column(String(255), nullable=False)
    source_type = Column(String(50), nullable=False, default="csv")
    status = Column(String(50), nullable=False, default="pending")
    row_count = Column(Integer, default=0)
    processed_rows = Column(Integer, default=0)
    failed_rows = Column(Integer, default=0)
    column_mapping = Column(JSON, nullable=True)
    error_message = Column(Text, nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    processed_at = Column(DateTime, nullable=True)

    company = relationship("Company", back_populates="imports")
    transactions = relationship("Transaction", back_populates="import_")


class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    company_id = Column(UUID(as_uuid=True), ForeignKey("companies.id"), nullable=False)
    import_id = Column(UUID(as_uuid=True), ForeignKey("imports.id"), nullable=False)
    external_id = Column(String(255), nullable=True)
    transaction_date = Column(DateTime, nullable=False)
    description = Column(String(255), nullable=False)
    normalized_description = Column(String(255), nullable=False)
    supplier_name = Column(String(255), nullable=False)
    normalized_supplier_name = Column(String(255), nullable=False)
    supplier_document = Column(String(20), nullable=True)
    amount = Column(DECIMAL(15, 2), nullable=False)
    transaction_type = Column(String(50), nullable=False)
    category = Column(String(100), nullable=True)
    payment_method = Column(String(100), nullable=True)
    reference = Column(String(255), nullable=True)
    metadata = Column(JSON, default={})
    created_at = Column(DateTime, server_default=func.now())

    company = relationship("Company", back_populates="transactions")
    import_ = relationship("Import", back_populates="transactions")
    anomalies = relationship("Anomaly", back_populates="primary_transaction")
    anomaly_relationships = relationship("AnomalyTransaction", back_populates="transaction")


class RiskLevel(str, py_enum.Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class AnomalyStatus(str, py_enum.Enum):
    OPEN = "open"
    CONFIRMED = "confirmed"
    DISMISSED = "dismissed"
    RESOLVED = "resolved"


class Anomaly(Base):
    __tablename__ = "anomalies"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    company_id = Column(UUID(as_uuid=True), ForeignKey("companies.id"), nullable=False)
    primary_transaction_id = Column(UUID(as_uuid=True), ForeignKey("transactions.id"), nullable=False)
    anomaly_type = Column(String(50), nullable=False)
    risk_level = Column(Enum(RiskLevel), nullable=False)
    risk_score = Column(Integer, nullable=False)
    confidence_score = Column(DECIMAL(3, 2), nullable=False)
    potential_value = Column(DECIMAL(15, 2), nullable=False, default=0)
    title = Column(String(255), nullable=False)
    explanation = Column(Text, nullable=False)
    recommended_action = Column(Text, nullable=False)
    status = Column(Enum(AnomalyStatus), nullable=False, default=AnomalyStatus.OPEN)
    metadata = Column(JSON, default={})
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    resolved_at = Column(DateTime, nullable=True)

    company = relationship("Company", back_populates="anomalies")
    primary_transaction = relationship("Transaction", back_populates="anomalies", foreign_keys=[primary_transaction_id])
    related_transactions = relationship("AnomalyTransaction", back_populates="anomaly")
    investigations = relationship("Investigation", back_populates="anomaly")


class AnomalyTransaction(Base):
    __tablename__ = "anomaly_transactions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    anomaly_id = Column(UUID(as_uuid=True), ForeignKey("anomalies.id"), nullable=False)
    transaction_id = Column(UUID(as_uuid=True), ForeignKey("transactions.id"), nullable=False)
    relationship_type = Column(String(50), nullable=False)
    created_at = Column(DateTime, server_default=func.now())

    anomaly = relationship("Anomaly", back_populates="related_transactions")
    transaction = relationship("Transaction", back_populates="anomaly_relationships")


class Investigation(Base):
    __tablename__ = "investigations"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    company_id = Column(UUID(as_uuid=True), ForeignKey("companies.id"), nullable=False)
    anomaly_id = Column(UUID(as_uuid=True), ForeignKey("anomalies.id"), nullable=False)
    assigned_to = Column(String(255), nullable=True)
    status = Column(String(50), nullable=False, default="open")
    resolution = Column(Text, nullable=True)
    confirmed_loss = Column(Boolean, default=False)
    recovered_value = Column(DECIMAL(15, 2), nullable=True)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

    company = relationship("Company", back_populates="investigations")
    anomaly = relationship("Anomaly", back_populates="investigations")


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    company_id = Column(UUID(as_uuid=True), ForeignKey("companies.id"), nullable=False)
    user_id = Column(String(255), nullable=False)
    action = Column(String(100), nullable=False)
    entity_type = Column(String(50), nullable=False)
    entity_id = Column(String(255), nullable=False)
    metadata = Column(JSON, default={})
    created_at = Column(DateTime, server_default=func.now())

    company = relationship("Company", back_populates="audit_logs")
