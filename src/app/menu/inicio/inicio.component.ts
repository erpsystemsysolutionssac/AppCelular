import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/service/login.service';
import { ToolsService } from 'src/app/service/tools.service';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.scss'],
})
export class InicioComponent implements OnInit {

  constructor(
    public loginService: LoginService,
    private router: Router,
    private toolsService: ToolsService
  ) { }

  ngOnInit() {

  }

  irModulo(modulo: string, acceso: string){
    if (!this.isAcceso(acceso)) {
      this.toolsService.mostrarAlerta('No tiene el permiso activo', 'warning')
      return;
    }

    this.loginService.updateModulo(modulo)
    this.router.navigate(['/'+modulo]);
  }

  isAcceso(modulo: string){

    const permisos  = this.loginService.permisosUsu;
    let resp = permisos.find((p: any) => p.modulo == modulo);

    if (resp) {
      return resp.acceso == 'S';
    }
    return false;
    
  }
}
