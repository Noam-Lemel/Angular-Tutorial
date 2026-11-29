import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../services/login.service';

export const loginGuard: CanActivateFn = (route, state) => {
  const loginService=inject(LoginService);
  const router=inject(Router);

  // כשיש user
  if(!!loginService.myUser) return true;

  // כשאין user
  loginService.sendUnAuthMessage('You must login to enter to chat rooms');
  return router.createUrlTree(['/user']);
};
