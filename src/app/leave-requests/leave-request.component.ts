import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

import {
  LeaveRequestServiceProxy
} from '@shared/service-proxies/service-proxies';

@Component({
  selector: 'app-leave-request',
  templateUrl: './leave-request.component.html',
  standalone: false
})
export class LeaveRequestComponent implements OnInit {

  leaves: any[] = [];

  constructor(
    private router: Router,
    private _leaveService: LeaveRequestServiceProxy,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('Leave List Loaded');
    this.getAll();
  }

  getAll(): void {

  this._leaveService.getAll()
    .subscribe((result: any) => {

        this.leaves = [];
      this.leaves = [...result];

      this.cdr.detectChanges();

      console.log(this.leaves);

    });

}

  create(): void {
    this.router.navigate(['/app/leave-requests/create']);
  }

  edit(id: number): void {
    this.router.navigate(['/app/leave-requests/edit', id]);
  }
}