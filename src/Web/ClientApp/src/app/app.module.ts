import { BrowserModule } from '@angular/platform-browser';
import { APP_ID, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { ModalModule } from 'ngx-bootstrap/modal';
import { CarouselModule } from 'ngx-bootstrap/carousel';

import { AppComponent } from './app.component';
import { NavMenuComponent } from './nav-menu/nav-menu.component';
import { HomeComponent } from './home/home.component';
import { CounterComponent } from './counter/counter.component';
import { FetchDataComponent } from './fetch-data/fetch-data.component';
import { TodoComponent } from './todo/todo.component';
import { CompanyHomeComponent } from './company-home/company-home.component';
import { ChatWidgetComponent } from './chat-widget/chat-widget.component';
import { ContactPageComponent } from './contact-page/contact-page.component';
import { SideActionsComponent } from './side-actions/side-actions.component';
import { ServicesPageComponent } from './services-page/services-page.component';
import { AdvantagesPageComponent } from './advantages-page/advantages-page.component';
import { AboutPageComponent } from './about-page/about-page.component';
import { WhitepaperPageComponent } from './whitepaper-page/whitepaper-page.component';
import { PageModulesComponent } from './page-modules/page-modules.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { LoginComponent } from './admin/login/login.component';
import { AdminGuard } from './admin/admin.guard';
import { AuthorizeInterceptor } from 'src/api-authorization/authorize.interceptor';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { GlobalHeaderComponent } from './company-home/components/global-header/global-header.component';
import { HeroSliderComponent } from './company-home/components/hero-slider/hero-slider.component';
import { QuickLinksComponent } from './company-home/components/quick-links/quick-links.component';
import { HomeSectionsComponent } from './company-home/components/home-sections/home-sections.component';
import { FloatingSidebarComponent } from './company-home/components/floating-sidebar/floating-sidebar.component';
import { SiteFooterComponent } from './company-home/components/site-footer/site-footer.component';

@NgModule({
    declarations: [
        AppComponent,
        NavMenuComponent,
        HomeComponent,
        CounterComponent,
        FetchDataComponent,
        TodoComponent,
        CompanyHomeComponent,
        ChatWidgetComponent,
        ContactPageComponent,
        SideActionsComponent,
        ServicesPageComponent,
        AdvantagesPageComponent,
        AboutPageComponent,
        WhitepaperPageComponent,
        PageModulesComponent,
        AdminDashboardComponent,
        LoginComponent,
        GlobalHeaderComponent,
        HeroSliderComponent,
        QuickLinksComponent,
        HomeSectionsComponent,
        FloatingSidebarComponent,
        SiteFooterComponent
    ],
    bootstrap: [AppComponent],
    imports: [
        BrowserModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule.forRoot([
            { path: '', component: CompanyHomeComponent, pathMatch: 'full' },
            { path: 'about', component: AboutPageComponent },
            { path: 'services', component: ServicesPageComponent },
            { path: 'advantages', component: AdvantagesPageComponent },
            { path: 'whitepaper', component: WhitepaperPageComponent },
            { path: 'contact', component: ContactPageComponent },
            { path: 'admin/login', component: LoginComponent },
            { path: 'admin', component: AdminDashboardComponent, canActivate: [AdminGuard] },
            { path: 'home', component: HomeComponent },
            { path: 'counter', component: CounterComponent },
            { path: 'fetch-data', component: FetchDataComponent },
            { path: 'todo', component: TodoComponent }
        ]),
        BrowserAnimationsModule,
        ModalModule.forRoot(),
        CarouselModule.forRoot()],
    providers: [
        { provide: APP_ID, useValue: 'ng-cli-universal' },
        { provide: HTTP_INTERCEPTORS, useClass: AuthorizeInterceptor, multi: true },
        AdminGuard,
        provideHttpClient(withInterceptorsFromDi())
    ]
})
export class AppModule { }
