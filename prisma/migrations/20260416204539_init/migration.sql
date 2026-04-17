-- CreateTable
CREATE TABLE "Registration" (
    "id" SERIAL NOT NULL,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "resStreet" TEXT NOT NULL,
    "resCity" TEXT NOT NULL,
    "resZip" TEXT NOT NULL,
    "sameAsRes" BOOLEAN NOT NULL DEFAULT false,
    "postStreet" TEXT,
    "postCity" TEXT,
    "postZip" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Registration_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Registration_email_key" ON "Registration"("email");
