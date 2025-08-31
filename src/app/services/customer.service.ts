import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Customer {
  id?: number;
  customerName: string;
  address1: string;
  address2: string;
  cityId: number;
  email: string;
  phone: string;
  mobile: string;
  identificationNo: string;
  isLegal: boolean;
  isExistingCus: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private apiUrl = 'http://localhost:1919/api/v1/customers'; // Using proxy configuration

  constructor(private http: HttpClient) {}

  getAll(): Observable<Customer[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response.data || [])

    );
  }

  create(customer: Customer): Observable<Customer> {
    return this.http.post<any>(this.apiUrl, customer).pipe(
      map(response => response.data || customer)
    );
  }

  update(customer: Customer): Observable<Customer> {
    return this.http.put<any>(`${this.apiUrl}/${customer.id}`, customer).pipe(
      map(response => response.data || customer)
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
