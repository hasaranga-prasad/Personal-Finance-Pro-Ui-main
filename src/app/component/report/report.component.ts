import { Component, OnInit } from '@angular/core';
import { MaterialModule } from "../../material.module";
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { NgForOf } from "@angular/common";
import { ToastrService } from "ngx-toastr";
import { Router } from "@angular/router";
import { ReportsService } from "../../_service/reports/reports.service";
import { reportsModel } from "../../_model/reports.model";
import { jsPDF } from "jspdf";
import 'jspdf-autotable';
import autoTable from "jspdf-autotable";
import {MatTooltip} from "@angular/material/tooltip";

@Component({
  selector: 'app-report',
  standalone: true,
    imports: [
        MaterialModule,
        ReactiveFormsModule,
        NgForOf,
        FormsModule,
        MatTooltip,
    ],
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.scss']
})
export class ReportComponent implements OnInit {
  _reportForm: FormGroup;
  token: string | null = localStorage.getItem('token');
  userId: string | null = localStorage.getItem('userId');
  _response: any;
  years: number[] = [];
  selectedYear: number | null = null;
  finalDate: string = '';
  previousYearDate: string = '';

  constructor(
    private builder: FormBuilder,
    private service: ReportsService,
    private toaster: ToastrService,
    private router: Router
  ) {
    for (let year = 2023; year <= 2025; year++) {
      this.years.push(year);
    }
    this._reportForm = this.builder.group({
      selectedYear: ['', Validators.required],
      expenditureSolarAmount: ['', [Validators.min(0), Validators.max(6000000)]],
      taxCreditT10: ['', [Validators.min(0)]],
      whtPaid: ['', [Validators.min(0)]],
      lastYearTaxCredit: ['', [Validators.min(0)]],
    });
  }

  ngOnInit(): void {
    if (!this.token || !this.userId) {
      this.toaster.error('Authentication error, please log in again.', 'Error');
      this.router.navigate(['/login']);
      return;
    }
  }

  setDate() {
    const selectedYear = this._reportForm.get('selectedYear')?.value;
    if (selectedYear) {
      this.finalDate = `${selectedYear}-03-31`;
      const previousYear = selectedYear - 1;
      this.previousYearDate = `${previousYear}-04-01`;
      console.log("Selected Date: ", this.finalDate);
      console.log("Previous Year Date: ", this.previousYearDate);
    }
  }

  proceedReportGenerate() {
    if (this._reportForm.invalid) {
      this.toaster.warning('Please fill all required fields');
      return;
    }
    let _obj: reportsModel = {
      taxYearStartDate: this.previousYearDate,
      taxYearEndDate: this.finalDate,
      expenditureSolarAmount: this._reportForm.value.expenditureSolarAmount,
      taxCreditT10: this._reportForm.value.taxCreditT10,
      whtPaid: this._reportForm.value.whtPaid,
      lastYearTaxCredit: this._reportForm.value.lastYearTaxCredit,
      userId: this.userId
    };
    this.service.getAllTaxSlabsForMaineReport(_obj, this.token).subscribe({
      next: (response) => {
        this._response =response
        this.toaster.success('Report created successfully!');
        this.resetForm();
        this.generatePDF(this._response.reportInfo);
      },
      error: () => {
        this.toaster.error('Failed to create report');
      }
    });
  }

  resetForm() {
    this._reportForm.reset();
  }

  generatePDF(reportData: any) {
   let doc:any ;
    doc = new jsPDF();
    let yPosition = 10;
    const margin = 10;

    // Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('Individual Income Tax (IIT) Report', 105, 14, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`Period: ${this.previousYearDate} to ${this.finalDate}`, 105, 23, { align: 'center' });

    // hr line
    doc.setLineWidth(0.5);
    doc.line(10, 30, 200, 30); // Horizontal line below title

    // title
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('EMPLOYMENT', 10, 40);

    // row
    doc.setFont('helvetica', 'normal');
    doc.text('Employment Income:', 10, 50);
    doc.text(`${new Intl.NumberFormat('en-US', {
      style: 'currency', // Change to 'decimal' if you don't need a currency symbol
      currency: 'LKR', // Specify the desired currency (e.g., 'EUR', 'INR')
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(reportData.totalEmploymentIncome)}`, 200, 50, { align: 'right' });

    // title
    doc.setFont('helvetica', 'bold');
    doc.text('INVESTMENT INCOME', 10, 60);

    // row
    doc.setFont('helvetica', 'normal');
    doc.text('Interest Income:', 10, 70);
    doc.text(`${new Intl.NumberFormat('en-US', {
      style: 'currency', // Change to 'decimal' if you don't need a currency symbol
      currency: 'LKR', // Specify the desired currency (e.g., 'EUR', 'INR')
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(reportData.totalInterestIncome)}`, 200, 70, { align: 'right' });

    // row
    doc.setFont('helvetica', 'normal');
    doc.text('Other Income:', 10, 80);
    doc.text(`${new Intl.NumberFormat('en-US', {
      style: 'currency', // Change to 'decimal' if you don't need a currency symbol
      currency: 'LKR', // Specify the desired currency (e.g., 'EUR', 'INR')
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(reportData.totalOtherIncome)}`, 200, 80, { align: 'right' });

    // title
    doc.setFont('helvetica', 'bold');
    doc.text('TOTAL INCOME:', 10, 90);
    doc.text(`${new Intl.NumberFormat('en-US', {
      style: 'currency', // Change to 'decimal' if you don't need a currency symbol
      currency: 'LKR', // Specify the desired currency (e.g., 'EUR', 'INR')
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(reportData.totalIncome)}`, 200, 90, { align: 'right' });

    // title
    doc.setFont('helvetica', 'bold');
    doc.text('(LESS):', 10, 100);

    // row
    doc.setFont('helvetica', 'normal');
    doc.text('Tax Free Allowance:', 10, 110);
    doc.text(`${new Intl.NumberFormat('en-US', {
      style: 'currency', // Change to 'decimal' if you don't need a currency symbol
      currency: 'LKR', // Specify the desired currency (e.g., 'EUR', 'INR')
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(reportData.taxFreeAmount)}`, 200, 110, { align: 'right' });

    // row
    doc.setFont('helvetica', 'normal');
    doc.text('Expenditure on Solar Panels (Max 600,000 Rs.)', 10, 120);
    doc.text(`${new Intl.NumberFormat('en-US', {
      style: 'currency', // Change to 'decimal' if you don't need a currency symbol
      currency: 'LKR', // Specify the desired currency (e.g., 'EUR', 'INR')
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(reportData.expenditureSolarAmount)}`, 200, 120, { align: 'right' });

    // title
    doc.setFont('helvetica', 'bold');
    doc.text('TAXABLE INCOME:', 10, 130);
    doc.text(`${new Intl.NumberFormat('en-US', {
      style: 'currency', // Change to 'decimal' if you don't need a currency symbol
      currency: 'LKR', // Specify the desired currency (e.g., 'EUR', 'INR')
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(reportData.taxableIncome)}`, 200, 130, { align: 'right' });

    // title
    doc.setFont('helvetica', 'bold');
    doc.text('TAX PAYABLE:', 10, 140);


    // Create Tax Slabs Table
    const currencyFormatter = new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
    });

    autoTable(doc, {
      startY: 145,
      head: [['Slab', 'Income Range', 'Taxable Income', 'Tax Amount']],
      body: reportData.taxTable.map((slab: { id: any; lowerIncomeLimit: any; upperIncomeLimit: number; percentage: any; taxableIncome: any; taxAmount: number; }) => [
        `Slab ${slab.id}`,
        `${currencyFormatter.format(slab.lowerIncomeLimit)} - ${slab.upperIncomeLimit === -1 ? "UP" : currencyFormatter.format(slab.upperIncomeLimit)} @ ${slab.percentage}%`,
        currencyFormatter.format(Math.round(slab.taxableIncome)), // Rounded Taxable Income
        currencyFormatter.format(Math.round(slab.taxAmount)), // Rounded Tax Amount
      ]),
      margin: { top: 0 },
      theme: 'grid',
      styles: {
        fontSize: 11,
        cellPadding: 3,
        halign: 'left', // Default alignment for all columns
      },
      columnStyles: {
        2: { halign: 'right' }, // Align Taxable Income to the right
        3: { halign: 'right' }, // Align Tax Amount to the right
      },
      tableWidth: 'auto',
    });

    // row
    doc.setFont('helvetica', 'bold');
    doc.text('TOTAL INDIVIDUAL INCOME TAX:', 10, 220);
    doc.text(`${new Intl.NumberFormat('en-US', {
      style: 'currency', // Change to 'decimal' if you don't need a currency symbol
      currency: 'LKR', // Specify the desired currency (e.g., 'EUR', 'INR')
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(reportData.totalTaxAmount)}`, 200, 220, { align: 'right' });

    // row
    doc.setFont('helvetica', 'normal');
    doc.text('TAX CREDIT - T10:', 10, 230);
    doc.text(`- ( ${new Intl.NumberFormat('en-US', {
      style: 'currency', // Change to 'decimal' if you don't need a currency symbol
      currency: 'LKR', // Specify the desired currency (e.g., 'EUR', 'INR')
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(reportData.taxCreditT10 ?? ' 0.00')} )`, 200, 230, { align: 'right' });

    // row
    doc.setFont('helvetica', 'normal');
    doc.text('WHT Paid as per the WHT Certificates:', 10, 240);
    doc.text(`- ( ${new Intl.NumberFormat('en-US', {
      style: 'currency', // Change to 'decimal' if you don't need a currency symbol
      currency: 'LKR', // Specify the desired currency (e.g., 'EUR', 'INR')
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(reportData.whtPaid ?? ' 0.00')} )`, 200, 240, { align: 'right' });

    // row
    doc.setFont('helvetica', 'normal');
    doc.text('Balance paid on or before 30th September:', 10, 250);
    doc.text(`${new Intl.NumberFormat('en-US', {
      style: 'currency', // Change to 'decimal' if you don't need a currency symbol
      currency: 'LKR', // Specify the desired currency (e.g., 'EUR', 'INR')
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(reportData.totalTaxAmount - reportData.taxCreditT10 - reportData.whtPaid)}`, 200, 250, { align: 'right' });


    // row
    doc.setFont('helvetica', 'normal');
    doc.text('Last year Tax Credit:', 10, 260);
    doc.text(`- ( ${new Intl.NumberFormat('en-US', {
      style: 'currency', // Change to 'decimal' if you don't need a currency symbol
      currency: 'LKR', // Specify the desired currency (e.g., 'EUR', 'INR')
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(reportData.lastYearTaxCredit ?? ' 0.00')} )`, 200, 260, { align: 'right' });


    // hr line
    doc.setLineWidth(0.2);
    doc.line(10, 270, 200, 270);

    // row
    doc.setFont('helvetica', 'bold');
    doc.text('BALANCE TAX TO BE PAID:', 10, 280);

    doc.text(`${new Intl.NumberFormat('en-US', {
      style: 'currency', // Change to 'decimal' if you don't need a currency symbol
      currency: 'LKR', // Specify the desired currency (e.g., 'EUR', 'INR')
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(reportData.totalTaxAmount - reportData.taxCreditT10 - reportData.whtPaid - reportData.lastYearTaxCredit)}`, 200, 280, { align: 'right' });

    // Final output and download
    doc.save('IIT_Report.pdf');
  }
}
