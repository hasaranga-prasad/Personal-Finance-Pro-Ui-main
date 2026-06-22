// Period
doc.setFontSize(10);
doc.setFont('helvetica', 'normal');
doc.text(`Period: ${this.previousYearDate} to ${this.finalDate}`, margin, yPosition);
yPosition += 10;

// EMPLOYMENT Income
doc.setFontSize(12);
doc.setFont('helvetica', 'bold');
doc.text('EMPLOYMENT', margin, yPosition);
yPosition += 8;
doc.setFontSize(10);
doc.setFont('helvetica', 'normal');
doc.text(`Employment Income: Rs. ${reportData.totalEmploymentIncome}`, margin, yPosition);
yPosition += 10;

// INVESTMENT INCOME Section
doc.setFontSize(12);
doc.setFont('helvetica', 'bold');
doc.text('INVESTMENT INCOME', margin, yPosition);
yPosition += 8;
doc.setFontSize(10);
doc.setFont('helvetica', 'normal');
doc.text(`Interest Income: Rs. ${reportData.totalInterestIncome}`, margin, yPosition);
yPosition += 10;
doc.text(`Other Income: Rs. ${reportData.totalOtherIncome}`, margin, yPosition);
yPosition += 10;
doc.text(`Total Income: Rs. ${reportData.totalIncome}`, margin, yPosition);
yPosition += 10;

// LESS Section
doc.setFontSize(12);
doc.setFont('helvetica', 'bold');
doc.text('LESS:', margin, yPosition);
yPosition += 8;
doc.setFontSize(10);
doc.setFont('helvetica', 'normal');
doc.text(`Tax Free Allowance: Rs. ${reportData.taxFreeAmount}`, margin, yPosition);
yPosition += 10;
doc.text(`Expenditure on Solar Panels: Rs. ${reportData.expenditureSolarAmount}`, margin, yPosition);
yPosition += 10;
doc.text(`TAXABLE INCOME: Rs. ${reportData.taxableIncome}`, margin, yPosition);
yPosition += 10;

// TAX PAYABLE Section (Table)
doc.setFontSize(12);
doc.setFont('helvetica', 'bold');
doc.text('TAX PAYABLE', margin, yPosition);
yPosition += 8;

// Create Tax Slabs Table
autoTable(doc, {
  startY: yPosition,
  head: [['Slab', 'Income Range', 'Taxable Income', 'Tax Amount']],
  body: reportData.taxTable.map((slab: { id: any; lowerIncomeLimit: any; upperIncomeLimit: number; percentage: any; taxableIncome: any; taxAmount: number; }) => [
    `Slab ${slab.id}`,
    `Rs. ${slab.lowerIncomeLimit} - Rs. ${slab.upperIncomeLimit === -1 ? "UP" : slab.upperIncomeLimit} @ ${slab.percentage}%`,
    `Rs. ${slab.taxableIncome}`,
    `Rs. ${slab.taxAmount.toFixed(2)}`
  ]),
  margin: { top: 5 },
  theme: 'grid',
  styles: {
    fontSize: 8,
    cellPadding: 3,
  },
});

yPosition = doc.lastAutoTable.finalY + 10; // Update yPosition after table

// TOTAL TAX Section
doc.setFontSize(12);
doc.setFont('helvetica', 'bold');
doc.text(`TOTAL INDIVIDUAL INCOME TAX: Rs. ${reportData.totalTaxAmount.toFixed(2)}`, margin, yPosition);
yPosition += 10;

// CREDITS and PAYMENTS Section
doc.setFontSize(12);
doc.setFont('helvetica', 'bold');
doc.text('TAX CREDIT - T10', margin, yPosition);
yPosition += 8;
doc.setFontSize(10);
doc.setFont('helvetica', 'normal');
doc.text(`Rs. ${reportData.taxCreditT10 ?? 'N/A'}`, margin, yPosition);
yPosition += 10;

doc.text('WHT Paid as per WHT Certificates', margin, yPosition);
yPosition += 10;
doc.text(`Rs. ${reportData.whtPaid ?? 'N/A'}`, margin, yPosition);
yPosition += 10;

doc.text('Balance Tax to be Paid', margin, yPosition);
yPosition += 10;
doc.text(`Rs. ${(reportData.totalTaxAmount - (reportData.taxCreditT10 ?? 0) - (reportData.whtPaid ?? 0)).toFixed(2)}`, margin, yPosition);
