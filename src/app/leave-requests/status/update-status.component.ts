import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import {
  LeaveRequestServiceProxy,
  UpdateLeaveStatusDto
} from '@shared/service-proxies/service-proxies';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-status',
  templateUrl: './update-status.component.html',
  standalone: false
})
export class UpdateStatusComponent implements OnInit {

  leaveId: number = 0;
  status: string = 'Pending';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private _leaveService: LeaveRequestServiceProxy
  ) {}

  ngOnInit(): void {

    this.leaveId = Number(
      this.route.snapshot.paramMap.get('id')
    );

  }

  save(): void {

    const input = new UpdateLeaveStatusDto();

    input.id = this.leaveId;
    input.status = this.status;

    this._leaveService
      .updateStatus(input)
      .subscribe(() => {

        alert('Status Updated Successfully');

        this.router.navigate([
          '/app/leave-requests'
        ]);

      });

  }

}