import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'app';
  isAdminRoute = false;

  constructor(private router: Router) {
    this.isAdminRoute = this.router.url.startsWith('/admin');
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(() => {
      this.isAdminRoute = this.router.url.startsWith('/admin');
    });
  }
}
