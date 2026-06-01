import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

import {
LeaveRequestServiceProxy,
UpdateLeaveStatusDto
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
) { }

ngOnInit(): void {
this.getAll();
}

getAll(): void {


this._leaveService.getAll()
  .subscribe((result: any) => {

    this.leaves = [...result];

    this.cdr.detectChanges();

  });


}

create(): void {
this.router.navigate(['/app/leave-requests/create']);
}

edit(id: number): void {
this.router.navigate(['/app/leave-requests/edit', id]);
}

updateStatus(id: number): void {

  console.log('Status Clicked', id);

  this.router.navigate([
    '/app/leave-requests/status',
    id
  ]);

}

delete(id: number): void {


if (!confirm('Are you sure you want to delete this leave request?')) {
  return;
}

this._leaveService.delete(id)
  .subscribe(() => {

    alert('Leave Request Deleted Successfully');

    this.getAll();

  });


}

}
