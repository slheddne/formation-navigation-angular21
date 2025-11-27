import { inject } from "@angular/core";
import { CanActivateFn, CanDeactivateFn, Router } from "@angular/router";

export abstract class InfotelGuard {

  static numericParam(paramName: string, redirectTo?: string): CanActivateFn {
    return (route, state) => {
      if (!isNaN(+route.params[paramName])) return true;
      return redirectTo ? inject(Router).createUrlTree([redirectTo]) : false;
    }
  }

  static exitForm(): CanDeactivateFn<OnExit> {
    return (component, route, state, next) => {
      let exit = component.canExit;

      if (!exit) {
        exit = confirm(component.exitConfirmMessage ?? 'Êtes-vous sûr de vouloir quitter cette page ? Les données non sauvegardées seront perdues.');
        if (exit) component.ngOnExit();

      }
      return exit;
    }

  }
}

export interface OnExit {
  canExit: boolean;
  exitConfirmMessage?: string;
  ngOnExit(): void;
}
