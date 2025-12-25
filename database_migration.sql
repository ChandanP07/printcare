-- Database Migration Script for PrintCare Management System
-- Run this script to ensure all required fields and relationships are in place

-- First, let's ensure all enums exist
-- This will create the enums if they don't exist, or do nothing if they do

DO $$ BEGIN
    CREATE TYPE "Role" AS ENUM ('ADMIN', 'MANAGER', 'EMPLOYEE', 'CLIENT');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "ClientType" AS ENUM ('REGULAR', 'FRANCHISE', 'DEALER', 'DISTRIBUTOR');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "PrinterType" AS ENUM ('LASER', 'INKJET', 'DOT_MATRIX', 'THERMAL');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "PrinterCondition" AS ENUM ('NEW', 'GOOD', 'FAIR', 'NEEDS_REPAIR', 'RETIRED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "RentalType" AS ENUM ('MONTHLY_RENTAL', 'PER_PAGE', 'FIXED_RENTAL');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "CartridgeType" AS ENUM ('ORIGINAL', 'COMPATIBLE', 'REFILLED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "CartridgeColor" AS ENUM ('BLACK', 'CYAN', 'MAGENTA', 'YELLOW', 'COLOR');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "CartridgeCondition" AS ENUM ('NEW', 'REFILLED', 'EMPTY', 'DAMAGED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "OrderStatus" AS ENUM ('PENDING', 'CONFIRMED', 'PROCESSING', 'READY', 'DISPATCHED', 'DELIVERED', 'CANCELLED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "OrderPriority" AS ENUM ('LOW', 'NORMAL', 'HIGH', 'URGENT');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "DispatchStatus" AS ENUM ('PENDING', 'DISPATCHED', 'IN_TRANSIT', 'DELIVERED', 'RETURNED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "BillType" AS ENUM ('CARTRIDGE', 'RENTAL', 'PER_PAGE', 'INSTALLATION', 'MAINTENANCE');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "BillStatus" AS ENUM ('PENDING', 'SENT', 'PAID', 'OVERDUE', 'CANCELLED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "PaymentMethod" AS ENUM ('CASH', 'CHEQUE', 'BANK_TRANSFER', 'UPI', 'CARD', 'ONLINE');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "PaymentStatus" AS ENUM ('PENDING', 'CLEARED', 'BOUNCED', 'CANCELLED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "ComplaintPriority" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "ComplaintStatus" AS ENUM ('OPEN', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'REOPENED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "ComplaintCategory" AS ENUM ('PRINTER_ISSUE', 'CARTRIDGE_ISSUE', 'BILLING_ISSUE', 'DELIVERY_ISSUE', 'SERVICE_ISSUE', 'OTHER');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "AgreementType" AS ENUM ('RENTAL', 'PER_PAGE', 'AMC', 'LEASE');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "AgreementStatus" AS ENUM ('DRAFT', 'SENT', 'SIGNED', 'ACTIVE', 'EXPIRED', 'TERMINATED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Now, let's create all the tables in the correct order to handle foreign key dependencies

-- Cities table
CREATE TABLE IF NOT EXISTS "cities" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "country" TEXT NOT NULL DEFAULT 'India',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cities_pkey" PRIMARY KEY ("id")
);

-- Users table
CREATE TABLE IF NOT EXISTS "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'EMPLOYEE',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "lastLogin" TIMESTAMP(3),
    "lastLogout" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- Clients table
CREATE TABLE IF NOT EXISTS "clients" (
    "id" TEXT NOT NULL,
    "clientCode" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "contactPerson" TEXT NOT NULL,
    "email" TEXT,
    "phone" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "cityId" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "pincode" TEXT NOT NULL,
    "gstNumber" TEXT,
    "panNumber" TEXT,
    "clientType" "ClientType" NOT NULL DEFAULT 'REGULAR',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "billingDate" INTEGER NOT NULL DEFAULT 1,
    "creditLimit" DECIMAL(12,2),
    "autoForward" BOOLEAN NOT NULL DEFAULT false,
    "hardcopyRequired" BOOLEAN NOT NULL DEFAULT false,
    "stopBillMail" BOOLEAN NOT NULL DEFAULT false,
    "isSezClient" BOOLEAN NOT NULL DEFAULT false,
    "isNgoClient" BOOLEAN NOT NULL DEFAULT false,
    "isB2cClient" BOOLEAN NOT NULL DEFAULT false,
    "fixedRental" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdById" TEXT NOT NULL,

    CONSTRAINT "clients_pkey" PRIMARY KEY ("id")
);

-- Branches table
CREATE TABLE IF NOT EXISTS "branches" (
    "id" TEXT NOT NULL,
    "branchName" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "contactPerson" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "clientId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "branches_pkey" PRIMARY KEY ("id")
);

-- Printer Models table
CREATE TABLE IF NOT EXISTS "printer_models" (
    "id" TEXT NOT NULL,
    "modelName" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "type" "PrinterType" NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "printer_models_pkey" PRIMARY KEY ("id")
);

-- Printers table
CREATE TABLE IF NOT EXISTS "printers" (
    "id" TEXT NOT NULL,
    "serialNumber" TEXT NOT NULL,
    "modelId" TEXT NOT NULL,
    "purchaseDate" TIMESTAMP(3),
    "purchasePrice" DECIMAL(10,2),
    "vendorName" TEXT,
    "condition" "PrinterCondition" NOT NULL DEFAULT 'NEW',
    "location" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "printers_pkey" PRIMARY KEY ("id")
);

-- Client Printers relationship table
CREATE TABLE IF NOT EXISTS "client_printers" (
    "id" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "printerId" TEXT NOT NULL,
    "installDate" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "rentalType" "RentalType",
    "monthlyRental" DECIMAL(8,2),
    "perPageRate" DECIMAL(5,2),
    "initialPageCount" INTEGER NOT NULL DEFAULT 0,
    "currentPageCount" INTEGER NOT NULL DEFAULT 0,
    "lastReadingDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "client_printers_pkey" PRIMARY KEY ("id")
);

-- Cartridge Models table
CREATE TABLE IF NOT EXISTS "cartridge_models" (
    "id" TEXT NOT NULL,
    "modelName" TEXT NOT NULL,
    "printerModelId" TEXT NOT NULL,
    "type" "CartridgeType" NOT NULL,
    "color" "CartridgeColor" NOT NULL DEFAULT 'BLACK',
    "pageYield" INTEGER,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cartridge_models_pkey" PRIMARY KEY ("id")
);

-- Cartridges table
CREATE TABLE IF NOT EXISTS "cartridges" (
    "id" TEXT NOT NULL,
    "modelId" TEXT NOT NULL,
    "batchNumber" TEXT,
    "manufacturingDate" TIMESTAMP(3),
    "expiryDate" TIMESTAMP(3),
    "condition" "CartridgeCondition" NOT NULL DEFAULT 'NEW',
    "location" TEXT NOT NULL DEFAULT 'WAREHOUSE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cartridges_pkey" PRIMARY KEY ("id")
);

-- Orders table
CREATE TABLE IF NOT EXISTS "orders" (
    "id" TEXT NOT NULL,
    "orderNumber" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "orderDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "requiredDate" TIMESTAMP(3),
    "status" "OrderStatus" NOT NULL DEFAULT 'PENDING',
    "priority" "OrderPriority" NOT NULL DEFAULT 'NORMAL',
    "notes" TEXT,
    "totalAmount" DECIMAL(12,2),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdById" TEXT NOT NULL,

    CONSTRAINT "orders_pkey" PRIMARY KEY ("id")
);

-- Order Items table
CREATE TABLE IF NOT EXISTS "order_items" (
    "id" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "cartridgeModelId" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unitPrice" DECIMAL(8,2) NOT NULL,
    "totalPrice" DECIMAL(10,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "order_items_pkey" PRIMARY KEY ("id")
);

-- Dispatches table
CREATE TABLE IF NOT EXISTS "dispatches" (
    "id" TEXT NOT NULL,
    "dispatchNumber" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "dispatchDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "DispatchStatus" NOT NULL DEFAULT 'PENDING',
    "deliveryBoy" TEXT,
    "vehicleNumber" TEXT,
    "courierCompany" TEXT,
    "trackingNumber" TEXT,
    "deliveryDate" TIMESTAMP(3),
    "receivedBy" TEXT,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "dispatches_pkey" PRIMARY KEY ("id")
);

-- Dispatch Items table
CREATE TABLE IF NOT EXISTS "dispatch_items" (
    "id" TEXT NOT NULL,
    "dispatchId" TEXT NOT NULL,
    "cartridgeId" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "dispatch_items_pkey" PRIMARY KEY ("id")
);

-- Bills table
CREATE TABLE IF NOT EXISTS "bills" (
    "id" TEXT NOT NULL,
    "billNumber" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "billDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dueDate" TIMESTAMP(3),
    "billType" "BillType" NOT NULL,
    "subtotal" DECIMAL(12,2) NOT NULL,
    "taxAmount" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "totalAmount" DECIMAL(12,2) NOT NULL,
    "paidAmount" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "balanceAmount" DECIMAL(12,2) NOT NULL,
    "status" "BillStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "bills_pkey" PRIMARY KEY ("id")
);

-- Bill Items table
CREATE TABLE IF NOT EXISTS "bill_items" (
    "id" TEXT NOT NULL,
    "billId" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unitPrice" DECIMAL(8,2) NOT NULL,
    "totalPrice" DECIMAL(10,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "bill_items_pkey" PRIMARY KEY ("id")
);

-- Payments table
CREATE TABLE IF NOT EXISTS "payments" (
    "id" TEXT NOT NULL,
    "paymentNumber" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "billId" TEXT,
    "paymentDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "amount" DECIMAL(12,2) NOT NULL,
    "paymentMethod" "PaymentMethod" NOT NULL,
    "chequeNumber" TEXT,
    "chequeDate" TIMESTAMP(3),
    "bankName" TEXT,
    "transactionId" TEXT,
    "status" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "payments_pkey" PRIMARY KEY ("id")
);

-- Complaints table
CREATE TABLE IF NOT EXISTS "complaints" (
    "id" TEXT NOT NULL,
    "complaintNumber" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "priority" "ComplaintPriority" NOT NULL DEFAULT 'MEDIUM',
    "status" "ComplaintStatus" NOT NULL DEFAULT 'OPEN',
    "category" "ComplaintCategory" NOT NULL,
    "reportedDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "assignedToId" TEXT,
    "resolvedDate" TIMESTAMP(3),
    "resolution" TEXT,
    "feedback" TEXT,
    "rating" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "complaints_pkey" PRIMARY KEY ("id")
);

-- Agreements table
CREATE TABLE IF NOT EXISTS "agreements" (
    "id" TEXT NOT NULL,
    "agreementNumber" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "printerId" TEXT,
    "agreementType" "AgreementType" NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "status" "AgreementStatus" NOT NULL DEFAULT 'DRAFT',
    "monthlyRental" DECIMAL(8,2),
    "perPageRate" DECIMAL(5,2),
    "securityDeposit" DECIMAL(10,2),
    "terms" TEXT,
    "signedDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "agreements_pkey" PRIMARY KEY ("id")
);

-- Page Counting table
CREATE TABLE IF NOT EXISTS "page_countings" (
    "id" TEXT NOT NULL,
    "clientPrinterId" TEXT NOT NULL,
    "readingDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "pageCount" INTEGER NOT NULL,
    "previousCount" INTEGER NOT NULL DEFAULT 0,
    "pagesUsed" INTEGER NOT NULL,
    "readBy" TEXT NOT NULL,
    "verifiedBy" TEXT,
    "verifiedDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "page_countings_pkey" PRIMARY KEY ("id")
);

-- Audit Log table
CREATE TABLE IF NOT EXISTS "audit_logs" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "table" TEXT NOT NULL,
    "recordId" TEXT NOT NULL,
    "oldValues" JSONB,
    "newValues" JSONB,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

-- Settings table
CREATE TABLE IF NOT EXISTS "settings" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "settings_pkey" PRIMARY KEY ("id")
);

-- Create unique constraints
CREATE UNIQUE INDEX IF NOT EXISTS "cities_name_key" ON "cities"("name");
CREATE UNIQUE INDEX IF NOT EXISTS "users_email_key" ON "users"("email");
CREATE UNIQUE INDEX IF NOT EXISTS "users_username_key" ON "users"("username");
CREATE UNIQUE INDEX IF NOT EXISTS "clients_clientCode_key" ON "clients"("clientCode");
CREATE UNIQUE INDEX IF NOT EXISTS "printer_models_modelName_key" ON "printer_models"("modelName");
CREATE UNIQUE INDEX IF NOT EXISTS "printers_serialNumber_key" ON "printers"("serialNumber");
CREATE UNIQUE INDEX IF NOT EXISTS "client_printers_clientId_printerId_key" ON "client_printers"("clientId", "printerId");
CREATE UNIQUE INDEX IF NOT EXISTS "cartridge_models_modelName_key" ON "cartridge_models"("modelName");
CREATE UNIQUE INDEX IF NOT EXISTS "orders_orderNumber_key" ON "orders"("orderNumber");
CREATE UNIQUE INDEX IF NOT EXISTS "dispatches_dispatchNumber_key" ON "dispatches"("dispatchNumber");
CREATE UNIQUE INDEX IF NOT EXISTS "bills_billNumber_key" ON "bills"("billNumber");
CREATE UNIQUE INDEX IF NOT EXISTS "payments_paymentNumber_key" ON "payments"("paymentNumber");
CREATE UNIQUE INDEX IF NOT EXISTS "complaints_complaintNumber_key" ON "complaints"("complaintNumber");
CREATE UNIQUE INDEX IF NOT EXISTS "agreements_agreementNumber_key" ON "agreements"("agreementNumber");
CREATE UNIQUE INDEX IF NOT EXISTS "settings_key_key" ON "settings"("key");

-- Add foreign key constraints
-- Cities to Clients
ALTER TABLE "clients" ADD CONSTRAINT IF NOT EXISTS "clients_cityId_fkey" 
    FOREIGN KEY ("cityId") REFERENCES "cities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Users to Clients
ALTER TABLE "clients" ADD CONSTRAINT IF NOT EXISTS "clients_createdById_fkey" 
    FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Clients to Branches
ALTER TABLE "branches" ADD CONSTRAINT IF NOT EXISTS "branches_clientId_fkey" 
    FOREIGN KEY ("clientId") REFERENCES "clients"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Printer Models to Printers
ALTER TABLE "printers" ADD CONSTRAINT IF NOT EXISTS "printers_modelId_fkey" 
    FOREIGN KEY ("modelId") REFERENCES "printer_models"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Client Printers relationships
ALTER TABLE "client_printers" ADD CONSTRAINT IF NOT EXISTS "client_printers_clientId_fkey" 
    FOREIGN KEY ("clientId") REFERENCES "clients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "client_printers" ADD CONSTRAINT IF NOT EXISTS "client_printers_printerId_fkey" 
    FOREIGN KEY ("printerId") REFERENCES "printers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Cartridge Models relationships
ALTER TABLE "cartridge_models" ADD CONSTRAINT IF NOT EXISTS "cartridge_models_printerModelId_fkey" 
    FOREIGN KEY ("printerModelId") REFERENCES "printer_models"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "cartridges" ADD CONSTRAINT IF NOT EXISTS "cartridges_modelId_fkey" 
    FOREIGN KEY ("modelId") REFERENCES "cartridge_models"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Orders relationships
ALTER TABLE "orders" ADD CONSTRAINT IF NOT EXISTS "orders_clientId_fkey" 
    FOREIGN KEY ("clientId") REFERENCES "clients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "orders" ADD CONSTRAINT IF NOT EXISTS "orders_createdById_fkey" 
    FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "order_items" ADD CONSTRAINT IF NOT EXISTS "order_items_orderId_fkey" 
    FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "order_items" ADD CONSTRAINT IF NOT EXISTS "order_items_cartridgeModelId_fkey" 
    FOREIGN KEY ("cartridgeModelId") REFERENCES "cartridge_models"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Dispatches relationships
ALTER TABLE "dispatches" ADD CONSTRAINT IF NOT EXISTS "dispatches_orderId_fkey" 
    FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "dispatches" ADD CONSTRAINT IF NOT EXISTS "dispatches_clientId_fkey" 
    FOREIGN KEY ("clientId") REFERENCES "clients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "dispatch_items" ADD CONSTRAINT IF NOT EXISTS "dispatch_items_dispatchId_fkey" 
    FOREIGN KEY ("dispatchId") REFERENCES "dispatches"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "dispatch_items" ADD CONSTRAINT IF NOT EXISTS "dispatch_items_cartridgeId_fkey" 
    FOREIGN KEY ("cartridgeId") REFERENCES "cartridges"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Bills relationships
ALTER TABLE "bills" ADD CONSTRAINT IF NOT EXISTS "bills_clientId_fkey" 
    FOREIGN KEY ("clientId") REFERENCES "clients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "bill_items" ADD CONSTRAINT IF NOT EXISTS "bill_items_billId_fkey" 
    FOREIGN KEY ("billId") REFERENCES "bills"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Payments relationships
ALTER TABLE "payments" ADD CONSTRAINT IF NOT EXISTS "payments_clientId_fkey" 
    FOREIGN KEY ("clientId") REFERENCES "clients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "payments" ADD CONSTRAINT IF NOT EXISTS "payments_billId_fkey" 
    FOREIGN KEY ("billId") REFERENCES "bills"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Complaints relationships
ALTER TABLE "complaints" ADD CONSTRAINT IF NOT EXISTS "complaints_clientId_fkey" 
    FOREIGN KEY ("clientId") REFERENCES "clients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "complaints" ADD CONSTRAINT IF NOT EXISTS "complaints_assignedToId_fkey" 
    FOREIGN KEY ("assignedToId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Agreements relationships
ALTER TABLE "agreements" ADD CONSTRAINT IF NOT EXISTS "agreements_clientId_fkey" 
    FOREIGN KEY ("clientId") REFERENCES "clients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "agreements" ADD CONSTRAINT IF NOT EXISTS "agreements_printerId_fkey" 
    FOREIGN KEY ("printerId") REFERENCES "printers"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Page Countings relationships
ALTER TABLE "page_countings" ADD CONSTRAINT IF NOT EXISTS "page_countings_clientPrinterId_fkey" 
    FOREIGN KEY ("clientPrinterId") REFERENCES "client_printers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Audit Logs relationships
ALTER TABLE "audit_logs" ADD CONSTRAINT IF NOT EXISTS "audit_logs_userId_fkey" 
    FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Insert some default cities if they don't exist
INSERT INTO "cities" ("id", "name", "state", "country", "isActive", "createdAt", "updatedAt")
SELECT 
    'city_' || generate_random_uuid()::text,
    city_data.name,
    city_data.state,
    'India',
    true,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
FROM (VALUES
    ('Mumbai', 'Maharashtra'),
    ('Delhi', 'Delhi'),
    ('Bangalore', 'Karnataka'),
    ('Hyderabad', 'Telangana'),
    ('Ahmedabad', 'Gujarat'),
    ('Chennai', 'Tamil Nadu'),
    ('Kolkata', 'West Bengal'),
    ('Pune', 'Maharashtra'),
    ('Jaipur', 'Rajasthan'),
    ('Surat', 'Gujarat'),
    ('Lucknow', 'Uttar Pradesh'),
    ('Kanpur', 'Uttar Pradesh'),
    ('Nagpur', 'Maharashtra'),
    ('Indore', 'Madhya Pradesh'),
    ('Thane', 'Maharashtra'),
    ('Bhopal', 'Madhya Pradesh'),
    ('Visakhapatnam', 'Andhra Pradesh'),
    ('Pimpri-Chinchwad', 'Maharashtra'),
    ('Patna', 'Bihar'),
    ('Vadodara', 'Gujarat'),
    ('Ghaziabad', 'Uttar Pradesh'),
    ('Ludhiana', 'Punjab'),
    ('Agra', 'Uttar Pradesh'),
    ('Nashik', 'Maharashtra'),
    ('Faridabad', 'Haryana'),
    ('Meerut', 'Uttar Pradesh'),
    ('Rajkot', 'Gujarat'),
    ('Kalyan-Dombivali', 'Maharashtra'),
    ('Vasai-Virar', 'Maharashtra'),
    ('Varanasi', 'Uttar Pradesh'),
    ('Srinagar', 'Jammu and Kashmir'),
    ('Aurangabad', 'Maharashtra'),
    ('Dhanbad', 'Jharkhand'),
    ('Amritsar', 'Punjab'),
    ('Navi Mumbai', 'Maharashtra'),
    ('Allahabad', 'Uttar Pradesh'),
    ('Ranchi', 'Jharkhand'),
    ('Howrah', 'West Bengal'),
    ('Coimbatore', 'Tamil Nadu'),
    ('Jabalpur', 'Madhya Pradesh'),
    ('Gwalior', 'Madhya Pradesh'),
    ('Vijayawada', 'Andhra Pradesh'),
    ('Jodhpur', 'Rajasthan'),
    ('Madurai', 'Tamil Nadu'),
    ('Raipur', 'Chhattisgarh'),
    ('Kota', 'Rajasthan'),
    ('Chandigarh', 'Chandigarh'),
    ('Guwahati', 'Assam'),
    ('Solapur', 'Maharashtra'),
    ('Hubli-Dharwad', 'Karnataka'),
    ('Bhavnagar', 'Gujarat')
) AS city_data(name, state)
WHERE NOT EXISTS (
    SELECT 1 FROM "cities" WHERE "name" = city_data.name AND "state" = city_data.state
);

-- Insert default admin user if no users exist
INSERT INTO "users" ("id", "email", "username", "password", "role", "isActive", "createdAt", "updatedAt")
SELECT 
    'user_' || generate_random_uuid()::text,
    'admin@printcare.com',
    'admin',
    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- password: 'password'
    'ADMIN',
    true,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM "users" WHERE "role" = 'ADMIN');

-- Create some indexes for better performance
CREATE INDEX IF NOT EXISTS "idx_clients_company_name" ON "clients"("companyName");
CREATE INDEX IF NOT EXISTS "idx_clients_client_code" ON "clients"("clientCode");
CREATE INDEX IF NOT EXISTS "idx_clients_city_id" ON "clients"("cityId");
CREATE INDEX IF NOT EXISTS "idx_clients_is_active" ON "clients"("isActive");
CREATE INDEX IF NOT EXISTS "idx_clients_created_at" ON "clients"("createdAt");
CREATE INDEX IF NOT EXISTS "idx_branches_client_id" ON "branches"("clientId");
CREATE INDEX IF NOT EXISTS "idx_orders_client_id" ON "orders"("clientId");
CREATE INDEX IF NOT EXISTS "idx_orders_status" ON "orders"("status");
CREATE INDEX IF NOT EXISTS "idx_orders_order_date" ON "orders"("orderDate");
CREATE INDEX IF NOT EXISTS "idx_bills_client_id" ON "bills"("clientId");
CREATE INDEX IF NOT EXISTS "idx_bills_status" ON "bills"("status");
CREATE INDEX IF NOT EXISTS "idx_bills_bill_date" ON "bills"("billDate");
CREATE INDEX IF NOT EXISTS "idx_complaints_client_id" ON "complaints"("clientId");
CREATE INDEX IF NOT EXISTS "idx_complaints_status" ON "complaints"("status");
CREATE INDEX IF NOT EXISTS "idx_agreements_client_id" ON "agreements"("clientId");
CREATE INDEX IF NOT EXISTS "idx_agreements_status" ON "agreements"("status");
CREATE INDEX IF NOT EXISTS "idx_audit_logs_user_id" ON "audit_logs"("userId");
CREATE INDEX IF NOT EXISTS "idx_audit_logs_created_at" ON "audit_logs"("createdAt");
CREATE INDEX IF NOT EXISTS "idx_audit_logs_table" ON "audit_logs"("table");

-- Update existing updatedAt columns to have proper triggers
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $
BEGIN
    NEW."updatedAt" = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$ language 'plpgsql';

-- Create triggers for updatedAt fields
DROP TRIGGER IF EXISTS update_cities_updated_at ON "cities";
CREATE TRIGGER update_cities_updated_at BEFORE UPDATE ON "cities" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_users_updated_at ON "users";
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON "users" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_clients_updated_at ON "clients";
CREATE TRIGGER update_clients_updated_at BEFORE UPDATE ON "clients" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_branches_updated_at ON "branches";
CREATE TRIGGER update_branches_updated_at BEFORE UPDATE ON "branches" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_printer_models_updated_at ON "printer_models";
CREATE TRIGGER update_printer_models_updated_at BEFORE UPDATE ON "printer_models" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_printers_updated_at ON "printers";
CREATE TRIGGER update_printers_updated_at BEFORE UPDATE ON "printers" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_client_printers_updated_at ON "client_printers";
CREATE TRIGGER update_client_printers_updated_at BEFORE UPDATE ON "client_printers" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_cartridge_models_updated_at ON "cartridge_models";
CREATE TRIGGER update_cartridge_models_updated_at BEFORE UPDATE ON "cartridge_models" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_cartridges_updated_at ON "cartridges";
CREATE TRIGGER update_cartridges_updated_at BEFORE UPDATE ON "cartridges" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_orders_updated_at ON "orders";
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON "orders" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_order_items_updated_at ON "order_items";
CREATE TRIGGER update_order_items_updated_at BEFORE UPDATE ON "order_items" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_dispatches_updated_at ON "dispatches";
CREATE TRIGGER update_dispatches_updated_at BEFORE UPDATE ON "dispatches" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_dispatch_items_updated_at ON "dispatch_items";
CREATE TRIGGER update_dispatch_items_updated_at BEFORE UPDATE ON "dispatch_items" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_bills_updated_at ON "bills";
CREATE TRIGGER update_bills_updated_at BEFORE UPDATE ON "bills" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_bill_items_updated_at ON "bill_items";
CREATE TRIGGER update_bill_items_updated_at BEFORE UPDATE ON "bill_items" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_payments_updated_at ON "payments";
CREATE TRIGGER update_payments_updated_at BEFORE UPDATE ON "payments" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_complaints_updated_at ON "complaints";
CREATE TRIGGER update_complaints_updated_at BEFORE UPDATE ON "complaints" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_agreements_updated_at ON "agreements";
CREATE TRIGGER update_agreements_updated_at BEFORE UPDATE ON "agreements" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_page_countings_updated_at ON "page_countings";
CREATE TRIGGER update_page_countings_updated_at BEFORE UPDATE ON "page_countings" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_settings_updated_at ON "settings";
CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON "settings" 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert some default settings
INSERT INTO "settings" ("id", "key", "value", "description", "createdAt", "updatedAt")
VALUES 
    ('setting_' || generate_random_uuid()::text, 'company_name', 'PrintCare Management System', 'Company name for branding', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('setting_' || generate_random_uuid()::text, 'default_currency', 'INR', 'Default currency for billing', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('setting_' || generate_random_uuid()::text, 'tax_rate', '18', 'Default GST tax rate percentage', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('setting_' || generate_random_uuid()::text, 'auto_backup_enabled', 'true', 'Enable automatic database backups', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('setting_' || generate_random_uuid()::text, 'notification_email', 'notifications@printcare.com', 'Email for system notifications', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT ("key") DO NOTHING;

-- Insert some sample printer models if none exist
INSERT INTO "printer_models" ("id", "modelName", "brand", "type", "isActive", "createdAt", "updatedAt")
SELECT 
    'model_' || generate_random_uuid()::text,
    model_data.model_name,
    model_data.brand,
    model_data.type::printer_type,
    true,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
FROM (VALUES
    ('HP LaserJet Pro M404n', 'HP', 'LASER'),
    ('HP LaserJet Pro M15w', 'HP', 'LASER'),
    ('Canon PIXMA G2020', 'Canon', 'INKJET'),
    ('Canon PIXMA G3020', 'Canon', 'INKJET'),
    ('Epson EcoTank L3250', 'Epson', 'INKJET'),
    ('Epson EcoTank L5190', 'Epson', 'INKJET'),
    ('Brother HL-L2321D', 'Brother', 'LASER'),
    ('Brother DCP-L2541DW', 'Brother', 'LASER'),
    ('Samsung Xpress M2020', 'Samsung', 'LASER'),
    ('Xerox WorkCentre 3025', 'Xerox', 'LASER')
) AS model_data(model_name, brand, type)
WHERE NOT EXISTS (
    SELECT 1 FROM "printer_models" WHERE "modelName" = model_data.model_name
);

-- Create a function to generate client codes
CREATE OR REPLACE FUNCTION generate_client_code()
RETURNS TEXT AS $
DECLARE
    next_number INTEGER;
BEGIN
    SELECT COALESCE(MAX(CAST(SUBSTRING("clientCode" FROM 3) AS INTEGER)), 0) + 1
    INTO next_number
    FROM "clients"
    WHERE "clientCode" ~ '^CL[0-9]+;
    
    RETURN 'CL' || LPAD(next_number::TEXT, 4, '0');
END;
$ LANGUAGE plpgsql;

-- Create a function to generate order numbers
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $
DECLARE
    next_number INTEGER;
    year_part TEXT;
BEGIN
    year_part := TO_CHAR(CURRENT_DATE, 'YY');
    
    SELECT COALESCE(MAX(CAST(SUBSTRING("orderNumber" FROM LENGTH('ORD-' || year_part || '-') + 1) AS INTEGER)), 0) + 1
    INTO next_number
    FROM "orders"
    WHERE "orderNumber" LIKE 'ORD-' || year_part || '-%';
    
    RETURN 'ORD-' || year_part || '-' || LPAD(next_number::TEXT, 4, '0');
END;
$ LANGUAGE plpgsql;

-- Create a function to generate bill numbers
CREATE OR REPLACE FUNCTION generate_bill_number()
RETURNS TEXT AS $
DECLARE
    next_number INTEGER;
    year_part TEXT;
    month_part TEXT;
BEGIN
    year_part := TO_CHAR(CURRENT_DATE, 'YY');
    month_part := TO_CHAR(CURRENT_DATE, 'MM');
    
    SELECT COALESCE(MAX(CAST(SUBSTRING("billNumber" FROM LENGTH('BILL-' || year_part || month_part || '-') + 1) AS INTEGER)), 0) + 1
    INTO next_number
    FROM "bills"
    WHERE "billNumber" LIKE 'BILL-' || year_part || month_part || '-%';
    
    RETURN 'BILL-' || year_part || month_part || '-' || LPAD(next_number::TEXT, 4, '0');
END;
$ LANGUAGE plpgsql;

-- Create a function to generate agreement numbers
CREATE OR REPLACE FUNCTION generate_agreement_number()
RETURNS TEXT AS $
DECLARE
    next_number INTEGER;
    year_part TEXT;
BEGIN
    year_part := TO_CHAR(CURRENT_DATE, 'YYYY');
    
    SELECT COALESCE(MAX(CAST(SUBSTRING("agreementNumber" FROM LENGTH('AGR-' || year_part || '-') + 1) AS INTEGER)), 0) + 1
    INTO next_number
    FROM "agreements"
    WHERE "agreementNumber" LIKE 'AGR-' || year_part || '-%';
    
    RETURN 'AGR-' || year_part || '-' || LPAD(next_number::TEXT, 4, '0');
END;
$ LANGUAGE plpgsql;

-- Final verification query to check if everything is set up correctly
-- This will show the structure and sample data
DO $
DECLARE
    table_count INTEGER;
    user_count INTEGER;
    city_count INTEGER;
    setting_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO table_count
    FROM information_schema.tables 
    WHERE table_schema = 'public';
    
    SELECT COUNT(*) INTO user_count FROM "users";
    SELECT COUNT(*) INTO city_count FROM "cities";
    SELECT COUNT(*) INTO setting_count FROM "settings";
    
    RAISE NOTICE 'Database setup completed successfully!';
    RAISE NOTICE 'Tables created: %', table_count;
    RAISE NOTICE 'Users: %', user_count;
    RAISE NOTICE 'Cities: %', city_count;
    RAISE NOTICE 'Settings: %', setting_count;
END $;