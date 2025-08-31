import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CustomerService, Customer } from '../../services/customer.service';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './customer-list.component.html',
  styleUrls: ['./customer-list.component.scss']
})
export class CustomerListComponent implements OnInit {
  customers: Customer[] = [];
  addForm: FormGroup;

  constructor(private service: CustomerService, private fb: FormBuilder) {
    this.addForm = this.fb.group({
      customerName: [''],
      address1: [''],
      address2: [''],
      cityId: [1],
      email: [''],
      phone: [''],
      mobile: [''],
      identificationNo: [''],
      isLegal: [false],
      isExistingCus: [false]
    });
  }

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers() {
    this.service.getAll().subscribe(data => this.customers = data);
  }

  addCustomer() {
    this.service.create(this.addForm.value).subscribe(() => {
      this.addForm.reset();
      this.loadCustomers();
    });
  }

  deleteCustomer(id: number) {
    this.service.delete(id).subscribe(() => this.loadCustomers());
  }
}
