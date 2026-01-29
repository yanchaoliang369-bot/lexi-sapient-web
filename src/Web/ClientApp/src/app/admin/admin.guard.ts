import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> {
    // 检查用户是否已登录
    return this.http.get('/api/User', { observe: 'response', withCredentials: true }).pipe(
      map(response => {
        if (response.status === 200) {
          // 已登录，允许访问
          return true;
        } else {
          // 未登录，重定向到登录页
          this.router.navigate(['/admin/login'], {
            queryParams: { returnUrl: state.url }
          });
          return false;
        }
      }),
      catchError(() => {
        // 请求失败，未登录，重定向到登录页
        this.router.navigate(['/admin/login'], {
          queryParams: { returnUrl: state.url }
        });
        return of(false);
      })
    );
  }
}
