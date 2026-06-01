import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import {
  LeaveRequestServiceProxy
} from '@shared/service-proxies/service-proxies';

@Component({
  selector: 'app-edit-leave-request',
  templateUrl: './edit-leave-request.component.html',
  standalone: false
})
export class EditLeaveRequestComponent implements OnInit {

  leaveForm!: FormGroup;
  leaveId: number = 0;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private _leaveService: LeaveRequestServiceProxy
  ) {}

  ngOnInit(): void {

    this.leaveId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.leaveForm = this.fb.group({
      employeeName: ['', Validators.required],
      leaveType: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      reason: ['']
    });

    this.getLeave();
  }

  getLeave(): void {

    console.log('Get Leave By Id => ', this.leaveId);

    this._leaveService
      .get(this.leaveId)
      .subscribe((result: any) => {

        console.log(result);

        this.leaveForm.patchValue({
          employeeName: result.employeeName,
          leaveType: result.leaveType,
          startDate: result.startDate,
          endDate: result.endDate,
          reason: result.reason
        });

      });

  }

  update(): void {

    if (this.leaveForm.invalid) {
      return;
    }

    const input = {
      id: this.leaveId,
      ...this.leaveForm.value
    };

    console.log(input);

    this._leaveService
      .update(input)
      .subscribe(() => {

        console.log('Updated Successfully');

        this.router.navigateByUrl('/', {
          skipLocationChange: true
        }).then(() => {

          this.router.navigate([
            '/app/leave-requests'
          ]);

        });

      });

  }

}