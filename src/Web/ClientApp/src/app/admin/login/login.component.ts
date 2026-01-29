import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  returnUrl = '/admin';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    // 获取返回URL
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/admin';
    
    // 检查是否已登录
    this.checkAuthStatus();
  }

  checkAuthStatus(): void {
    // 检查是否已经登录
    this.http.get('/api/User', { observe: 'response' }).subscribe({
      next: (response) => {
        if (response.status === 200) {
          // 已登录，跳转到后台
          this.router.navigate([this.returnUrl]);
        }
      },
      error: () => {
        // 未登录，显示登录表单
      }
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // 使用表单提交方式登录，重定向到Identity登录页面
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = '/Identity/Account/Login';
    form.style.display = 'none';

    const emailInput = document.createElement('input');
    emailInput.type = 'hidden';
    emailInput.name = 'Input.Email';
    emailInput.value = this.loginForm.value.email;

    const passwordInput = document.createElement('input');
    passwordInput.type = 'hidden';
    passwordInput.name = 'Input.Password';
    passwordInput.value = this.loginForm.value.password;

    const rememberMeInput = document.createElement('input');
    rememberMeInput.type = 'hidden';
    rememberMeInput.name = 'Input.RememberMe';
    rememberMeInput.value = 'false';

    const returnUrlInput = document.createElement('input');
    returnUrlInput.type = 'hidden';
    returnUrlInput.name = 'ReturnUrl';
    returnUrlInput.value = this.returnUrl;

    form.appendChild(emailInput);
    form.appendChild(passwordInput);
    form.appendChild(rememberMeInput);
    form.appendChild(returnUrlInput);
    document.body.appendChild(form);

    // 先获取防伪令牌
    this.http.get('/Identity/Account/Login?returnUrl=' + encodeURIComponent(this.returnUrl), { 
      responseType: 'text',
      withCredentials: true 
    }).subscribe({
      next: (html) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const tokenInput = doc.querySelector('input[name="__RequestVerificationToken"]') as HTMLInputElement;
        
        if (tokenInput) {
          const tokenField = document.createElement('input');
          tokenField.type = 'hidden';
          tokenField.name = '__RequestVerificationToken';
          tokenField.value = tokenInput.value;
          form.appendChild(tokenField);
          
          // 提交表单
          form.submit();
        } else {
          this.isLoading = false;
          this.errorMessage = '无法获取登录令牌，请刷新页面重试';
          document.body.removeChild(form);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = '无法连接到服务器';
        document.body.removeChild(form);
        console.error('Token fetch error:', error);
      }
    });
  }
}
