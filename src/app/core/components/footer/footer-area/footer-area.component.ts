import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { SendEmailService } from 'src/app/services/send-email.service';

@Component({
  selector: 'app-footer-area',
  templateUrl: './footer-area.component.html',
  styleUrls: ['./footer-area.component.css'],
})
export class FooterAreaComponent {
  constructor(
    private formBuilder: FormBuilder,
    private sendEmailService: SendEmailService
  ) {}

  subscribeForm!: FormGroup;

  ngOnInit(): void {
    this.subscribeForm = this.formBuilder.group({
      email: new FormControl('', [Validators.email]),
    });
  }

  onSubmit(e: Event) {
    this.sendEmailService.sendEmail(e, this.subscribeForm);
  }
}
