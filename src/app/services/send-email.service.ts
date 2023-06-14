import { Injectable } from '@angular/core';

import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import { environment } from '../../../environment';
import { FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class SendEmailService {
  constructor() {}

  sendEmail(e: Event, contactForm: FormGroup) {
    let form = e.target;
    e.preventDefault();
    emailjs
      .sendForm(
        environment.SERVICE_ID,
        environment.TEMPLATE_ID,
        e.target as HTMLFormElement,
        environment.PUBLIC_KEY
      )
      .then(
        (result: EmailJSResponseStatus) => {
          console.log(result.text);
          contactForm.reset();
        },
        (error) => {
          console.log(error.text);
        }
      );
  }
}
