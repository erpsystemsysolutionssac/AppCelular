(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["main"],{

/***/ 94114:
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppRoutingModule: () => (/* binding */ AppRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _guard_login_guard__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./guard/login.guard */ 95162);
/* harmony import */ var _login_login_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./login/login.component */ 3644);





const routes = [{
  path: '',
  redirectTo: 'menu',
  pathMatch: 'full'
}, {
  path: 'login',
  component: _login_login_component__WEBPACK_IMPORTED_MODULE_1__.LoginComponent
}, {
  path: 'menu',
  canActivate: [_guard_login_guard__WEBPACK_IMPORTED_MODULE_0__.LoginGuard],
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_menu_inicio_inicio_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./menu/inicio/inicio.module */ 53853)).then(m => m.InicioModule)
}, {
  path: 'guiaRemision',
  canActivate: [_guard_login_guard__WEBPACK_IMPORTED_MODULE_0__.LoginGuard],
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_cdk_fesm2022_scrolling_mjs-node_modules_ngx-image-cropper_fesm20-ae93b1"), __webpack_require__.e("default-src_app_submenu_components_componentes_module_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_menu_guia-remision_guia-remision_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./menu/guia-remision/guia-remision.module */ 26989)).then(m => m.GuiaRemisionModule)
}, {
  path: 'facturacion',
  canActivate: [_guard_login_guard__WEBPACK_IMPORTED_MODULE_0__.LoginGuard],
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_cdk_fesm2022_scrolling_mjs-node_modules_ngx-image-cropper_fesm20-ae93b1"), __webpack_require__.e("default-src_app_submenu_components_componentes_module_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_menu_facturacion_facturacion_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./menu/facturacion/facturacion.module */ 34149)).then(m => m.FacturacionModule)
}, {
  path: 'tomadorPedidos',
  canActivate: [_guard_login_guard__WEBPACK_IMPORTED_MODULE_0__.LoginGuard],
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_cdk_fesm2022_scrolling_mjs-node_modules_ngx-image-cropper_fesm20-ae93b1"), __webpack_require__.e("default-src_app_submenu_components_componentes_module_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_menu_tomadorPedidos_tomadorPedidos_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./menu/tomadorPedidos/tomadorPedidos.module */ 49183)).then(m => m.TomadorPedidosModule)
}, {
  path: 'despacho',
  canActivate: [_guard_login_guard__WEBPACK_IMPORTED_MODULE_0__.LoginGuard],
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_cdk_fesm2022_scrolling_mjs-node_modules_ngx-image-cropper_fesm20-ae93b1"), __webpack_require__.e("src_app_menu_despacho_despacho_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./menu/despacho/despacho.module */ 90053)).then(m => m.DespachoModule)
}, {
  path: 'tickets',
  canActivate: [_guard_login_guard__WEBPACK_IMPORTED_MODULE_0__.LoginGuard],
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_cdk_fesm2022_scrolling_mjs-node_modules_ngx-image-cropper_fesm20-ae93b1"), __webpack_require__.e("default-src_app_submenu_components_componentes_module_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_menu_tickets_tickets_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./menu/tickets/tickets.module */ 11401)).then(m => m.TicketsModule)
}, {
  path: 'requerimiento',
  canActivate: [_guard_login_guard__WEBPACK_IMPORTED_MODULE_0__.LoginGuard],
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_cdk_fesm2022_scrolling_mjs-node_modules_ngx-image-cropper_fesm20-ae93b1"), __webpack_require__.e("default-src_app_submenu_components_componentes_module_ts"), __webpack_require__.e("src_app_menu_requerimiento_requerimiento_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./menu/requerimiento/requerimiento.module */ 83797)).then(m => m.RequerimientoModule)
}, {
  path: 'asistencia',
  canActivate: [_guard_login_guard__WEBPACK_IMPORTED_MODULE_0__.LoginGuard],
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_cdk_fesm2022_scrolling_mjs-node_modules_ngx-image-cropper_fesm20-ae93b1"), __webpack_require__.e("default-src_app_submenu_components_componentes_module_ts"), __webpack_require__.e("default-node_modules_awesome-cordova-plugins_fingerprint-aio_ngx_index_js"), __webpack_require__.e("src_app_menu_planilla_asistencia_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./menu/planilla/asistencia.module */ 10616)).then(m => m.AsistenciaModule)
}, {
  path: 'marcador',
  canActivate: [_guard_login_guard__WEBPACK_IMPORTED_MODULE_0__.LoginGuard],
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_cdk_fesm2022_scrolling_mjs-node_modules_ngx-image-cropper_fesm20-ae93b1"), __webpack_require__.e("default-src_app_submenu_components_componentes_module_ts"), __webpack_require__.e("default-node_modules_awesome-cordova-plugins_fingerprint-aio_ngx_index_js"), __webpack_require__.e("src_app_menu_marcador_marcador_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./menu/marcador/marcador.module */ 89493)).then(m => m.MarcadorModule)
}, {
  path: '**',
  redirectTo: 'menu'
}];
let AppRoutingModule = class AppRoutingModule {};
AppRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule.forRoot(routes, {
    preloadingStrategy: _angular_router__WEBPACK_IMPORTED_MODULE_4__.PreloadAllModules
  })],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
})], AppRoutingModule);


/***/ }),

/***/ 20092:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppComponent: () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _app_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app.component.html?ngResource */ 61584);
/* harmony import */ var _app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app.component.scss?ngResource */ 37282);
/* harmony import */ var _app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _service_login_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./service/login.service */ 70418);





let AppComponent = class AppComponent {
  constructor(loginService) {
    this.loginService = loginService;
    this.paginas = [{
      title: 'Inicio',
      url: 'menu',
      icon: 'mail'
    }, {
      title: 'Catalogo',
      url: 'catalogo',
      icon: 'paper-plane'
    }, {
      title: 'Clientes',
      url: 'clientes',
      icon: 'heart'
    }];
    this.malo = false;
    this.cargarDatos();
  }
  cargarDatos() {
    this.usuario = this.loginService.verificarLogueo();
  }
  cerrarSesion() {
    this.loginService.cerrarSesion();
  }
  static {
    this.ctorParameters = () => [{
      type: _service_login_service__WEBPACK_IMPORTED_MODULE_2__.LoginService
    }];
  }
};
AppComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-root',
  template: _app_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], AppComponent);


/***/ }),

/***/ 50635:
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppModule: () => (/* binding */ AppModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/platform-browser */ 80436);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ionic/angular */ 78205);
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app.component */ 20092);
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app-routing.module */ 94114);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _login_login_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./login/login.module */ 91307);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _guard_login_guard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./guard/login.guard */ 95162);
/* harmony import */ var _guard_login_child_guard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./guard/login-child.guard */ 47113);
/* harmony import */ var _layout_header_header_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./layout/header/header.module */ 45046);














// import { SocketIoModule, SocketIoConfig } from 'ngx-socket-io';
// const config: SocketIoConfig = {
//   // url: 'https://erp-solutionsperu.com', // socket server url;
// 	url: 'http://192.168.1.111:5000', // socket server url;
// 	options: {
//     query: {"codigo_empresa": '0000000021'},
// 		transports: ['websocket']
// 	}
// }
let AppModule = class AppModule {};
AppModule = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.NgModule)({
  declarations: [_app_component__WEBPACK_IMPORTED_MODULE_0__.AppComponent],
  imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_8__.BrowserModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonicModule.forRoot(), _app_routing_module__WEBPACK_IMPORTED_MODULE_1__.AppRoutingModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormsModule, _angular_common__WEBPACK_IMPORTED_MODULE_11__.CommonModule, _login_login_module__WEBPACK_IMPORTED_MODULE_2__.LoginModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_12__.HttpClientModule, _layout_header_header_module__WEBPACK_IMPORTED_MODULE_5__.HeaderModule
  // SocketIoModule.forRoot(config),
  ],

  providers: [{
    provide: _angular_router__WEBPACK_IMPORTED_MODULE_13__.RouteReuseStrategy,
    useClass: _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonicRouteStrategy
  }, _guard_login_guard__WEBPACK_IMPORTED_MODULE_3__.LoginGuard, _guard_login_child_guard__WEBPACK_IMPORTED_MODULE_4__.LoginChildGuard, _angular_common__WEBPACK_IMPORTED_MODULE_11__.DecimalPipe],
  bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_0__.AppComponent],
  exports: []
})], AppModule);


/***/ }),

/***/ 47113:
/*!********************************************!*\
  !*** ./src/app/guard/login-child.guard.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoginChildGuard: () => (/* binding */ LoginChildGuard)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 95072);



let LoginChildGuard = class LoginChildGuard {
  constructor(router) {
    this.router = router;
  }
  canActivateChild(childRoute, state) {
    // let logeo = this.loginService()
    // if (logeo.activo) {
    //   // this.router.navigateByUrl('menu')
    //   return true
    // }
    // else{
    //   this.router.navigateByUrl('login')
    //   return false;
    // }
    return false;
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_0__.Router
    }];
  }
};
LoginChildGuard = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Injectable)({
  providedIn: 'root'
})], LoginChildGuard);


/***/ }),

/***/ 95162:
/*!**************************************!*\
  !*** ./src/app/guard/login.guard.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoginGuard: () => (/* binding */ LoginGuard)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _service_login_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../service/login.service */ 70418);




let LoginGuard = class LoginGuard {
  constructor(router, loginService) {
    this.router = router;
    this.loginService = loginService;
  }
  canActivate(route, state) {
    let logeo = this.loginService.verificarLogueo();
    if (logeo.activo) {
      // this.router.navigateByUrl('menu')
      return true;
    } else {
      this.router.navigateByUrl('login');
      return false;
    }
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_1__.Router
    }, {
      type: _service_login_service__WEBPACK_IMPORTED_MODULE_0__.LoginService
    }];
  }
};
LoginGuard = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)({
  providedIn: 'root'
})], LoginGuard);


/***/ }),

/***/ 60679:
/*!***************************************************!*\
  !*** ./src/app/layout/header/header.component.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HeaderComponent: () => (/* binding */ HeaderComponent)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _header_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./header.component.html?ngResource */ 87653);
/* harmony import */ var _header_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./header.component.scss?ngResource */ 63141);
/* harmony import */ var _header_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_header_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_app_service_global_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/service/global.service */ 43686);
/* harmony import */ var src_app_service_login_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/service/login.service */ 70418);
/* harmony import */ var src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/service/tools.service */ 47560);









let HeaderComponent = class HeaderComponent {
  constructor(activatedRoute, loginService, router, tools, globalService) {
    this.activatedRoute = activatedRoute;
    this.loginService = loginService;
    this.router = router;
    this.tools = tools;
    this.globalService = globalService;
  }
  ngOnInit() {
    let dataLogin = JSON.parse(localStorage.getItem('login'));
    if (dataLogin) {
      if (this.globalService.getDateOfNewDate() != dataLogin.fecha_trabajo_sistema) {
        this.cerrarSesion('Fecha de trabajo incorrecto, Cerrar Sesion');
      }
    }
  }
  irInicio() {
    localStorage.setItem('modulo', '');
    this.router.navigate(['']);
  }
  cerrarSesion(mensaje) {
    var _this = this;
    this.tools.confirmarAlerta(mensaje || 'Cerrar Sesion', 'warning').then( /*#__PURE__*/function () {
      var _ref = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (resp) {
        if (resp) {
          let idLoading = yield _this.tools.mostrarCargando('Cerrando Sesion');
          _this.loginService.cerrarSesion();
          _this.router.navigateByUrl('/login');
          yield _this.tools.ocultarCargando(idLoading);
        }
      });
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute
    }, {
      type: src_app_service_login_service__WEBPACK_IMPORTED_MODULE_4__.LoginService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router
    }, {
      type: src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_5__.ToolsService
    }, {
      type: src_app_service_global_service__WEBPACK_IMPORTED_MODULE_3__.GlobalService
    }];
  }
};
HeaderComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
  selector: 'app-header',
  template: _header_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_header_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], HeaderComponent);


/***/ }),

/***/ 45046:
/*!************************************************!*\
  !*** ./src/app/layout/header/header.module.ts ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HeaderModule: () => (/* binding */ HeaderModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _header_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./header.component */ 60679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 95072);






let HeaderModule = class HeaderModule {};
HeaderModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  declarations: [_header_component__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule],
  exports: [_header_component__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent]
})], HeaderModule);


/***/ }),

/***/ 3644:
/*!******************************************!*\
  !*** ./src/app/login/login.component.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoginComponent: () => (/* binding */ LoginComponent)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _login_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./login.component.html?ngResource */ 71644);
/* harmony import */ var _login_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./login.component.scss?ngResource */ 9170);
/* harmony import */ var _login_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_login_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _service_login_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../service/login.service */ 70418);
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../app.component */ 20092);
/* harmony import */ var _service_tools_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../service/tools.service */ 47560);
/* harmony import */ var _service_global_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../service/global.service */ 43686);
/* harmony import */ var _service_notifications_push_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../service/notifications-push.service */ 59086);













let LoginComponent = class LoginComponent {
  constructor(loadingCtrl, toastController, fb, loginService, toolS, main, router, globalService, notificationsPushService) {
    this.loadingCtrl = loadingCtrl;
    this.toastController = toastController;
    this.fb = fb;
    this.loginService = loginService;
    this.toolS = toolS;
    this.main = main;
    this.router = router;
    this.globalService = globalService;
    this.notificationsPushService = notificationsPushService;
    this.borderTable = 'border border-light';
    this.rucInicioValido = false;
    this.datosRuc = {};
    this.submited = false;
    this.cencosAlertOptions = {
      header: 'Centro de Costo',
      // subHeader: 'Select your favorite topping',
      // message: 'Choose only one',
      translucent: true
    };
    localStorage.setItem('rucEmpresa', '');
  }
  ngOnInit() {
    // this.loginService.prueba2
    this.loginForm = this.fb.group({
      codigo_empresa: '',
      usuario: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
      password: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
      ptoVenta: '',
      undNegocio: '',
      ctrCostos: ''
    });
  }
  get usuario() {
    return this.loginForm.get('usuario');
  }
  get password() {
    return this.loginForm.get('password');
  }
  verificarRuc() {
    var _this = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let rucInicio = _this.rucInicio.nativeElement.value;
      localStorage.setItem('rucEmpresa', rucInicio);
      yield _this.mostrarCargando();
      _this.loginService.verificarRuc(rucInicio).then( /*#__PURE__*/function () {
        var _ref = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (data) {
          _this.datosRuc = data;
          if (!data.estado) {
            yield _this.ocultarCargando();
            _this.mostrarAlerta(data.mensaje);
            return;
          }
          yield _this.listaEmpresas().then(() => {});
          yield _this.ocultarCargando();
          _this.rucInicioValido = true;
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }()).catch(err => {
        console.log(err);
        _this.mostrarAlerta(err.message);
      });
    })();
  }
  logear(form) {
    var _this2 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.submited = true;
      if (form.invalid) return;
      let idLoading = yield _this2.toolS.mostrarCargando('Ingresando');
      yield Promise.all([_this2.loginService.loginERP(form.value), _this2.loginService.obtenerPermisos(form.value.codigo_empresa, form.value.usuario), _this2.loginService.logear(form.value)]).then( /*#__PURE__*/function () {
        var _ref2 = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (resp) {
          console.log(resp);
          if (!resp[0].estado) {
            yield _this2.toolS.ocultarCargando(idLoading);
            _this2.mostrarAlerta(resp[0].message);
            return;
          }
          if (!resp[2].estado) {
            yield _this2.toolS.ocultarCargando(idLoading);
            _this2.mostrarAlerta(resp[2].msg);
            return;
          }
          yield _this2.toolS.ocultarCargando(idLoading);
          resp[2].ccod_almacen = _this2.listaPtoVenta.find(pto => {
            return pto.ccod_almacen == form.value.ptoVenta;
          }).erp_codalmacen_ptovta;
          resp[2].punto_venta = form.value.ptoVenta;
          resp[2].unidad_negocio = form.value.undNegocio;
          resp[2].centro_costos = form.value.ctrCostos;
          let dataUsuario = resp[2];
          _this2.notificationsPushService.init(dataUsuario);
          _this2.loginService.datosUsu = dataUsuario;
          console.log(resp[1]);
          _this2.loginService.datosUsu.permisos = resp[1];
          yield _this2.loginService.obtenerVendedor();
          _this2.loginService.asingarVariables();
          _this2.loginService.guardarLogueo();
          _this2.main.cargarDatos();
          _this2.router.navigateByUrl('/menu');
        });
        return function (_x2) {
          return _ref2.apply(this, arguments);
        };
      }()).catch( /*#__PURE__*/function () {
        var _ref3 = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (err) {
          console.log(err);
          _this2.toolS.mostrarAlerta(err.error, 'error', 6000);
          yield _this2.toolS.ocultarCargando(idLoading);
        });
        return function (_x3) {
          return _ref3.apply(this, arguments);
        };
      }());
    })();
  }
  listaEmpresas() {
    return new Promise(resolve => {
      this.loginService.listaEmpresas(this.datosRuc.pagina).subscribe(resp => {
        this.listaEmpresa = resp;
        this.empresaDefault = resp[0].ccod_empresa;
        this.loginForm.patchValue({
          codigo_empresa: this.empresaDefault
        });
        this.empresaSelect(this.empresaDefault);
        resolve(resp);
      });
    });
  }
  empresaSelect(empresa) {
    let codigo;
    if (typeof empresa == 'string') {
      codigo = empresa;
    } else {
      codigo = empresa.detail.value;
    }
    this.mostrarCargando();
    Promise.all([this.selectPntVenta(codigo), this.selectUndNegocio(codigo), this.selectctrCostos(codigo)]).then(() => {
      this.ocultarCargando();
    });
  }
  selectPntVenta(codigo) {
    return new Promise(resolve => {
      this.loginService.listaPuntoVenta(codigo).subscribe(resp => {
        // resp[0].cnom_almacen='Punto de Venta'
        this.listaPtoVenta = resp;
        if (resp[0].ccod_almacen == "001") {
          this.loginForm.patchValue({
            ptoVenta: resp[0].ccod_almacen
          });
        } else {
          this.loginForm.patchValue({
            ptoVenta: resp[1].ccod_almacen
          });
        }
        resolve(resp);
      });
    });
  }
  selectUndNegocio(codigo) {
    return new Promise(resolve => {
      this.loginService.listaUnidadNegocio(codigo).subscribe(resp => {
        resp[0].erp_nomune = 'Unidad de Negocio';
        this.listaUndNegocio = resp;
        this.loginForm.patchValue({
          undNegocio: resp[0].erp_codune
        });
        resolve(resp);
      });
    });
  }
  selectctrCostos(codigo) {
    return new Promise(resolve => {
      this.loginService.listaCentroCosto(codigo).subscribe(resp => {
        resp[0].cnom_cencos = 'Centros de Costo';
        this.listaCtroCostos = resp;
        this.loginForm.patchValue({
          ctrCostos: resp[0].ccod_cencos
        });
        resolve(resp);
      });
    });
  }
  mostrarAlerta(msg) {
    var _this3 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const toast = yield _this3.toastController.create({
        // header: 'Toast header',
        message: msg,
        icon: 'alert-outline',
        position: 'top',
        duration: 2000,
        color: 'primary'
        // buttons: [
        //   {
        //     side: 'start',
        //     icon: 'star',
        //     text: 'Favorite',
        //     handler: () => {
        //       console.log('Favorite clicked');
        //     }
        //   }, {
        //     text: 'Done',
        //     role: 'cancel',
        //     handler: () => {
        //       console.log('Cancel clicked');
        //     }
        //   }
        // ]
      });

      yield toast.present();
    })();
  }
  mostrarCargando() {
    var _this4 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let loading = yield _this4.loadingCtrl.create({
        message: 'Buscando',
        duration: 3000
      });
      loading.present();
    })();
  }
  ocultarCargando() {
    var _this5 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _this5.loadingCtrl.dismiss();
    })();
  }
  static {
    this.ctorParameters = () => [{
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.LoadingController
    }, {
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.ToastController
    }, {
      type: _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormBuilder
    }, {
      type: _service_login_service__WEBPACK_IMPORTED_MODULE_3__.LoginService
    }, {
      type: _service_tools_service__WEBPACK_IMPORTED_MODULE_5__.ToolsService
    }, {
      type: _app_component__WEBPACK_IMPORTED_MODULE_4__.AppComponent
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_10__.Router
    }, {
      type: _service_global_service__WEBPACK_IMPORTED_MODULE_6__.GlobalService
    }, {
      type: _service_notifications_push_service__WEBPACK_IMPORTED_MODULE_7__.NotificationsPushService
    }];
  }
  static {
    this.propDecorators = {
      rucInicio: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_11__.ViewChild,
        args: ['rucInicio', {
          read: _angular_core__WEBPACK_IMPORTED_MODULE_11__.ElementRef
        }]
      }]
    };
  }
};
LoginComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.Component)({
  selector: 'app-login',
  template: _login_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_login_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], LoginComponent);


/***/ }),

/***/ 91307:
/*!***************************************!*\
  !*** ./src/app/login/login.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoginModule: () => (/* binding */ LoginModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _login_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./login.component */ 3644);






let LoginModule = class LoginModule {};
LoginModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  declarations: [_login_component__WEBPACK_IMPORTED_MODULE_0__.LoginComponent],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
  // BrowserModule, 
  _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule]
})], LoginModule);


/***/ }),

/***/ 43686:
/*!*******************************************!*\
  !*** ./src/app/service/global.service.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GlobalService: () => (/* binding */ GlobalService)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _login_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./login.service */ 70418);
/* harmony import */ var _tools_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./tools.service */ 47560);






let GlobalService = class GlobalService {
  constructor(http, loginS, toolsService) {
    this.http = http;
    this.loginS = loginS;
    this.toolsService = toolsService;
    this.rutaLogin = this.toolsService.obtenerUrl('url') + '/global';
  }
  editarVendedor(datos) {
    datos.codigo_empresa = this.loginS.codigo_empresa;
    datos.ccod_vendedor = this.loginS.objVendedor.ccod_vendedor;
    return this.http.post(this.rutaLogin + '/editar_vendedor', {
      ...datos
    }).toPromise();
  }
  guardarTokenDispositivo(dataBody) {
    console.log('Saving device token with data:', dataBody);
    return this.http.post(this.rutaLogin + '/guardar_tokens_dispositivo', dataBody).toPromise();
  }
  calcularNumeroRandomUrl() {
    var random = Math.floor(Math.random() * (1000 - 1 + 1) + 1);
    var milliseconds = new Date().getMilliseconds();
    var codigo_usuario = this.loginS.codigo_usuario;
    var numero_adicional = codigo_usuario + '-' + random + '-' + milliseconds;
    return numero_adicional;
  }
  getShortDate(date) {
    var d = new Date(date);
    var month = d.getMonth() + 1;
    var day = d.getDate();
    var output = d.getFullYear() + '-' + (('' + month).length < 2 ? '0' : '') + month + '-' + (('' + day).length < 2 ? '0' : '') + day;
    return output;
  }
  getDateOfNewDate() {
    var d = new Date();
    var month = d.getMonth() + 1;
    var day = d.getDate();
    var output = d.getFullYear() + '-' + (('' + month).length < 2 ? '0' : '') + month + '-' + (('' + day).length < 2 ? '0' : '') + day;
    return output;
  }
  getDateOfNewDateFormat() {
    var d = new Date();
    var month = d.getMonth() + 1;
    var day = d.getDate();
    var output = (('' + day).length < 2 ? '0' : '') + day + '/' + (('' + month).length < 2 ? '0' : '') + month + '/' + d.getFullYear();
    return output;
  }
  getYear(date) {
    var d = new Date(date);
    var output = d.getFullYear();
    return output;
  }
  restarFechas(fecha_1, fecha_2) {
    var d_1 = new Date(fecha_1);
    var d_2 = new Date(fecha_2);
    var dif = d_1 - d_2;
    var output = Math.floor(dif / (1000 * 60 * 60 * 24));
    return output;
  }
  getPublicIP() {
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      var public_ip = "1.1.1.1";
      let ipFinal = '1.1.1.1';
      let arr;
      yield fetch("https://www.cloudflare.com/cdn-cgi/trace", {
        mode: "cors"
      }).then(response => response.text()).then(val => {
        arr = val.split('\n');
        arr = arr[2].split('=')[1];
        ipFinal = arr;
      });
      return ipFinal;
    })();
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient
    }, {
      type: _login_service__WEBPACK_IMPORTED_MODULE_1__.LoginService
    }, {
      type: _tools_service__WEBPACK_IMPORTED_MODULE_2__.ToolsService
    }];
  }
};
GlobalService = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Injectable)({
  providedIn: 'root'
})], GlobalService);


/***/ }),

/***/ 70418:
/*!******************************************!*\
  !*** ./src/app/service/login.service.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoginService: () => (/* binding */ LoginService)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _tools_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./tools.service */ 47560);





let LoginService = class LoginService {
  constructor(http, toolsService) {
    this.http = http;
    this.toolsService = toolsService;
    this.modulo = '';
    this.permisosUsu = {};
    this.objVendedor = {};
    this.logeado = false;
    this.customHeaders = {
      headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpHeaders({
        'Content-Type': 'application/json'
      })
    };
    this.ruta = this.toolsService.obtenerUrl('url') + '/auth';
    this.rutaApi = this.toolsService.obtenerUrl('urlApi');
  }
  random() {
    return '/' + new Date().getTime();
  }
  asingarVariables() {
    // for (const [key, value] of Object.entries(this.datosUsu.permisos)) {
    //   if (value == 'si' || value == 'no') this.permisosUsu[key] = value;
    // }
    this.permisosUsu = this.datosUsu.permisos;
    this.centro_costo = this.datosUsu.centro_costos;
    this.unidad_negocio = this.datosUsu.unidad_negocio;
    this.codigo_empresa = this.datosUsu.codigo_empresa;
    this.codigo_empresa_contratante = this.datosUsu.codigo_empresa_contratante;
    this.codigo_usuario = this.datosUsu.codigo_usuario;
    this.ruc_empresa_contratante = this.datosUsu.ruc_empresa_contratante;
    this.ruc_empresa_usuario = this.datosUsu.ruc_empresa_usuario;
    this.punto_venta = this.datosUsu.punto_venta;
    this.ccod_almacen = this.datosUsu.ccod_almacen;
    this.cdireccion = this.datosUsu.cdireccion;
    this.ctelefono = this.datosUsu.ctelefono;
    this.cpag_web = this.datosUsu.cpag_web;
    this.crazonsocial = this.datosUsu.crazonsocial;
    this.cemail = this.datosUsu.cemail;
    Object.assign(this.objVendedor, this.datosUsu.vendedor);
  }
  verificarRuc(rucInicio) {
    return this.http.post(this.ruta + '/verificar_ruc', {
      ruc: rucInicio
    }, this.customHeaders).toPromise();
  }
  listaEmpresas(ruc) {
    return this.http.post(this.ruta + '/lista_empresas', {
      ruc
    });
  }
  listaPuntoVenta(codigo) {
    return this.http.post(this.ruta + '/lista_pto_venta', {
      codigo
    });
  }
  listaUnidadNegocio(codigo) {
    return this.http.post(this.ruta + '/lista_und_negocio', {
      codigo
    });
  }
  listaCentroCosto(codigo) {
    return this.http.post(this.ruta + '/lista_ctro_costos', {
      codigo
    });
  }
  // obtenerPermisos(erp_codemp: string, erp_coduser: string) {
  //   return this.http.post<any>(this.ruta + '/obtener_permisos', { erp_codemp, erp_coduser }).toPromise()
  // }
  obtenerPermisos(erp_codemp, erp_coduser) {
    return this.http.post(this.rutaApi + '/usuario/app/v1/permisos_movil' + this.random(), {
      ccod_empresa: erp_codemp,
      codigo_usuario: erp_coduser
    }).toPromise();
  }
  logear(datos) {
    return this.http.post(this.ruta + '/login', {
      ...datos
    }).toPromise();
  }
  loginERP(datos) {
    let body = {
      fecha_ingreso: '2024-05-09',
      hora_ingreso: '17:04:38 PM',
      usuario: datos.usuario,
      clave: datos.password,
      ruc: '20600124782',
      ruc_empresa: '20600124782',
      codigo_empresa: datos.codigo_empresa,
      codigo_punto_venta: datos.ptoVenta,
      codigo_centro_costos: datos.ctrCostos,
      nombre_centro_costos: 'datosdatos',
      codigo_unidad_negocio: datos.undNegocio,
      nombre_unidad_negocio: 'datosdatos',
      sistema: 'APP'
    };
    return this.http.post(this.toolsService.obtenerUrl('urlApi') + '/ingresarApp/' + this.calcularNumeroRandomUrl(), {
      ...body
    }).toPromise();
  }
  obtenerVendedor() {
    var _this = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _this.http.post(_this.toolsService.obtenerUrl('url') + '/auth' + '/obtener_vendedor', {
        codigo_empresa: _this.datosUsu.codigo_empresa,
        codigo_usuario: _this.datosUsu.codigo_usuario
      }).toPromise().then(resp => {
        _this.datosUsu.vendedor = resp;
      });
    })();
  }
  guardarLogueo() {
    let datos = JSON.stringify({
      ...this.datosUsu,
      activo: true
    });
    this.logeado = true;
    localStorage.setItem('login', datos);
  }
  refrescarVendedor(values) {
    let datos = JSON.parse(localStorage.getItem('login'));
    datos.vendedor.celular = values.celular;
    datos.vendedor.cnom_vendedor = values.nombre;
    datos.vendedor.email = values.correo;
    datos.vendedor.telefono1 = values.telefono;
    Object.assign(this.objVendedor, datos.vendedor);
    localStorage.setItem('login', JSON.stringify({
      ...datos,
      activo: true
    }));
    return datos;
  }
  verificarLogueo() {
    let datos = localStorage.getItem('login');
    this.datosUsu = JSON.parse(datos);
    if (this.datosUsu == null) {
      this.logeado = false;
      return {
        activo: false
      };
    } else {
      this.logeado = true;
      this.asingarVariables();
      return JSON.parse(datos);
    }
  }
  cerrarSesion() {
    localStorage.removeItem('login');
    this.logeado = false;
  }
  calcularNumeroRandomUrl() {
    var random = Math.floor(Math.random() * (1000 - 1 + 1) + 1);
    var milliseconds = new Date().getMilliseconds();
    var numero_adicional = random + '-' + milliseconds;
    return numero_adicional;
  }
  updateModulo(_modulo) {
    localStorage.setItem('modulo', _modulo);
  }
  getModulo() {
    return localStorage.getItem('modulo');
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient
    }, {
      type: _tools_service__WEBPACK_IMPORTED_MODULE_1__.ToolsService
    }];
  }
};
LoginService = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Injectable)({
  providedIn: 'root'
})], LoginService);


/***/ }),

/***/ 59086:
/*!*******************************************************!*\
  !*** ./src/app/service/notifications-push.service.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationsPushService: () => (/* binding */ NotificationsPushService)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @capacitor/core */ 14070);
/* harmony import */ var _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @capacitor/push-notifications */ 92132);
/* harmony import */ var _global_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./global.service */ 43686);
/* harmony import */ var _tools_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./tools.service */ 47560);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 95072);









let NotificationsPushService = class NotificationsPushService {
  constructor(router, http, toolsService, globalService) {
    this.router = router;
    this.http = http;
    this.toolsService = toolsService;
    this.globalService = globalService;
    this.rutaLogin = this.toolsService.obtenerUrl('url') + '/global';
    this.enable = false;
  }
  init(dataUsuario) {
    console.log('Initializing push notifications for user:', dataUsuario);
    this.dataUsuario = dataUsuario || {};
    // this.saveToken('jkasdkljahsdkjasdjkkajshdgkjashgdjkashdgkjashgdkjashgdkjasghdkj')
    if (_capacitor_core__WEBPACK_IMPORTED_MODULE_1__.Capacitor.isNativePlatform()) {
      _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_2__.PushNotifications.requestPermissions().then(result => {
        if (result.receive === 'granted') {
          // Register with Apple / Google to receive push via APNS/FCM
          console.log('Push notifications permission granted');
          _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_2__.PushNotifications.register();
        } else {
          // Show some error
        }
      });
      this.addListener();
    }
  }
  addListener() {
    // On success, we should be able to receive notifications
    _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_2__.PushNotifications.addListener('registration', token => {
      console.log('Push registration success, token: ' + token.value);
      this.saveToken(token.value);
      this.enable = true;
      // alert('Push registration success, token: ' + token.value);
    });
    // Some issue with our setup and push will not work
    _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_2__.PushNotifications.addListener('registrationError', error => {
      console.error('Push registration error: ' + JSON.stringify(error));
      alert('Error on registration: ' + JSON.stringify(error));
    });
    // Show us the notification payload if the app is open on our device
    _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_2__.PushNotifications.addListener('pushNotificationReceived', notification => {
      console.log('Push received: ' + JSON.stringify(notification));
      const dataNotificacion = notification;
      this.toolsService.alertaNotificaciones(dataNotificacion.title || 'Notificacion', dataNotificacion.body || 'No body', 'success');
      // alert('Push received: ' + JSON.stringify(notification));
    });
    // Method called when tapping on a notification
    _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_2__.PushNotifications.addListener('pushNotificationActionPerformed', notification => {
      console.log('Push action performed: ' + JSON.stringify(notification));
      const dataNotificacion = notification;
      const rutaAccion = dataNotificacion.notification.data.accion_ruta || '';
      switch (rutaAccion) {
        case 'listaRequermientoAprobacion':
          this.router.navigateByUrl('/requerimiento/aprobacion');
          break;
        case 'listaPedidoAprobacion':
          this.router.navigateByUrl('/tomadorPedidos/aprobacion');
          break;
        default:
          break;
      }
    });
  }
  saveToken(token) {
    var _this = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Here you can save the token to your server or local storage
      const dataBody = {
        ccod_empresa: _this.dataUsuario.codigo_empresa,
        ccod_usuario: _this.dataUsuario.codigo_usuario,
        ccod_cencos: _this.dataUsuario.centro_costos,
        ccod_unidad_negocio: _this.dataUsuario.unidad_negocio,
        token
      };
      const resp = yield _this.http.post(_this.rutaLogin + '/guardar_tokens_dispositivo', dataBody).toPromise();
      console.log(resp);
    })();
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
    }, {
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_6__.HttpClient
    }, {
      type: _tools_service__WEBPACK_IMPORTED_MODULE_4__.ToolsService
    }, {
      type: _global_service__WEBPACK_IMPORTED_MODULE_3__.GlobalService
    }];
  }
};
NotificationsPushService = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Injectable)({
  providedIn: 'root'
})], NotificationsPushService);


/***/ }),

/***/ 47560:
/*!******************************************!*\
  !*** ./src/app/service/tools.service.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ToolsService: () => (/* binding */ ToolsService)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _submenu_components_custom_toast_custom_toast_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../submenu/components/custom-toast/custom-toast.component */ 64875);






let ToolsService = class ToolsService {
  constructor(loadingCtrl, toastController, alertController, appRef, injector, resolver) {
    this.loadingCtrl = loadingCtrl;
    this.toastController = toastController;
    this.alertController = alertController;
    this.appRef = appRef;
    this.injector = injector;
    this.resolver = resolver;
    this.arrLodaders = [];
    this.cargandoActivo = false;
    this.fechaHoy = function (fecha = new Date()) {
      return fecha.getFullYear() + '-' + (fecha.getMonth() + 1 < 10 ? '0' : '') + (fecha.getMonth() + 1) + '-' + (fecha.getDate() < 10 ? '0' : '') + fecha.getDate();
    };
    this.horaActual = function (fecha = new Date()) {
      return (fecha.getHours() < 10 ? '0' : '') + fecha.getHours() + ':' + (fecha.getMinutes() < 10 ? '0' : '') + fecha.getMinutes() + ':' + (fecha.getSeconds() < 10 ? '0' : '') + fecha.getSeconds();
    };
    this.fechaYHora = (fecha = new Date()) => {
      return this.fechaHoy(fecha) + ' ' + this.horaActual(fecha);
    };
    this.year = (fecha = new Date()) => {
      return fecha.getFullYear();
    };
  }
  mostrarAlerta(_x) {
    var _this = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (msg, icono = 'error', duracion = 2000) {
      let icon = '';
      switch (icono) {
        case 'error':
          icon = 'alert-outline';
          break;
        case 'success':
          icon = 'checkmark-circle-outline';
          break;
      }
      const toast = yield _this.toastController.create({
        // header: 'Toast header',
        message: msg,
        icon,
        position: 'top',
        duration: duracion,
        color: 'primary'
        // buttons: [
        //   {
        //     side: 'start',
        //     icon: 'star',
        //     text: 'Favorite',
        //     handler: () => {
        //       console.log('Favorite clicked');
        //     }
        //   }, {
        //     text: 'Done',
        //     role: 'cancel',
        //     handler: () => {
        //       console.log('Cancel clicked');
        //     }
        //   }
        // ]
      });

      yield toast.present();
    }).apply(this, arguments);
  }
  mostrarAlerta02(mensaje, tipo = 'info', duracion = 4000, data = []) {
    const factory = this.resolver.resolveComponentFactory(_submenu_components_custom_toast_custom_toast_component__WEBPACK_IMPORTED_MODULE_2__.CustomToastComponent);
    const componentRef = factory.create(this.injector);
    componentRef.instance.mensaje = mensaje;
    componentRef.instance.tipo = tipo;
    componentRef.instance.duracion = duracion;
    componentRef.instance.data = data;
    this.appRef.attachView(componentRef.hostView);
    const domElem = componentRef.hostView.rootNodes[0];
    document.body.appendChild(domElem);
    // Eliminar después de que desaparezca
    setTimeout(() => {
      this.appRef.detachView(componentRef.hostView);
      componentRef.destroy();
    }, duracion + 500);
  }
  confirmarAlerta(_x2) {
    var _this2 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (msg, icono = 'error') {
      let estado = false;
      let icon = '';
      switch (icono) {
        case 'error':
          icon = 'close-outline';
          break;
        case 'success':
          icon = 'checkmark-circle-outline';
          break;
        case 'warning':
          icon = 'alert-outline';
          break;
      }
      const alert = yield _this2.alertController.create({
        header: msg,
        buttons: [{
          text: 'Cancelar',
          role: 'cancel',
          handler: () => {
            estado = false;
          }
        }, {
          text: 'Aceptar',
          role: 'confirm',
          handler: () => {
            estado = true;
          }
        }]
      });
      yield alert.present();
      yield alert.onDidDismiss();
      return estado;
    }).apply(this, arguments);
  }
  alertaNotificaciones(_x3, _x4) {
    var _this3 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (title, msg, icono = 'error') {
      let estado = false;
      let icon = '';
      switch (icono) {
        case 'error':
          icon = 'close-outline';
          break;
        case 'success':
          icon = 'checkmark-circle-outline';
          break;
        case 'warning':
          icon = 'alert-outline';
          break;
      }
      const alert = yield _this3.alertController.create({
        header: title,
        subHeader: msg,
        buttons: [{
          text: 'Cancelar',
          role: 'cancel',
          handler: () => {
            estado = false;
          }
        }, {
          text: 'Aceptar',
          role: 'confirm',
          handler: () => {
            estado = true;
          }
        }]
      });
      yield alert.present();
      yield alert.onDidDismiss();
      return estado;
    }).apply(this, arguments);
  }
  mostrarCargando() {
    var _this4 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (msg = 'Buscando') {
      let id;
      let loader;
      yield _this4.loadingCtrl.create({
        message: msg
      }).then( /*#__PURE__*/function () {
        var _ref = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (resp) {
          yield resp.present();
          resp.id = new Date().getTime().toString();
          id = resp.id;
          loader = resp;
        });
        return function (_x5) {
          return _ref.apply(this, arguments);
        };
      }());
      _this4.arrLodaders.push(loader);
      return id;
    }).apply(this, arguments);
  }
  ocultarCargando(id) {
    var _this5 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let loader;
      let indLoader;
      loader = _this5.arrLodaders.find((load, ind) => {
        indLoader = ind;
        return load.id == id;
      });
      yield loader.dismiss();
      _this5.arrLodaders.splice(indLoader, 1);
    })();
  }
  fechaYHoraIso(fecha = new Date()) {
    return this.fechaHoy() + 'T' + this.horaActual();
  }
  parsearMysqlDate(fecha) {
    let f1 = String(fecha);
    f1 = Date.parse(f1);
    return this.fechaYHora(new Date(f1));
  }
  convertirFechaDate(fechaString, separador) {
    const partes = fechaString.split(separador);
    const dia = parseInt(partes[0], 10);
    const mes = parseInt(partes[1], 10) - 1;
    const anio = parseInt(partes[2], 10);
    return new Date(anio, mes, dia);
  }
  addDays(fecha, dias) {
    const nuevaFecha = new Date(fecha);
    nuevaFecha.setUTCDate(nuevaFecha.getUTCDate() + dias);
    return this.parsearMysqlDate(nuevaFecha);
  }
  parsearIso(fecha, hora = true) {
    let fecha1 = fecha.split('T');
    let fecha2 = fecha1[1].split('-');
    if (fecha2.length > 1) {
      fecha2.splice(1, 1);
    }
    if (!hora) {
      let hora0 = fecha2[0].split(':');
      for (let index = 0; index < hora0.length; index++) hora0[index] = '00';
      fecha2[0] = hora0.join(':');
    }
    let fecha3 = fecha1[0] + ' ' + fecha2[0];
    return fecha3;
  }
  parsearFechaIso(fecha) {
    let fecha1 = fecha.split('T');
    let fecha3 = fecha1[0];
    return fecha3;
  }
  redondear(num, digits = 2) {
    if (digits === undefined) {
      digits = 0;
    }
    num = num * 1;
    var multiplicator = Math.pow(10, digits);
    num = parseFloat((num * multiplicator).toFixed(11));
    return Math.round(num) / multiplicator;
  }
  obtenerUrl(type) {
    let datos = localStorage.getItem('rucEmpresa');
    let isruc = src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.rucSystemsMype.includes(datos);
    let isrucSoft = src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.rucSystemsSoft.includes(datos);
    if (isruc) {
      switch (type) {
        case 'url':
          return src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.erpSystemsMype.url;
        case 'urlApi':
          return src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.erpSystemsMype.urlApi;
        case 'urlImagenes':
          return src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.erpSystemsMype.urlImagenes;
        case 'urlArchivos':
          return src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.erpSystemsMype.urlArchivos;
      }
    } else if (isrucSoft) {
      switch (type) {
        case 'url':
          return src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.erpSystemsSoft.url;
        case 'urlApi':
          return src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.erpSystemsSoft.urlApi;
        case 'urlImagenes':
          return src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.erpSystemsSoft.urlImagenes;
        case 'urlArchivos':
          return src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.erpSystemsSoft.urlArchivos;
      }
    } else {
      switch (type) {
        case 'url':
          return src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.erpSolutions.url;
        case 'urlApi':
          return src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.erpSolutions.urlApi;
        case 'urlImagenes':
          return src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.erpSolutions.urlImagenes;
        case 'urlArchivos':
          return src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.erpSolutions.urlArchivos;
      }
    }
  }
  static {
    this.ctorParameters = () => [{
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.LoadingController
    }, {
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.ToastController
    }, {
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.AlertController
    }, {
      type: _angular_core__WEBPACK_IMPORTED_MODULE_4__.ApplicationRef
    }, {
      type: _angular_core__WEBPACK_IMPORTED_MODULE_4__.Injector
    }, {
      type: _angular_core__WEBPACK_IMPORTED_MODULE_4__.ComponentFactoryResolver
    }];
  }
};
ToolsService = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Injectable)({
  providedIn: 'root'
})], ToolsService);


/***/ }),

/***/ 64875:
/*!***************************************************************************!*\
  !*** ./src/app/submenu/components/custom-toast/custom-toast.component.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CustomToastComponent: () => (/* binding */ CustomToastComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _custom_toast_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./custom-toast.component.html?ngResource */ 20597);
/* harmony import */ var _custom_toast_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./custom-toast.component.scss?ngResource */ 56489);
/* harmony import */ var _custom_toast_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_custom_toast_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);




let CustomToastComponent = class CustomToastComponent {
  constructor() {
    this.mensaje = '';
    this.tipo = 'info';
    this.duracion = 4000;
    this.data = [];
    this.visible = true;
  }
  get icono() {
    switch (this.tipo) {
      case 'success':
        return 'checkmark-circle';
      case 'error':
        return 'close-circle';
      default:
        return 'information-circle';
    }
  }
  ngOnInit() {
    setTimeout(() => this.visible = false, this.duracion);
  }
  static {
    this.propDecorators = {
      mensaje: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      tipo: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      duracion: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      data: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }]
    };
  }
};
CustomToastComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
  selector: 'app-custom-toast',
  template: _custom_toast_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_custom_toast_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], CustomToastComponent);


/***/ }),

/***/ 45312:
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   environment: () => (/* binding */ environment),
/* harmony export */   rucSystemsMype: () => (/* binding */ rucSystemsMype),
/* harmony export */   rucSystemsSoft: () => (/* binding */ rucSystemsSoft)
/* harmony export */ });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
const environment = {
  production: false,
  erpSolutions: {
    // url :'http://localhost:5000/movil',
    // urlApi :'http://localhost:5000',
    // urlImagenes : 'http://localhost:5000/erp',
    // urlArchivos : 'http://localhost:5000/movil',
    url: 'https://erp-systemssoft.com/movil',
    urlApi: 'https://erp-systemssoft.com',
    urlImagenes: 'https://erp-solutionsperu.com/erp',
    urlArchivos: 'https://erp-solutionsperu.com/movil'
  },
  erpSystemsMype: {
    url: 'https://erp-systemsperu-mype.com/movil',
    urlApi: 'https://erp-systemsperu-mype.com',
    urlImagenes: 'https://erp-systemsperu-mype.com/erp',
    urlArchivos: 'https://erp-systemsperu-mype.com/movil'
  },
  erpSystemsSoft: {
    url: 'https://erp-systemssoft.com/movil',
    urlApi: 'https://erp-systemssoft.com',
    urlImagenes: 'https://erp-solutionsperu.com/erp',
    urlArchivos: 'https://erp-solutionsperu.com/movil'
  },
  limiteArticulos: 30,
  limitePromocioes: 500,
  firebaseConfig: {
    apiKey: "AIzaSyA-DL3BO-rcHVUtryZzKe36TYDKiBUUewo",
    authDomain: "app-erpsoft.firebaseapp.com",
    projectId: "app-erpsoft",
    storageBucket: "app-erpsoft.firebasestorage.app",
    messagingSenderId: "1089528259760",
    appId: "1:1089528259760:web:260e953f6f699738154775",
    measurementId: "G-MC2V79Q3HF"
  }
};
const rucSystemsMype = [];
const rucSystemsSoft = [];
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
// npm run ng build
// ionic cap sync android
// ionic cap open android

/***/ }),

/***/ 84429:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/platform-browser-dynamic */ 52476);
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.module */ 50635);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./environments/environment */ 45312);
/* harmony import */ var _ionic_pwa_elements_loader__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/pwa-elements/loader */ 90466);





if (_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production) {
  (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.enableProdMode)();
}
(0,_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_4__.platformBrowserDynamic)().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_0__.AppModule).catch(err => console.log(err));
(0,_ionic_pwa_elements_loader__WEBPACK_IMPORTED_MODULE_2__.defineCustomElements)(window);

/***/ }),

/***/ 88996:
/*!******************************************************************************************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/ lazy ^\.\/.*\.entry\.js$ include: \.entry\.js$ exclude: \.system\.entry\.js$ namespace object ***!
  \******************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var map = {
	"./ion-accordion_2.entry.js": [
		37518,
		"common",
		"node_modules_ionic_core_dist_esm_ion-accordion_2_entry_js"
	],
	"./ion-action-sheet.entry.js": [
		41981,
		"common",
		"node_modules_ionic_core_dist_esm_ion-action-sheet_entry_js"
	],
	"./ion-alert.entry.js": [
		71603,
		"common",
		"node_modules_ionic_core_dist_esm_ion-alert_entry_js"
	],
	"./ion-app_8.entry.js": [
		82273,
		"common",
		"node_modules_ionic_core_dist_esm_ion-app_8_entry_js"
	],
	"./ion-avatar_3.entry.js": [
		19642,
		"node_modules_ionic_core_dist_esm_ion-avatar_3_entry_js"
	],
	"./ion-back-button.entry.js": [
		32095,
		"common",
		"node_modules_ionic_core_dist_esm_ion-back-button_entry_js"
	],
	"./ion-backdrop.entry.js": [
		72335,
		"node_modules_ionic_core_dist_esm_ion-backdrop_entry_js"
	],
	"./ion-breadcrumb_2.entry.js": [
		78221,
		"common",
		"node_modules_ionic_core_dist_esm_ion-breadcrumb_2_entry_js"
	],
	"./ion-button_2.entry.js": [
		47184,
		"node_modules_ionic_core_dist_esm_ion-button_2_entry_js"
	],
	"./ion-card_5.entry.js": [
		38759,
		"node_modules_ionic_core_dist_esm_ion-card_5_entry_js"
	],
	"./ion-checkbox.entry.js": [
		24248,
		"node_modules_ionic_core_dist_esm_ion-checkbox_entry_js"
	],
	"./ion-chip.entry.js": [
		69863,
		"node_modules_ionic_core_dist_esm_ion-chip_entry_js"
	],
	"./ion-col_3.entry.js": [
		51769,
		"node_modules_ionic_core_dist_esm_ion-col_3_entry_js"
	],
	"./ion-datetime-button.entry.js": [
		2569,
		"default-node_modules_ionic_core_dist_esm_data-bb424ba8_js",
		"node_modules_ionic_core_dist_esm_ion-datetime-button_entry_js"
	],
	"./ion-datetime_3.entry.js": [
		76534,
		"default-node_modules_ionic_core_dist_esm_data-bb424ba8_js",
		"common",
		"node_modules_ionic_core_dist_esm_ion-datetime_3_entry_js"
	],
	"./ion-fab_3.entry.js": [
		25458,
		"common",
		"node_modules_ionic_core_dist_esm_ion-fab_3_entry_js"
	],
	"./ion-img.entry.js": [
		70654,
		"node_modules_ionic_core_dist_esm_ion-img_entry_js"
	],
	"./ion-infinite-scroll_2.entry.js": [
		36034,
		"common",
		"node_modules_ionic_core_dist_esm_ion-infinite-scroll_2_entry_js"
	],
	"./ion-input.entry.js": [
		20761,
		"default-node_modules_ionic_core_dist_esm_form-controller-21dd62b1_js-node_modules_ionic_core_-a176d1",
		"common",
		"node_modules_ionic_core_dist_esm_ion-input_entry_js"
	],
	"./ion-item-option_3.entry.js": [
		6492,
		"common",
		"node_modules_ionic_core_dist_esm_ion-item-option_3_entry_js"
	],
	"./ion-item_8.entry.js": [
		29557,
		"common",
		"node_modules_ionic_core_dist_esm_ion-item_8_entry_js"
	],
	"./ion-loading.entry.js": [
		68353,
		"common",
		"node_modules_ionic_core_dist_esm_ion-loading_entry_js"
	],
	"./ion-menu_3.entry.js": [
		51024,
		"common",
		"node_modules_ionic_core_dist_esm_ion-menu_3_entry_js"
	],
	"./ion-modal.entry.js": [
		29160,
		"common",
		"node_modules_ionic_core_dist_esm_ion-modal_entry_js"
	],
	"./ion-nav_2.entry.js": [
		60393,
		"node_modules_ionic_core_dist_esm_ion-nav_2_entry_js"
	],
	"./ion-picker-column-internal.entry.js": [
		23970,
		"common",
		"node_modules_ionic_core_dist_esm_ion-picker-column-internal_entry_js"
	],
	"./ion-picker-internal.entry.js": [
		20437,
		"node_modules_ionic_core_dist_esm_ion-picker-internal_entry_js"
	],
	"./ion-popover.entry.js": [
		16772,
		"common",
		"node_modules_ionic_core_dist_esm_ion-popover_entry_js"
	],
	"./ion-progress-bar.entry.js": [
		34810,
		"node_modules_ionic_core_dist_esm_ion-progress-bar_entry_js"
	],
	"./ion-radio_2.entry.js": [
		14639,
		"common",
		"node_modules_ionic_core_dist_esm_ion-radio_2_entry_js"
	],
	"./ion-range.entry.js": [
		90628,
		"common",
		"node_modules_ionic_core_dist_esm_ion-range_entry_js"
	],
	"./ion-refresher_2.entry.js": [
		10852,
		"common",
		"node_modules_ionic_core_dist_esm_ion-refresher_2_entry_js"
	],
	"./ion-reorder_2.entry.js": [
		61479,
		"common",
		"node_modules_ionic_core_dist_esm_ion-reorder_2_entry_js"
	],
	"./ion-ripple-effect.entry.js": [
		24065,
		"node_modules_ionic_core_dist_esm_ion-ripple-effect_entry_js"
	],
	"./ion-route_4.entry.js": [
		57971,
		"node_modules_ionic_core_dist_esm_ion-route_4_entry_js"
	],
	"./ion-searchbar.entry.js": [
		93184,
		"common",
		"node_modules_ionic_core_dist_esm_ion-searchbar_entry_js"
	],
	"./ion-segment_2.entry.js": [
		469,
		"common",
		"node_modules_ionic_core_dist_esm_ion-segment_2_entry_js"
	],
	"./ion-select_3.entry.js": [
		78471,
		"common",
		"node_modules_ionic_core_dist_esm_ion-select_3_entry_js"
	],
	"./ion-spinner.entry.js": [
		40388,
		"common",
		"node_modules_ionic_core_dist_esm_ion-spinner_entry_js"
	],
	"./ion-split-pane.entry.js": [
		42392,
		"node_modules_ionic_core_dist_esm_ion-split-pane_entry_js"
	],
	"./ion-tab-bar_2.entry.js": [
		36059,
		"common",
		"node_modules_ionic_core_dist_esm_ion-tab-bar_2_entry_js"
	],
	"./ion-tab_2.entry.js": [
		5427,
		"node_modules_ionic_core_dist_esm_ion-tab_2_entry_js"
	],
	"./ion-text.entry.js": [
		50198,
		"node_modules_ionic_core_dist_esm_ion-text_entry_js"
	],
	"./ion-textarea.entry.js": [
		1735,
		"default-node_modules_ionic_core_dist_esm_form-controller-21dd62b1_js-node_modules_ionic_core_-a176d1",
		"node_modules_ionic_core_dist_esm_ion-textarea_entry_js"
	],
	"./ion-toast.entry.js": [
		7510,
		"common",
		"node_modules_ionic_core_dist_esm_ion-toast_entry_js"
	],
	"./ion-toggle.entry.js": [
		45297,
		"common",
		"node_modules_ionic_core_dist_esm_ion-toggle_entry_js"
	]
};
function webpackAsyncContext(req) {
	if(!__webpack_require__.o(map, req)) {
		return Promise.resolve().then(() => {
			var e = new Error("Cannot find module '" + req + "'");
			e.code = 'MODULE_NOT_FOUND';
			throw e;
		});
	}

	var ids = map[req], id = ids[0];
	return Promise.all(ids.slice(1).map(__webpack_require__.e)).then(() => {
		return __webpack_require__(id);
	});
}
webpackAsyncContext.keys = () => (Object.keys(map));
webpackAsyncContext.id = 88996;
module.exports = webpackAsyncContext;

/***/ }),

/***/ 95235:
/*!**************************************************************************************************************************************************!*\
  !*** ./node_modules/@ionic/pwa-elements/dist/esm/ lazy ^\.\/.*\.entry\.js$ include: \.entry\.js$ exclude: \.system\.entry\.js$ namespace object ***!
  \**************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var map = {
	"./pwa-action-sheet.entry.js": [
		75222,
		"node_modules_ionic_pwa-elements_dist_esm_pwa-action-sheet_entry_js"
	],
	"./pwa-camera-modal-instance.entry.js": [
		89253,
		"node_modules_ionic_pwa-elements_dist_esm_pwa-camera-modal-instance_entry_js"
	],
	"./pwa-camera-modal.entry.js": [
		69577,
		"node_modules_ionic_pwa-elements_dist_esm_pwa-camera-modal_entry_js"
	],
	"./pwa-camera.entry.js": [
		52217,
		"node_modules_ionic_pwa-elements_dist_esm_pwa-camera_entry_js"
	],
	"./pwa-toast.entry.js": [
		70071,
		"node_modules_ionic_pwa-elements_dist_esm_pwa-toast_entry_js"
	]
};
function webpackAsyncContext(req) {
	if(!__webpack_require__.o(map, req)) {
		return Promise.resolve().then(() => {
			var e = new Error("Cannot find module '" + req + "'");
			e.code = 'MODULE_NOT_FOUND';
			throw e;
		});
	}

	var ids = map[req], id = ids[0];
	return __webpack_require__.e(ids[1]).then(() => {
		return __webpack_require__(id);
	});
}
webpackAsyncContext.keys = () => (Object.keys(map));
webpackAsyncContext.id = 95235;
module.exports = webpackAsyncContext;

/***/ }),

/***/ 54140:
/*!************************************************************************************************************************************************************!*\
  !*** ./node_modules/@stencil/core/internal/client/ lazy ^\.\/.*\.entry\.js.*$ include: \.entry\.js$ exclude: \.system\.entry\.js$ strict namespace object ***!
  \************************************************************************************************************************************************************/
/***/ ((module) => {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncaught exception popping up in devtools
	return Promise.resolve().then(() => {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	});
}
webpackEmptyAsyncContext.keys = () => ([]);
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = 54140;
module.exports = webpackEmptyAsyncContext;

/***/ }),

/***/ 37282:
/*!***********************************************!*\
  !*** ./src/app/app.component.scss?ngResource ***!
  \***********************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-menu ion-content {
  --background: var(--ion-item-background, var(--ion-background-color, #fff));
}

ion-menu.md ion-content {
  --padding-start: 8px;
  --padding-end: 8px;
  --padding-top: 20px;
  --padding-bottom: 20px;
}

ion-menu.md ion-list {
  padding: 20px 0;
}

ion-menu.md ion-note {
  margin-bottom: 30px;
}

ion-menu.md ion-note {
  padding-left: 10px;
}

ion-menu.md ion-list#inbox-list {
  border-bottom: 1px solid var(--ion-color-step-150, #d7d8da);
}

ion-menu.md ion-item {
  --padding-start: 10px;
  --padding-end: 10px;
  border-radius: 4px;
}

ion-menu.md ion-item.selected {
  --background: rgba(var(--ion-color-primary-rgb), 0.14);
}

ion-menu.md ion-item.selected ion-icon {
  color: var(--ion-color-primary);
}

ion-menu.md ion-item ion-icon {
  color: #616e7e;
}

ion-menu.md ion-item ion-label {
  font-weight: 500;
}

ion-menu.ios ion-content {
  --padding-bottom: 20px;
}

ion-menu.ios ion-list {
  padding: 20px 0 0 0;
}

ion-menu.ios ion-note {
  line-height: 24px;
  margin-bottom: 20px;
}

ion-menu.ios ion-item {
  --padding-start: 16px;
  --padding-end: 16px;
  --min-height: 50px;
}

ion-menu.ios ion-item.selected ion-icon {
  color: var(--ion-color-primary);
}

ion-menu.ios ion-item ion-icon {
  font-size: 24px;
  color: #73849a;
}

ion-menu.ios ion-note {
  margin-bottom: 8px;
}

ion-note {
  display: inline-block;
  font-size: 16px;
  color: var(--ion-color-medium-shade);
}

ion-item.selected {
  --color: var(--ion-color-primary);
}

ion-avatar {
  --border-radius: 4px;
  margin-inline-end: 4px;
}

ion-list-header {
  font-size: 20px;
}`, "",{"version":3,"sources":["webpack://./src/app/app.component.scss"],"names":[],"mappings":"AAAA;EACE,2EAAA;AACF;;AAEA;EACE,oBAAA;EACA,kBAAA;EACA,mBAAA;EACA,sBAAA;AACF;;AAEA;EACE,eAAA;AACF;;AAEA;EACE,mBAAA;AACF;;AAEA;EACE,kBAAA;AACF;;AAGA;EACE,2DAAA;AAAF;;AAIA;EACE,qBAAA;EACA,mBAAA;EACA,kBAAA;AADF;;AAIA;EACE,sDAAA;AADF;;AAIA;EACE,+BAAA;AADF;;AAIA;EACE,cAAA;AADF;;AAIA;EACE,gBAAA;AADF;;AAIA;EACE,sBAAA;AADF;;AAIA;EACE,mBAAA;AADF;;AAIA;EACE,iBAAA;EACA,mBAAA;AADF;;AAIA;EACE,qBAAA;EACA,mBAAA;EACA,kBAAA;AADF;;AAIA;EACE,+BAAA;AADF;;AAIA;EACE,eAAA;EACA,cAAA;AADF;;AAKA;EACE,kBAAA;AAFF;;AAKA;EACE,qBAAA;EACA,eAAA;EAEA,oCAAA;AAHF;;AAMA;EACE,iCAAA;AAHF;;AASA;EACE,oBAAA;EACA,sBAAA;AANF;;AASA;EACE,eAAA;AANF","sourcesContent":["ion-menu ion-content {\r\n  --background: var(--ion-item-background, var(--ion-background-color, #fff));\r\n}\r\n\r\nion-menu.md ion-content {\r\n  --padding-start: 8px;\r\n  --padding-end: 8px;\r\n  --padding-top: 20px;\r\n  --padding-bottom: 20px;\r\n}\r\n\r\nion-menu.md ion-list {\r\n  padding: 20px 0;\r\n}\r\n\r\nion-menu.md ion-note {\r\n  margin-bottom: 30px;\r\n}\r\n\r\nion-menu.md ion-note {\r\n  padding-left: 10px;\r\n}\r\n\r\n\r\nion-menu.md ion-list#inbox-list {\r\n  border-bottom: 1px solid var(--ion-color-step-150, #d7d8da);\r\n}\r\n\r\n\r\nion-menu.md ion-item {\r\n  --padding-start: 10px;\r\n  --padding-end: 10px;\r\n  border-radius: 4px;\r\n}\r\n\r\nion-menu.md ion-item.selected {\r\n  --background: rgba(var(--ion-color-primary-rgb), 0.14);\r\n}\r\n\r\nion-menu.md ion-item.selected ion-icon {\r\n  color: var(--ion-color-primary);\r\n}\r\n\r\nion-menu.md ion-item ion-icon {\r\n  color: #616e7e;\r\n}\r\n\r\nion-menu.md ion-item ion-label {\r\n  font-weight: 500;\r\n}\r\n\r\nion-menu.ios ion-content {\r\n  --padding-bottom: 20px;\r\n}\r\n\r\nion-menu.ios ion-list {\r\n  padding: 20px 0 0 0;\r\n}\r\n\r\nion-menu.ios ion-note {\r\n  line-height: 24px;\r\n  margin-bottom: 20px;\r\n}\r\n\r\nion-menu.ios ion-item {\r\n  --padding-start: 16px;\r\n  --padding-end: 16px;\r\n  --min-height: 50px;\r\n}\r\n\r\nion-menu.ios ion-item.selected ion-icon {\r\n  color: var(--ion-color-primary);\r\n}\r\n\r\nion-menu.ios ion-item ion-icon {\r\n  font-size: 24px;\r\n  color: #73849a;\r\n}\r\n\r\n\r\nion-menu.ios ion-note {\r\n  margin-bottom: 8px;\r\n}\r\n\r\nion-note {\r\n  display: inline-block;\r\n  font-size: 16px;\r\n\r\n  color: var(--ion-color-medium-shade);\r\n}\r\n\r\nion-item.selected {\r\n  --color: var(--ion-color-primary);\r\n}\r\n\r\n\r\n\r\n\r\nion-avatar{\r\n  --border-radius: 4px;\r\n  margin-inline-end:4px\r\n}\r\n\r\nion-list-header{\r\n  font-size: 20px;\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 63141:
/*!****************************************************************!*\
  !*** ./src/app/layout/header/header.component.scss?ngResource ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
/* =========================================================
   HEADER
========================================================= */
.app-header {
  --background: #ffffff;
}

.app-header ion-toolbar {
  --background: #ffffff;
  --border-width: 0 0 1px 0;
  --border-color: #e9edf3;
  height: 64px;
  padding: 0 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
}

/* =========================================================
   LOGO
========================================================= */
.logo-button {
  --padding-start: 5px;
  --padding-end: 5px;
  height: 52px;
}

.icono-erp {
  height: 40px;
  width: auto;
  display: block;
  object-fit: contain;
}

/* =========================================================
   BOTÓN CERRAR SESIÓN
========================================================= */
.logout-button {
  --background: #fbcdd0;
  --background-hover: #fee2e2;
  --background-activated: #fecaca;
  --color: #dc2626;
  --border-radius: 10px;
  --padding-start: 15px;
  --padding-end: 15px;
  height: 40px;
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  text-transform: none;
  transition: all 0.2s ease;
  --border-radius: 10px !important;
}

/* Icono */
.logout-button ion-icon {
  font-size: 20px;
  margin-right: 7px;
}

/* Efecto hover */
.logout-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 10px rgba(220, 38, 38, 0.12);
}

/* =========================================================
   TABLET
========================================================= */
@media (max-width: 768px) {
  .app-header ion-toolbar {
    height: 58px;
    padding: 0 12px;
  }
  .icono-erp {
    height: 36px;
  }
  .logout-button {
    height: 33px;
    --padding-start: 12px;
    --padding-end: 12px;
    font-size: 12px;
    --border-radius: 10px !important;
  }
}
/* =========================================================
   CELULAR
========================================================= */
@media (max-width: 480px) {
  .app-header ion-toolbar {
    height: 56px;
    padding: 0 8px;
  }
  .icono-erp {
    height: 34px;
  }
  .logout-button {
    height: 36px;
    --padding-start: 12px;
    --padding-end: 12px;
    font-size: 12px;
    --border-radius: 10px !important;
  }
  .logout-button ion-icon {
    font-size: 19px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/layout/header/header.component.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAsBhB;;2DAAA;AAIA;EACE,qBAAA;AArBF;;AAwBA;EACE,qBAAA;EAEA,yBAAA;EACA,uBAAA;EAEA,YAAA;EAEA,eAAA;EAEA,0CAAA;AAzBF;;AA6BA;;2DAAA;AAIA;EACE,oBAAA;EACA,kBAAA;EAEA,YAAA;AA5BF;;AA+BA;EACE,YAAA;EACA,WAAA;EAEA,cAAA;EACA,mBAAA;AA7BF;;AAiCA;;2DAAA;AAIA;EACE,qBAAA;EACA,2BAAA;EACA,+BAAA;EAEA,gBAAA;EAEA,qBAAA;EAEA,qBAAA;EACA,mBAAA;EAEA,YAAA;EAEA,SAAA;EAEA,eAAA;EAEA,gBAAA;EAEA,oBAAA;EAEA,yBAAA;EACA,gCAAA;AAxCF;;AA4CA,UAAA;AAEA;EACE,eAAA;EAEA,iBAAA;AA3CF;;AA+CA,iBAAA;AAEA;EACE,2BAAA;EAEA,8CAAA;AA9CF;;AAkDA;;2DAAA;AAIA;EAEE;IACE,YAAA;IACA,eAAA;EAjDF;EAoDA;IACE,YAAA;EAlDF;EAqDA;IACE,YAAA;IACA,qBAAA;IACA,mBAAA;IACA,eAAA;IACA,gCAAA;EAnDF;AACF;AAwDA;;2DAAA;AAIA;EAEE;IACE,YAAA;IACA,cAAA;EAxDF;EA2DA;IACE,YAAA;EAzDF;EA4DA;IACE,YAAA;IACA,qBAAA;IACA,mBAAA;IACA,eAAA;IACA,gCAAA;EA1DF;EA6DA;IACE,eAAA;EA3DF;AACF","sourcesContent":["// ion-thumbnail {\r\n//   --border-radius: 10px;\r\n//   width: 50px;\r\n//   margin-top: 8px;\r\n// }\r\n\r\n// ion-icon {\r\n//   font-size: 20px;\r\n// }\r\n\r\n// .icono-erp {\r\n//   height: 100%;\r\n//   max-height: 40px;\r\n//   object-fit: contain;\r\n// }\r\n\r\n// .cerrar-sesion {\r\n//   text-transform: none;\r\n//   font-size: 13px;\r\n//   color: rgb(0, 0, 128);\r\n// }\r\n\r\n/* =========================================================\r\n   HEADER\r\n========================================================= */\r\n\r\n.app-header {\r\n  --background: #ffffff;\r\n}\r\n\r\n.app-header ion-toolbar {\r\n  --background: #ffffff;\r\n\r\n  --border-width: 0 0 1px 0;\r\n  --border-color: #e9edf3;\r\n\r\n  height: 64px;\r\n\r\n  padding: 0 20px;\r\n\r\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);\r\n}\r\n\r\n\r\n/* =========================================================\r\n   LOGO\r\n========================================================= */\r\n\r\n.logo-button {\r\n  --padding-start: 5px;\r\n  --padding-end: 5px;\r\n\r\n  height: 52px;\r\n}\r\n\r\n.icono-erp {\r\n  height: 40px;\r\n  width: auto;\r\n\r\n  display: block;\r\n  object-fit: contain;\r\n}\r\n\r\n\r\n/* =========================================================\r\n   BOTÓN CERRAR SESIÓN\r\n========================================================= */\r\n\r\n.logout-button {\r\n  --background: #fbcdd0;\r\n  --background-hover: #fee2e2;\r\n  --background-activated: #fecaca;\r\n\r\n  --color: #dc2626;\r\n\r\n  --border-radius: 10px;\r\n\r\n  --padding-start: 15px;\r\n  --padding-end: 15px;\r\n\r\n  height: 40px;\r\n\r\n  margin: 0;\r\n\r\n  font-size: 14px;\r\n\r\n  font-weight: 600;\r\n\r\n  text-transform: none;\r\n\r\n  transition: all 0.2s ease;\r\n  --border-radius: 10px !important;\r\n}\r\n\r\n\r\n/* Icono */\r\n\r\n.logout-button ion-icon {\r\n  font-size: 20px;\r\n\r\n  margin-right: 7px;\r\n}\r\n\r\n\r\n/* Efecto hover */\r\n\r\n.logout-button:hover {\r\n  transform: translateY(-1px);\r\n\r\n  box-shadow: 0 4px 10px rgba(220, 38, 38, 0.12);\r\n}\r\n\r\n\r\n/* =========================================================\r\n   TABLET\r\n========================================================= */\r\n\r\n@media (max-width: 768px) {\r\n\r\n  .app-header ion-toolbar {\r\n    height: 58px;\r\n    padding: 0 12px;\r\n  }\r\n\r\n  .icono-erp {\r\n    height: 36px;\r\n  }\r\n\r\n  .logout-button {\r\n    height: 33px;\r\n    --padding-start: 12px;\r\n    --padding-end: 12px;\r\n    font-size: 12px;\r\n    --border-radius: 10px !important;\r\n  }\r\n\r\n}\r\n\r\n\r\n/* =========================================================\r\n   CELULAR\r\n========================================================= */\r\n\r\n@media (max-width: 480px) {\r\n\r\n  .app-header ion-toolbar {\r\n    height: 56px;\r\n    padding: 0 8px;\r\n  }\r\n\r\n  .icono-erp {\r\n    height: 34px;\r\n  }\r\n\r\n  .logout-button {\r\n    height: 36px;\r\n    --padding-start: 12px;\r\n    --padding-end: 12px;\r\n    font-size: 12px;\r\n    --border-radius: 10px !important;\r\n  }\r\n\r\n  .logout-button ion-icon {\r\n    font-size: 19px;\r\n  }\r\n\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 9170:
/*!*******************************************************!*\
  !*** ./src/app/login/login.component.scss?ngResource ***!
  \*******************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
/* =========================================
   LOGIN PAGE
========================================= */
.login-page {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.login-page::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url('fondo_login.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 0;
}

.login-container {
  position: relative;
}

/* =========================================
   LOGO
========================================= */
.logo-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 15px;
  margin-bottom: 10px;
}

.empresa-logo {
  width: 120px;
  max-width: 35vw;
  object-fit: contain;
}

/* =========================================
   BIENVENIDA
========================================= */
.welcome-container {
  text-align: center;
  margin-bottom: 25px;
}

.welcome-container h1 {
  margin: 0;
  font-size: 30px;
  font-weight: 700;
  color: #172b4d;
}

.welcome-container p {
  margin: 0px 0 0;
  font-size: 14px;
  color: #64748b;
}

/* =========================================
   CARD
========================================= */
.login-card {
  margin: 0 2.1rem;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 10px 35px rgba(30, 64, 175, 0.1), 0 2px 8px rgba(0, 0, 0, 0.04);
  border: 1px solid #f0f3f8;
  overflow: hidden;
}

.login-card ion-card-content {
  padding: 32px 28px 35px;
}

/* =========================================
   ICONO LOGIN
========================================= */
.login-icon {
  width: 72px;
  height: 72px;
  margin: 0 auto 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #edf4ff;
  border-radius: 50%;
}

.login-icon ion-icon {
  font-size: 38px;
  color: #2563eb;
}

/* =========================================
   TITULO
========================================= */
.login-title {
  text-align: center;
  margin-bottom: 28px;
}

.login-title h2 {
  margin: 0;
  color: #172b4d;
  font-size: 24px;
  font-weight: 700;
}

.login-title p {
  margin: 0px 0 0;
  color: #64748b;
  font-size: 13px;
  line-height: 1.5;
}

/* =========================================
   INPUT RUC
========================================= */
.login-form {
  width: 100%;
}

.ruc-item {
  --background: #ffffff;
  --border-color: #d8dee9;
  --padding-start: 12px;
  --inner-padding-end: 12px;
  border: 1px solid #d8dee9;
  border-radius: 14px;
  margin-bottom: 22px;
  min-height: 54px;
  transition: all 0.2s ease;
}

/* Cuando el input está enfocado */
.ruc-item:focus-within {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.input-icon {
  color: #2563eb;
  font-size: 23px;
  margin-right: 8px;
}

/* =========================================
   INPUT
========================================= */
.ruc-item ion-input {
  --color: #172b4d;
  --placeholder-color: #94a3b8;
  font-size: 15px;
}

/* =========================================
   BOTON
========================================= */
.login-button {
  --background: #2563eb;
  --background-hover: #1d4ed8;
  --border-radius: 15px;
  height: 45px;
  margin: 0;
  font-size: 14px;
  letter-spacing: 0.3px;
  box-shadow: 0 6px 15px rgba(37, 99, 235, 0.25);
  font-weight: 300;
}

.login-button ion-icon {
  font-size: 20px;
}

/* =========================================
   CARACTERISTICAS
========================================= */
.security-features {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 2.2rem;
  width: 100%;
}

.security-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: #64748b;
  font-size: 13px;
}

.security-item ion-icon {
  font-size: 27px;
  color: #2563eb;
}

.security-separator {
  width: 1px;
  height: 35px;
  background: #e2e8f0;
}

/* =========================================
   FOOTER
========================================= */
.login-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100px;
  z-index: 1;
}

/* Contenido */
.footer-content {
  position: fixed;
  bottom: 15px;
  left: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: white;
  font-size: 12px;
  z-index: 10;
}

.footer-content strong {
  font-size: 14px;
  margin-bottom: 3px;
}

.footer-content span {
  opacity: 0.9;
}

/************************************SEGUNDO FORM DE INICIO DE SESION**********************************************/
.login-form {
  width: 100%;
}

.form-section {
  margin-bottom: 0;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 4px 0 12px;
  font-size: 13px;
  font-weight: 600;
  color: #64748b;
}

.section-title ion-icon {
  font-size: 18px;
}

.form-item {
  --background: #f8fafc;
  --border-radius: 12px;
  --padding-start: 12px;
  --inner-padding-end: 10px;
  margin-bottom: 10px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.form-item:focus-within {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 20px 0 14px;
  color: #94a3b8;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.form-divider::before,
.form-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: #e2e8f0;
}

.error-message {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: -5px 0 10px 8px;
  font-size: 12px;
}

.error-message ion-icon {
  font-size: 14px;
}

.login-button {
  --background: #2563eb;
  --background-hover: #1d4ed8;
  --box-shadow: 0 8px 20px rgba(37, 99, 235, 0.25);
  height: 48px;
  margin-top: 22px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.3px;
}

/***********************************************************************************/
/* =========================================
   RESPONSIVE
========================================= */
@media (max-height: 700px) {
  .footer-content {
    display: none;
  }
}
/* =========================================
   PANTALLAS GRANDES
========================================= */
@media (min-width: 1200px) {
  .login-page {
    position: relative;
    width: 100%;
    height: 100vh;
    min-height: 100vh;
    overflow: hidden;
  }
  .login-page::before {
    content: "";
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    background-image: url('fondo_login_pc.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    z-index: 0;
  }
  .login-card {
    margin: 0 30.1rem;
  }
  .security-features {
    width: auto;
    margin: 2rem 30.1rem;
  }
}
/* =========================================
   PANTALLAS MUY PEQUEÑAS
========================================= */`, "",{"version":3,"sources":["webpack://./src/app/login/login.component.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB;;2CAAA;AAKA;EACE,WAAA;EACA,iBAAA;EAEA,aAAA;EACA,sBAAA;EAEA,kBAAA;EACA,gBAAA;AAFF;;AAKA;EACE,WAAA;EACA,kBAAA;EAEA,QAAA;EAEA,wCAAA;EACA,sBAAA;EACA,2BAAA;EACA,4BAAA;EAEA,UAAA;AALF;;AAQA;EACE,kBAAA;AALF;;AAQA;;2CAAA;AAIA;EACE,aAAA;EACA,uBAAA;EACA,mBAAA;EACA,gBAAA;EACA,mBAAA;AANF;;AASA;EACE,YAAA;EACA,eAAA;EAEA,mBAAA;AAPF;;AAUA;;2CAAA;AAIA;EACE,kBAAA;EACA,mBAAA;AARF;;AAWA;EACE,SAAA;EACA,eAAA;EACA,gBAAA;EACA,cAAA;AARF;;AAWA;EACE,eAAA;EACA,eAAA;EACA,cAAA;AARF;;AAWA;;2CAAA;AAIA;EACE,gBAAA;EACA,mBAAA;EACA,mBAAA;EACA,6EACE;EAEF,yBAAA;EACA,gBAAA;AAXF;;AAcA;EACE,uBAAA;AAXF;;AAcA;;2CAAA;AAIA;EACE,WAAA;EACA,YAAA;EAEA,mBAAA;EAEA,aAAA;EACA,mBAAA;EACA,uBAAA;EAEA,mBAAA;EAEA,kBAAA;AAhBF;;AAmBA;EACE,eAAA;EACA,cAAA;AAhBF;;AAmBA;;2CAAA;AAIA;EACE,kBAAA;EACA,mBAAA;AAjBF;;AAoBA;EACE,SAAA;EACA,cAAA;EACA,eAAA;EACA,gBAAA;AAjBF;;AAoBA;EACE,eAAA;EACA,cAAA;EACA,eAAA;EACA,gBAAA;AAjBF;;AAoBA;;2CAAA;AAIA;EACE,WAAA;AAlBF;;AAqBA;EACE,qBAAA;EACA,uBAAA;EAEA,qBAAA;EACA,yBAAA;EAEA,yBAAA;EAEA,mBAAA;EAEA,mBAAA;EAEA,gBAAA;EAEA,yBAAA;AAxBF;;AA2BA,kCAAA;AACA;EACE,qBAAA;EAEA,4CACE;AA1BJ;;AA6BA;EACE,cAAA;EAEA,eAAA;EAEA,iBAAA;AA5BF;;AA+BA;;2CAAA;AAIA;EACE,gBAAA;EACA,4BAAA;EAEA,eAAA;AA9BF;;AAiCA;;2CAAA;AAIA;EACE,qBAAA;EACA,2BAAA;EACA,qBAAA;EACA,YAAA;EACA,SAAA;EACA,eAAA;EACA,qBAAA;EACA,8CAAA;EACA,gBAAA;AA/BF;;AAkCA;EACE,eAAA;AA/BF;;AAkCA;;2CAAA;AAIA;EACE,aAAA;EAEA,uBAAA;EACA,mBAAA;EAEA,kBAAA;EAEA,WAAA;AAnCF;;AAsCA;EACE,OAAA;EAEA,aAAA;EACA,sBAAA;EAEA,mBAAA;EACA,uBAAA;EAEA,QAAA;EAEA,cAAA;EAEA,eAAA;AAxCF;;AA2CA;EACE,eAAA;EAEA,cAAA;AAzCF;;AA4CA;EACE,UAAA;EACA,YAAA;EAEA,mBAAA;AA1CF;;AA6CA;;2CAAA;AAIA;EACE,eAAA;EAEA,SAAA;EACA,OAAA;EAEA,WAAA;EAEA,aAAA;EAIA,UAAA;AAjDF;;AAqDA,cAAA;AAEA;EACE,eAAA;EACA,YAAA;EACA,OAAA;EACA,WAAA;EACA,aAAA;EACA,sBAAA;EACA,mBAAA;EACA,YAAA;EACA,eAAA;EACA,WAAA;AAnDF;;AAsDA;EACE,eAAA;EAEA,kBAAA;AApDF;;AAuDA;EACE,YAAA;AApDF;;AAuDA,mHAAA;AACA;EACE,WAAA;AApDF;;AAuDA;EACE,gBAAA;AApDF;;AAuDA;EACE,aAAA;EACA,mBAAA;EACA,QAAA;EAEA,kBAAA;EAEA,eAAA;EACA,gBAAA;EACA,cAAA;AAtDF;;AAyDA;EACE,eAAA;AAtDF;;AAyDA;EACE,qBAAA;EACA,qBAAA;EACA,qBAAA;EACA,yBAAA;EACA,mBAAA;EACA,yBAAA;EACA,mBAAA;AAtDF;;AA2DA;EACE,qBAAA;EACA,6CAAA;AAxDF;;AA8EA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EAEA,mBAAA;EAEA,cAAA;EACA,eAAA;EACA,gBAAA;EACA,yBAAA;AA7EF;;AAgFA;;EAEE,WAAA;EACA,OAAA;EACA,WAAA;EACA,mBAAA;AA7EF;;AAgFA;EACE,aAAA;EACA,mBAAA;EACA,QAAA;EAEA,uBAAA;EAEA,eAAA;AA/EF;;AAkFA;EACE,eAAA;AA/EF;;AAkFA;EACE,qBAAA;EACA,2BAAA;EACA,gDAAA;EAEA,YAAA;EAEA,gBAAA;EAEA,eAAA;EACA,gBAAA;EACA,qBAAA;AAlFF;;AAqFA,oFAAA;AAEA;;2CAAA;AAIA;EAsCE;IACE,aAAA;EAzHF;AACF;AA4HA;;2CAAA;AAIA;EAEE;IACE,kBAAA;IAEA,WAAA;IACA,aAAA;IAEA,iBAAA;IAEA,gBAAA;EA/HF;EAkIA;IACE,WAAA;IAEA,kBAAA;IACA,QAAA;IAEA,WAAA;IACA,YAAA;IAEA,2CAAA;IAEA,sBAAA;IACA,2BAAA;IACA,4BAAA;IAEA,UAAA;EArIF;EAwIA;IACE,iBAAA;EAtIF;EAyIA;IACE,WAAA;IACA,oBAAA;EAvIF;AACF;AA0IA;;2CAAA","sourcesContent":["/* =========================================\r\n   LOGIN PAGE\r\n========================================= */\r\n\r\n\r\n.login-page {\r\n  width: 100%;\r\n  min-height: 100vh;\r\n\r\n  display: flex;\r\n  flex-direction: column;\r\n\r\n  position: relative;\r\n  overflow: hidden;\r\n}\r\n\r\n.login-page::before {\r\n  content: \"\";\r\n  position: absolute;\r\n\r\n  inset: 0;\r\n\r\n  background-image: url('../../assets/fondo_login.png');\r\n  background-size: cover;\r\n  background-position: center;\r\n  background-repeat: no-repeat;\r\n\r\n  z-index: 0;\r\n}\r\n\r\n.login-container {\r\n  position: relative;\r\n}\r\n\r\n/* =========================================\r\n   LOGO\r\n========================================= */\r\n\r\n.logo-container {\r\n  display: flex;\r\n  justify-content: center;\r\n  align-items: center;\r\n  margin-top: 15px;\r\n  margin-bottom: 10px;\r\n}\r\n\r\n.empresa-logo {\r\n  width: 120px;\r\n  max-width: 35vw;\r\n\r\n  object-fit: contain;\r\n}\r\n\r\n/* =========================================\r\n   BIENVENIDA\r\n========================================= */\r\n\r\n.welcome-container {\r\n  text-align: center;\r\n  margin-bottom: 25px;\r\n}\r\n\r\n.welcome-container h1 {\r\n  margin: 0;\r\n  font-size: 30px;\r\n  font-weight: 700;\r\n  color: #172b4d;\r\n}\r\n\r\n.welcome-container p {\r\n  margin: 0px 0 0;\r\n  font-size: 14px;\r\n  color: #64748b;\r\n}\r\n\r\n/* =========================================\r\n   CARD\r\n========================================= */\r\n\r\n.login-card {\r\n  margin: 0 2.1rem;\r\n  border-radius: 24px;\r\n  background: #ffffff;\r\n  box-shadow:\r\n    0 10px 35px rgba(30, 64, 175, 0.10),\r\n    0 2px 8px rgba(0, 0, 0, 0.04);\r\n  border: 1px solid #f0f3f8;\r\n  overflow: hidden;\r\n}\r\n\r\n.login-card ion-card-content {\r\n  padding: 32px 28px 35px;\r\n}\r\n\r\n/* =========================================\r\n   ICONO LOGIN\r\n========================================= */\r\n\r\n.login-icon {\r\n  width: 72px;\r\n  height: 72px;\r\n\r\n  margin: 0 auto 20px;\r\n\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n\r\n  background: #edf4ff;\r\n\r\n  border-radius: 50%;\r\n}\r\n\r\n.login-icon ion-icon {\r\n  font-size: 38px;\r\n  color: #2563eb;\r\n}\r\n\r\n/* =========================================\r\n   TITULO\r\n========================================= */\r\n\r\n.login-title {\r\n  text-align: center;\r\n  margin-bottom: 28px;\r\n}\r\n\r\n.login-title h2 {\r\n  margin: 0;\r\n  color: #172b4d;\r\n  font-size: 24px;\r\n  font-weight: 700;\r\n}\r\n\r\n.login-title p {\r\n  margin: 0px 0 0;\r\n  color: #64748b;\r\n  font-size: 13px;\r\n  line-height: 1.5;\r\n}\r\n\r\n/* =========================================\r\n   INPUT RUC\r\n========================================= */\r\n\r\n.login-form {\r\n  width: 100%;\r\n}\r\n\r\n.ruc-item {\r\n  --background: #ffffff;\r\n  --border-color: #d8dee9;\r\n\r\n  --padding-start: 12px;\r\n  --inner-padding-end: 12px;\r\n\r\n  border: 1px solid #d8dee9;\r\n\r\n  border-radius: 14px;\r\n\r\n  margin-bottom: 22px;\r\n\r\n  min-height: 54px;\r\n\r\n  transition: all 0.2s ease;\r\n}\r\n\r\n/* Cuando el input está enfocado */\r\n.ruc-item:focus-within {\r\n  border-color: #2563eb;\r\n\r\n  box-shadow:\r\n    0 0 0 3px rgba(37, 99, 235, 0.10);\r\n}\r\n\r\n.input-icon {\r\n  color: #2563eb;\r\n\r\n  font-size: 23px;\r\n\r\n  margin-right: 8px;\r\n}\r\n\r\n/* =========================================\r\n   INPUT\r\n========================================= */\r\n\r\n.ruc-item ion-input {\r\n  --color: #172b4d;\r\n  --placeholder-color: #94a3b8;\r\n\r\n  font-size: 15px;\r\n}\r\n\r\n/* =========================================\r\n   BOTON\r\n========================================= */\r\n\r\n.login-button {\r\n  --background: #2563eb;\r\n  --background-hover: #1d4ed8;\r\n  --border-radius: 15px;\r\n  height: 45px;\r\n  margin: 0;\r\n  font-size: 14px;\r\n  letter-spacing: 0.3px;\r\n  box-shadow: 0 6px 15px rgba(37, 99, 235, 0.25);\r\n  font-weight: 300;\r\n}\r\n\r\n.login-button ion-icon {\r\n  font-size: 20px;\r\n}\r\n\r\n/* =========================================\r\n   CARACTERISTICAS\r\n========================================= */\r\n\r\n.security-features {\r\n  display: flex;\r\n\r\n  justify-content: center;\r\n  align-items: center;\r\n\r\n  margin-top: 2.2rem;\r\n\r\n  width: 100%;\r\n}\r\n\r\n.security-item {\r\n  flex: 1;\r\n\r\n  display: flex;\r\n  flex-direction: column;\r\n\r\n  align-items: center;\r\n  justify-content: center;\r\n\r\n  gap: 6px;\r\n\r\n  color: #64748b;\r\n\r\n  font-size: 13px;\r\n}\r\n\r\n.security-item ion-icon {\r\n  font-size: 27px;\r\n\r\n  color: #2563eb;\r\n}\r\n\r\n.security-separator {\r\n  width: 1px;\r\n  height: 35px;\r\n\r\n  background: #e2e8f0;\r\n}\r\n\r\n/* =========================================\r\n   FOOTER\r\n========================================= */\r\n\r\n.login-footer {\r\n  position: fixed;\r\n\r\n  bottom: 0;\r\n  left: 0;\r\n\r\n  width: 100%;\r\n\r\n  height: 100px;\r\n\r\n  // background: #2563eb;\r\n\r\n  z-index: 1;\r\n}\r\n\r\n\r\n/* Contenido */\r\n\r\n.footer-content {\r\n  position: fixed;\r\n  bottom: 15px;\r\n  left: 0;\r\n  width: 100%;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  color: white;\r\n  font-size: 12px;\r\n  z-index: 10;\r\n}\r\n\r\n.footer-content strong {\r\n  font-size: 14px;\r\n\r\n  margin-bottom: 3px;\r\n}\r\n\r\n.footer-content span {\r\n  opacity: 0.9;\r\n}\r\n\r\n/************************************SEGUNDO FORM DE INICIO DE SESION**********************************************/\r\n.login-form {\r\n  width: 100%;\r\n}\r\n\r\n.form-section {\r\n  margin-bottom: 0;\r\n}\r\n\r\n.section-title {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n\r\n  margin: 4px 0 12px;\r\n\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  color: #64748b;\r\n}\r\n\r\n.section-title ion-icon {\r\n  font-size: 18px;\r\n}\r\n\r\n.form-item {\r\n  --background: #f8fafc;\r\n  --border-radius: 12px;\r\n  --padding-start: 12px;\r\n  --inner-padding-end: 10px;\r\n  margin-bottom: 10px;\r\n  border: 1px solid #e2e8f0;\r\n  border-radius: 12px;\r\n  // min-height: 45px;\r\n  // max-height: 45px;\r\n}\r\n\r\n.form-item:focus-within {\r\n  border-color: #3b82f6;\r\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.10);\r\n}\r\n\r\n// .input-icon {\r\n//   color: #64748b;\r\n//   font-size: 20px;\r\n//   margin-right: 8px;\r\n// }\r\n\r\n// ion-select {\r\n//   width: 100%;\r\n//   font-size: 14px;\r\n//   color: #334155;\r\n// }\r\n\r\n// ion-input {\r\n//   --padding-top: 8px;\r\n//   --padding-bottom: 5px;\r\n\r\n//   font-size: 14px;\r\n// }\r\n\r\n.form-divider {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n\r\n  margin: 20px 0 14px;\r\n\r\n  color: #94a3b8;\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  text-transform: uppercase;\r\n}\r\n\r\n.form-divider::before,\r\n.form-divider::after {\r\n  content: \"\";\r\n  flex: 1;\r\n  height: 1px;\r\n  background: #e2e8f0;\r\n}\r\n\r\n.error-message {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n\r\n  margin: -5px 0 10px 8px;\r\n\r\n  font-size: 12px;\r\n}\r\n\r\n.error-message ion-icon {\r\n  font-size: 14px;\r\n}\r\n\r\n.login-button {\r\n  --background: #2563eb;\r\n  --background-hover: #1d4ed8;\r\n  --box-shadow: 0 8px 20px rgba(37, 99, 235, 0.25);\r\n\r\n  height: 48px;\r\n\r\n  margin-top: 22px;\r\n\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.3px;\r\n}\r\n\r\n/***********************************************************************************/\r\n\r\n/* =========================================\r\n   RESPONSIVE\r\n========================================= */\r\n\r\n@media (max-height: 700px) {\r\n\r\n  // .login-container {\r\n  //   padding-top: 20px;\r\n  //   padding-bottom: 110px;\r\n  // }\r\n\r\n  // .empresa-logo {\r\n  //   width: 90px;\r\n  // }\r\n\r\n  // .welcome-container {\r\n  //   margin-bottom: 20px;\r\n  // }\r\n\r\n  // .welcome-container h1 {\r\n  //   font-size: 27px;\r\n  // }\r\n\r\n  // .login-card ion-card-content {\r\n  //   padding: 22px;\r\n  // }\r\n\r\n  // .login-icon {\r\n  //   width: 58px;\r\n  //   height: 58px;\r\n\r\n  //   margin-bottom: 12px;\r\n  // }\r\n\r\n  // .login-icon ion-icon {\r\n  //   font-size: 30px;\r\n  // }\r\n\r\n  // .security-features {\r\n  //   margin-top: 20px;\r\n  // }\r\n\r\n  .footer-content {\r\n    display: none;\r\n  }\r\n}\r\n\r\n/* =========================================\r\n   PANTALLAS GRANDES\r\n========================================= */\r\n\r\n@media (min-width: 1200px) {\r\n\r\n  .login-page {\r\n    position: relative;\r\n\r\n    width: 100%;\r\n    height: 100vh;\r\n\r\n    min-height: 100vh;\r\n\r\n    overflow: hidden;\r\n  }\r\n\r\n  .login-page::before {\r\n    content: \"\";\r\n\r\n    position: absolute;\r\n    inset: 0;\r\n\r\n    width: 100%;\r\n    height: 100%;\r\n\r\n    background-image: url('../../assets/fondo_login_pc.png');\r\n\r\n    background-size: cover;\r\n    background-position: center;\r\n    background-repeat: no-repeat;\r\n\r\n    z-index: 0;\r\n  }\r\n\r\n  .login-card {\r\n    margin: 0 30.1rem;\r\n  }\r\n\r\n  .security-features {\r\n    width: auto;\r\n    margin: 2rem 30.1rem;\r\n  }\r\n}\r\n\r\n/* =========================================\r\n   PANTALLAS MUY PEQUEÑAS\r\n========================================= */\r\n\r\n@media (max-width: 360px) {\r\n\r\n  // .login-card {\r\n  //   margin: 0 41.1rem;\r\n  // }\r\n\r\n  // .security-features {\r\n  //   width: auto;\r\n  //   margin: 2rem 41.1rem;\r\n  // }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 56489:
/*!****************************************************************************************!*\
  !*** ./src/app/submenu/components/custom-toast/custom-toast.component.scss?ngResource ***!
  \****************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.toast-container {
  position: fixed;
  top: 25px;
  left: 50%;
  transform: translateX(-50%);
  min-width: 320px;
  max-width: 90%;
  padding: 20px 24px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 500;
  z-index: 9999;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
  animation: slideDown 0.4s ease, fadeOut 0.5s ease forwards;
  animation-delay: 0s, calc(var(--toast-duration, 4s) - 0.5s);
  -webkit-backdrop-filter: blur(8px);
          backdrop-filter: blur(8px);
}

.toast-content {
  display: flex;
  align-items: center;
  gap: 14px;
}

.toast-icon {
  font-size: 42px;
  flex-shrink: 0;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.25));
}

.toast-text {
  display: flex;
  flex-direction: column;
}

.toast-title {
  font-size: 18px;
  line-height: 1.2;
  margin-bottom: 4px;
}

.toast-message {
  font-size: 15px;
  margin: 0;
  opacity: 0.95;
}

.toast-container.success {
  background: linear-gradient(90deg, #2ecc71, #27ae60);
}

.toast-container.error {
  background: linear-gradient(90deg, #e74c3c, #c0392b);
}

.toast-container.info {
  background: linear-gradient(90deg, #3498db, #2980b9);
}

.toast-list {
  margin: 6px 0 0;
  padding-left: 18px;
  font-size: 16px;
  opacity: 0.95;
}

.toast-list li {
  line-height: 1.2;
}

@keyframes slideDown {
  from {
    transform: translate(-50%, -40px);
    opacity: 0;
  }
  to {
    transform: translate(-50%, 0);
    opacity: 1;
  }
}
@keyframes fadeOut {
  to {
    opacity: 0;
    transform: translate(-50%, -20px);
  }
}
@media (max-width: 400px) {
  .toast-container {
    min-width: 260px;
    padding: 14px 18px;
  }
  .toast-icon {
    font-size: 36px;
  }
  .toast-title {
    font-size: 16px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/submenu/components/custom-toast/custom-toast.component.scss"],"names":[],"mappings":"AAAA;EACE,eAAA;EACA,SAAA;EACA,SAAA;EACA,2BAAA;EACA,gBAAA;EACA,cAAA;EACA,kBAAA;EACA,mBAAA;EACA,aAAA;EACA,mBAAA;EACA,uBAAA;EACA,WAAA;EACA,gBAAA;EACA,aAAA;EACA,0CAAA;EACA,0DAAA;EACA,2DAAA;EACA,kCAAA;UAAA,0BAAA;AACF;;AAEA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;AACF;;AAEA;EACE,eAAA;EACA,cAAA;EACA,kDAAA;AACF;;AAEA;EACE,aAAA;EACA,sBAAA;AACF;;AAEA;EACE,eAAA;EACA,gBAAA;EACA,kBAAA;AACF;;AAEA;EACE,eAAA;EACA,SAAA;EACA,aAAA;AACF;;AAEA;EACE,oDAAA;AACF;;AAEA;EACE,oDAAA;AACF;;AAEA;EACE,oDAAA;AACF;;AAEA;EACE,eAAA;EACA,kBAAA;EACA,eAAA;EACA,aAAA;AACF;;AAEA;EACE,gBAAA;AACF;;AAGA;EACE;IACE,iCAAA;IACA,UAAA;EAAF;EAEA;IACE,6BAAA;IACA,UAAA;EAAF;AACF;AAGA;EACE;IACE,UAAA;IACA,iCAAA;EADF;AACF;AAIA;EACE;IACE,gBAAA;IACA,kBAAA;EAFF;EAIA;IACE,eAAA;EAFF;EAIA;IACE,eAAA;EAFF;AACF","sourcesContent":[".toast-container {\r\n  position: fixed;\r\n  top: 25px;\r\n  left: 50%;\r\n  transform: translateX(-50%);\r\n  min-width: 320px;\r\n  max-width: 90%;\r\n  padding: 20px 24px;\r\n  border-radius: 20px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  color: #fff;\r\n  font-weight: 500;\r\n  z-index: 9999;\r\n  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);\r\n  animation: slideDown 0.4s ease, fadeOut 0.5s ease forwards;\r\n  animation-delay: 0s, calc(var(--toast-duration, 4s) - 0.5s);\r\n  backdrop-filter: blur(8px);\r\n}\r\n\r\n.toast-content {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 14px;\r\n}\r\n\r\n.toast-icon {\r\n  font-size: 42px;\r\n  flex-shrink: 0;\r\n  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.25));\r\n}\r\n\r\n.toast-text {\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\n.toast-title {\r\n  font-size: 18px;\r\n  line-height: 1.2;\r\n  margin-bottom: 4px;\r\n}\r\n\r\n.toast-message {\r\n  font-size: 15px;\r\n  margin: 0;\r\n  opacity: 0.95;\r\n}\r\n\r\n.toast-container.success {\r\n  background: linear-gradient(90deg, #2ecc71, #27ae60);\r\n}\r\n\r\n.toast-container.error {\r\n  background: linear-gradient(90deg, #e74c3c, #c0392b);\r\n}\r\n\r\n.toast-container.info {\r\n  background: linear-gradient(90deg, #3498db, #2980b9);\r\n}\r\n\r\n.toast-list {\r\n  margin: 6px 0 0;\r\n  padding-left: 18px;\r\n  font-size: 16px;\r\n  opacity: 0.95;\r\n}\r\n\r\n.toast-list li {\r\n  line-height: 1.2;\r\n}\r\n\r\n\r\n@keyframes slideDown {\r\n  from {\r\n    transform: translate(-50%, -40px);\r\n    opacity: 0;\r\n  }\r\n  to {\r\n    transform: translate(-50%, 0);\r\n    opacity: 1;\r\n  }\r\n}\r\n\r\n@keyframes fadeOut {\r\n  to {\r\n    opacity: 0;\r\n    transform: translate(-50%, -20px);\r\n  }\r\n}\r\n\r\n@media (max-width: 400px) {\r\n  .toast-container {\r\n    min-width: 260px;\r\n    padding: 14px 18px;\r\n  }\r\n  .toast-icon {\r\n    font-size: 36px;\r\n  }\r\n  .toast-title {\r\n    font-size: 16px;\r\n  }\r\n}\r\n\r\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 61584:
/*!***********************************************!*\
  !*** ./src/app/app.component.html?ngResource ***!
  \***********************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-app>\r\n  <app-header></app-header>\r\n  <ion-content>\r\n    <ion-router-outlet></ion-router-outlet>\r\n    \r\n  </ion-content>\r\n  \r\n</ion-app>";

/***/ }),

/***/ 87653:
/*!****************************************************************!*\
  !*** ./src/app/layout/header/header.component.html?ngResource ***!
  \****************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<!-- <ion-header *ngIf=\"this.loginService.logeado\" >\r\n \r\n   <ion-toolbar>\r\n\r\n  \r\n    <ion-buttons slot=\"start\">\r\n      <ion-button (click)=\"irInicio()\" >\r\n          <img  src=\"../../../assets/icon_erpsystems.png\" class=\"icono-erp\">\r\n      </ion-button>\r\n    </ion-buttons> \r\n\r\n    <ion-buttons slot=\"end\" >\r\n      <ion-button class=\"cerrar-sesion\" (click)=\"cerrarSesion()\" >\r\n        <ion-icon name=\"log-out-outline\"></ion-icon>       \r\n         Cerrar Sesion\r\n      </ion-button>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header> -->\r\n\r\n<ion-header *ngIf=\"loginService.logeado\" class=\"app-header\">\r\n\r\n  <ion-toolbar>\r\n\r\n    <!-- LOGO -->\r\n    <ion-buttons slot=\"start\">\r\n      <ion-button\r\n        class=\"logo-button\"\r\n        (click)=\"irInicio()\">\r\n\r\n        <img\r\n          src=\"../../../assets/icon_erpsystems.png\"\r\n          class=\"icono-erp\"\r\n          alt=\"ERP Systems\">\r\n\r\n      </ion-button>\r\n    </ion-buttons>\r\n\r\n\r\n    <!-- CERRAR SESIÓN -->\r\n    <ion-buttons slot=\"end\">\r\n\r\n      <ion-button\r\n        class=\"logout-button\"\r\n        (click)=\"cerrarSesion()\">\r\n\r\n        <ion-icon name=\"log-out-outline\"></ion-icon>\r\n\r\n        <span>Cerrar sesión</span>\r\n\r\n      </ion-button>\r\n\r\n    </ion-buttons>\r\n\r\n  </ion-toolbar>\r\n\r\n</ion-header>";

/***/ }),

/***/ 71644:
/*!*******************************************************!*\
  !*** ./src/app/login/login.component.html?ngResource ***!
  \*******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"login-page\">\r\n\r\n  <div class=\"login-container\">\r\n\r\n    <!-- LOGO -->\r\n    <div class=\"logo-container\">\r\n      <img src=\"../../assets/icon_empresa.png\" class=\"empresa-logo\" alt=\"ERP Systems\">\r\n    </div>\r\n\r\n    <div *ngIf=\"!rucInicioValido\">\r\n      <!-- BIENVENIDA -->\r\n      <div class=\"welcome-container\">\r\n        <h1>Bienvenido</h1>\r\n        <p>Ingresa tu RUC para continuar</p>\r\n      </div>\r\n\r\n      <!-- CARD LOGIN -->\r\n      <ion-card class=\"login-card\">\r\n\r\n        <ion-card-content>\r\n\r\n          <!-- Icono -->\r\n          <div class=\"login-icon\">\r\n            <ion-icon name=\"person-outline\"></ion-icon>\r\n          </div>\r\n\r\n          <div class=\"login-title\">\r\n            <h2>Iniciar sesión</h2>\r\n            <p>Ingresa tu RUC registrado en el sistema</p>\r\n          </div>\r\n\r\n          <!-- FORMULARIO -->\r\n          <div class=\"login-form\">\r\n\r\n            <ion-item class=\"ruc-item\" lines=\"none\">\r\n              <ion-icon slot=\"start\" name=\"business-outline\" class=\"input-icon\"> </ion-icon>\r\n              <ion-input label=\"RUC\" labelPlacement=\"floating\" placeholder=\"Ingrese su RUC\" type=\"tel\"\r\n                inputmode=\"numeric\" maxlength=\"11\" #rucInicio></ion-input>\r\n            </ion-item>\r\n\r\n            <!-- BOTÓN -->\r\n            <ion-button expand=\"block\" shape=\"round\" class=\"login-button\" (click)=\"verificarRuc()\">\r\n              <ion-icon slot=\"start\" name=\"lock-closed-outline\"> </ion-icon>\r\n              INICIAR SESIÓN\r\n            </ion-button>\r\n          </div>\r\n\r\n        </ion-card-content>\r\n\r\n      </ion-card>\r\n\r\n      <!-- CARACTERÍSTICAS -->\r\n      <div class=\"security-features\">\r\n\r\n        <div class=\"security-item\">\r\n          <ion-icon name=\"shield-checkmark-outline\"></ion-icon>\r\n          <span>Seguro</span>\r\n        </div>\r\n\r\n        <div class=\"security-separator\"></div>\r\n\r\n        <div class=\"security-item\">\r\n          <ion-icon name=\"time-outline\"></ion-icon>\r\n          <span>Rápido</span>\r\n        </div>\r\n\r\n        <div class=\"security-separator\"></div>\r\n\r\n        <div class=\"security-item\">\r\n          <ion-icon name=\"checkmark-circle-outline\"></ion-icon>\r\n          <span>Confiable</span>\r\n        </div>\r\n\r\n      </div>\r\n    </div>\r\n\r\n    <div *ngIf=\"rucInicioValido\">\r\n      <ion-card class=\"login-card\">\r\n\r\n        <ion-card-content>\r\n\r\n          <!-- Icono -->\r\n          <!-- <div class=\"login-icon\">\r\n            <ion-icon name=\"person-outline\"></ion-icon>\r\n          </div> -->\r\n\r\n          <div class=\"login-title\">\r\n            <h2>Iniciar sesión</h2>\r\n            <p>Ingresar datos de sesión</p>\r\n          </div>\r\n\r\n          <form [formGroup]=\"loginForm\" (ngSubmit)=\"logear(loginForm)\" class=\"login-form\">\r\n\r\n            <!-- CONFIGURACIÓN -->\r\n            <div class=\"form-section\">\r\n              <!-- \r\n              <div class=\"section-title\">\r\n                <ion-icon name=\"business-outline\"></ion-icon>\r\n                <span>Configuración de acceso</span>\r\n              </div> -->\r\n\r\n              <!-- EMPRESA -->\r\n              <ion-item class=\"form-item\" lines=\"none\">\r\n                <ion-icon slot=\"start\" name=\"business-outline\" class=\"input-icon\"></ion-icon>\r\n\r\n                <ion-select placeholder=\"Seleccione una empresa\" formControlName=\"codigo_empresa\"\r\n                  interface=\"action-sheet\" (ionChange)=\"empresaSelect($event)\">\r\n                  <ion-select-option [value]=\"empresa.ccod_empresa\" *ngFor=\"let empresa of listaEmpresa\">\r\n                    {{ empresa.cnum_ruc }}\r\n                  </ion-select-option>\r\n                </ion-select>\r\n              </ion-item>\r\n\r\n\r\n              <!-- PUNTO DE VENTA -->\r\n              <ion-item class=\"form-item\" lines=\"none\">\r\n                <ion-icon slot=\"start\" name=\"storefront-outline\" class=\"input-icon\"> </ion-icon>\r\n\r\n                <ion-select placeholder=\"Seleccione punto de venta\" formControlName=\"ptoVenta\" interface=\"action-sheet\">\r\n                  <ion-select-option [value]=\"punto.ccod_almacen\" *ngFor=\"let punto of listaPtoVenta\">\r\n                    {{ punto.cnom_almacen }}\r\n                  </ion-select-option>\r\n                </ion-select>\r\n              </ion-item>\r\n\r\n\r\n              <!-- UNIDAD DE NEGOCIO -->\r\n              <ion-item class=\"form-item\" lines=\"none\">\r\n                <ion-icon slot=\"start\" name=\"layers-outline\" class=\"input-icon\"></ion-icon>\r\n\r\n                <ion-select placeholder=\"Seleccione unidad de negocio\" formControlName=\"undNegocio\"\r\n                  interface=\"action-sheet\">\r\n                  <ion-select-option [value]=\"und.erp_codune\" *ngFor=\"let und of listaUndNegocio\">\r\n                    {{ und.erp_nomune }}\r\n                  </ion-select-option>\r\n                </ion-select>\r\n              </ion-item>\r\n\r\n\r\n              <!-- CENTRO DE COSTOS -->\r\n              <ion-item class=\"form-item\" lines=\"none\">\r\n                <ion-icon slot=\"start\" name=\"git-branch-outline\" class=\"input-icon\"></ion-icon>\r\n\r\n                <ion-select [interfaceOptions]=\"cencosAlertOptions\" placeholder=\"Seleccione centro de costos\"\r\n                  formControlName=\"ctrCostos\">\r\n                  <ion-select-option [value]=\"centro.ccod_cencos\" *ngFor=\"let centro of listaCtroCostos\">\r\n                    {{ centro.cnom_cencos }}\r\n                  </ion-select-option>\r\n                </ion-select>\r\n              </ion-item>\r\n\r\n            </div>\r\n\r\n            <!-- USUARIO -->\r\n            <ion-item class=\"form-item\" lines=\"none\">\r\n              <ion-icon slot=\"start\" name=\"person-outline\" class=\"input-icon\"></ion-icon>\r\n\r\n              <ion-input label=\"Usuario\" labelPlacement=\"floating\" formControlName=\"usuario\"\r\n                placeholder=\"Ingrese su usuario\" type=\"text\"></ion-input>\r\n            </ion-item>\r\n\r\n            <ion-note *ngIf=\"usuario.invalid && (usuario.dirty || usuario.touched || submited)\" color=\"danger\"\r\n              class=\"error-message\">\r\n              <ion-icon name=\"alert-circle-outline\"></ion-icon>\r\n              Ingrese un usuario\r\n            </ion-note>\r\n\r\n\r\n            <!-- CONTRASEÑA -->\r\n            <ion-item class=\"form-item\" lines=\"none\">\r\n              <ion-icon slot=\"start\" name=\"lock-closed-outline\" class=\"input-icon\"></ion-icon>\r\n\r\n              <ion-input label=\"Contraseña\" labelPlacement=\"floating\" formControlName=\"password\"\r\n                placeholder=\"Ingrese su contraseña\" type=\"password\"></ion-input>\r\n            </ion-item>\r\n\r\n            <ion-note *ngIf=\"password.invalid && (password.dirty || password.touched || submited)\" color=\"danger\"\r\n              class=\"error-message\">\r\n              <ion-icon name=\"alert-circle-outline\"></ion-icon>\r\n              Ingrese una contraseña\r\n            </ion-note>\r\n\r\n            <!-- BOTÓN -->\r\n            <ion-button type=\"submit\" expand=\"block\" shape=\"round\" class=\"login-button\">\r\n              <ion-icon slot=\"start\" name=\"log-in-outline\"></ion-icon>\r\n              INICIAR SESIÓN\r\n            </ion-button>\r\n\r\n          </form>\r\n\r\n        </ion-card-content>\r\n\r\n      </ion-card>\r\n    </div>\r\n\r\n  </div>\r\n\r\n  <!-- FOOTER -->\r\n  <div *ngIf=\"!rucInicioValido\" class=\"login-footer\">\r\n    <div class=\"footer-content\">\r\n      <strong>ERP SYSTEMS</strong>\r\n      <span>Todos los derechos reservados</span>\r\n    </div>\r\n  </div>\r\n\r\n</div>";

/***/ }),

/***/ 20597:
/*!****************************************************************************************!*\
  !*** ./src/app/submenu/components/custom-toast/custom-toast.component.html?ngResource ***!
  \****************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div *ngIf=\"visible\" class=\"toast-container\" [ngClass]=\"tipo\">\r\n  <div class=\"toast-content\">\r\n    <ion-icon [name]=\"icono\" class=\"toast-icon\"></ion-icon>\r\n    <div class=\"toast-text\">\r\n      <strong class=\"toast-title\">\r\n        {{ tipo === 'success' ? 'Éxito' : tipo === 'error' ? 'Error' : 'Información' }}\r\n      </strong>\r\n      <p class=\"toast-message\">{{ mensaje }}</p>\r\n\r\n      <ul class=\"toast-list\" *ngIf=\"data && data.length > 0\">\r\n        <li *ngFor=\"let item of data\">\r\n          {{ item.Cantidad }} × {{ item.Nombre_Articulo }}\r\n        </li>\r\n      </ul>\r\n\r\n    </div>\r\n  </div>\r\n</div>\r\n";

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(84429)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map