import {Component, DoCheck, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {MaterialModule} from "../../material.module";
import {NavigationEnd, Router, RouterEvent, RouterLink, RouterOutlet} from "@angular/router";
import {Menu} from "../../_model/user.model";
import {CommonModule} from "@angular/common";
import {FooterComponent} from "../../footer/footer.component";
import {HeaderComponent} from "../../header/header.component";
import {filter, interval, timer} from "rxjs";
import {takeUntilDestroyed} from "@angular/core/rxjs-interop";

@Component({
  selector: 'app-appmenu',
  standalone: true,
  imports: [MaterialModule, RouterOutlet, RouterLink, CommonModule, FooterComponent, HeaderComponent],
  templateUrl: './appmenu.component.html',
  styleUrl: './appmenu.component.scss'
})

export class AppmenuComponent implements OnInit, DoCheck {
  menuList: Menu[] = [];
  loginUser: string | null = null;
  userRole: string | null = null;
  userStatus: boolean = false;

  showMenu = false;

  constructor(private router: Router) {
    router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      takeUntilDestroyed()
    ).subscribe((e: NavigationEnd) => {
      const sub = interval(5).subscribe(value => {
        sub.unsubscribe()
        this.initMenu();
      });
    });
  }

  ngOnInit(): void {
    this.initMenu();
  }

  menuState: { [key: string]: boolean } = {};

  toggleSubMenu(menuCode: string): void {
    this.menuState[menuCode] = !this.menuState[menuCode];
  }

  getIcon(menuCode: string): string {
    switch (menuCode) {
      case 'dashboard':
        return 'dashboard';
      case 'finance':
        return 'credit_card';
      case 'reports':
        return 'picture_as_pdf';
      case 'tax':
        return 'attach_money';
      case 'user-list':
        return 'group';
      default:
        return 'menu';
    }
  }

  ngDoCheck(): void {
    this.loginUser = localStorage.getItem('UserFullName') as string;
    this.Setaccess();
  }

  Setaccess() {
    let currentUrl = this.router.url;
    if (currentUrl === '/login' || currentUrl === '/resetpassword' || currentUrl === '/terms' || currentUrl == '/accountcreationsuccess' || currentUrl === '/confirmation' ||
      currentUrl === '/forgotpassword' || currentUrl === '/fnewpassword' || currentUrl === '/fotp' || currentUrl === '/register') {
      this.showMenu = false;
    } else {
      this.showMenu = true;
    }
  }

  logout(): void {
    localStorage.removeItem('userRole');
    this.menuList = [];
    this.showMenu = false; // Hide the menu after logout
    this.router.navigate(['/login'], {replaceUrl: true});
  }

  private initMenu() {
    this.userRole = localStorage.getItem('userRole');
    this.userStatus = localStorage.getItem('userStatus') === 'true';

    const allMenus: Menu[] = [
      {
        code: "dashboard",
        name: "Dashboard",
        roles: ["USER"],
        requiresStatus: true
      },
      {
        code: "tax",
        name: "TAX Config",
        roles: ["ADMIN"],
        requiresStatus: true
      },
      {
        code: "user-list",
        name: "Users",
        roles: ["ADMIN"],
        requiresStatus: true
      },
      {
        code: "finance",
        name: "Finance",
        roles: ["USER"],
        requiresStatus: true
      },
      {
        code: "reports",
        name: "Reports",
        roles: ["USER"],
        requiresStatus: true
      }
    ];

    this.menuList = allMenus
      .filter(menu =>
        menu.roles.includes(this.userRole || "") &&
        (!menu.requiresStatus || this.userStatus)
      )
      .map(menu => ({
        ...menu,
        subMenus: menu.subMenus?.filter(sub => sub.roles.includes(this.userRole || ""))
      }));
  }
}




