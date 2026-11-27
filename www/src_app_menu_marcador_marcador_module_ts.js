(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_menu_marcador_marcador_module_ts"],{

/***/ 23092:
/*!**********************************************************!*\
  !*** ./src/app/menu/marcador/marcador-routing.module.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MarcadorRoutingModule: () => (/* binding */ MarcadorRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _marcador_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./marcador.component */ 16050);
/* harmony import */ var src_app_submenu_planilla_marcador_marcador_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/submenu/planilla/marcador/marcador.component */ 92862);





const routes = [{
  path: '',
  component: _marcador_component__WEBPACK_IMPORTED_MODULE_0__.MarcadorComponent,
  children: [{
    path: '',
    redirectTo: 'marcador',
    pathMatch: 'full'
  }, {
    path: 'marcador',
    component: src_app_submenu_planilla_marcador_marcador_component__WEBPACK_IMPORTED_MODULE_1__.MarcarMarcadorComponent
  }, {
    path: '**',
    redirectTo: 'marcador'
  }]
}];
let MarcadorRoutingModule = class MarcadorRoutingModule {};
MarcadorRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
  declarations: [],
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
})], MarcadorRoutingModule);


/***/ }),

/***/ 16050:
/*!*****************************************************!*\
  !*** ./src/app/menu/marcador/marcador.component.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MarcadorComponent: () => (/* binding */ MarcadorComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _marcador_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./marcador.component.html?ngResource */ 34353);
/* harmony import */ var _marcador_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./marcador.component.scss?ngResource */ 61922);
/* harmony import */ var _marcador_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_marcador_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_marcador_marcador_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/service/marcador/marcador.service */ 17740);





let MarcadorComponent = class MarcadorComponent {
  constructor(marcadorService) {
    this.marcadorService = marcadorService;
    this.modulo = 'marcador';
  }
  ngOnInit() {}
  ionViewDidEnter() {
    console.log("didenter");
  }
  ionViewWillEnter() {
    console.log("ionViewWillEnter ");
  }
  static {
    this.ctorParameters = () => [{
      type: src_app_service_marcador_marcador_service__WEBPACK_IMPORTED_MODULE_2__.MarcadorService
    }];
  }
};
MarcadorComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-marcador',
  template: _marcador_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_marcador_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], MarcadorComponent);


/***/ }),

/***/ 89493:
/*!**************************************************!*\
  !*** ./src/app/menu/marcador/marcador.module.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MarcadorModule: () => (/* binding */ MarcadorModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _marcador_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./marcador-routing.module */ 23092);
/* harmony import */ var _marcador_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./marcador.component */ 16050);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_cdk_scrolling__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/cdk/scrolling */ 2356);
/* harmony import */ var src_app_submenu_components_componentes_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/submenu/components/componentes.module */ 15778);
/* harmony import */ var src_app_submenu_planilla_marcador_marcador_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/submenu/planilla/marcador/marcador.component */ 92862);
/* harmony import */ var _awesome_cordova_plugins_fingerprint_aio_ngx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @awesome-cordova-plugins/fingerprint-aio/ngx */ 61649);











let MarcadorModule = class MarcadorModule {};
MarcadorModule = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.NgModule)({
  declarations: [_marcador_component__WEBPACK_IMPORTED_MODULE_1__.MarcadorComponent, src_app_submenu_planilla_marcador_marcador_component__WEBPACK_IMPORTED_MODULE_3__.MarcarMarcadorComponent],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormsModule, _angular_cdk_scrolling__WEBPACK_IMPORTED_MODULE_9__.ScrollingModule, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.ReactiveFormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonicModule, _marcador_routing_module__WEBPACK_IMPORTED_MODULE_0__.MarcadorRoutingModule,
  // SharedModule,
  src_app_submenu_components_componentes_module__WEBPACK_IMPORTED_MODULE_2__.ComponentesModule],
  providers: [_awesome_cordova_plugins_fingerprint_aio_ngx__WEBPACK_IMPORTED_MODULE_4__.FingerprintAIO]
  // providers: [
  //   FingerprintAIO
  // ]
})], MarcadorModule);


/***/ }),

/***/ 17740:
/*!******************************************************!*\
  !*** ./src/app/service/marcador/marcador.service.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MarcadorService: () => (/* binding */ MarcadorService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _global_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../global.service */ 43686);
/* harmony import */ var _tools_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../tools.service */ 47560);





let MarcadorService = class MarcadorService {
  constructor(http, globalService, toolsService) {
    this.http = http;
    this.globalService = globalService;
    this.toolsService = toolsService;
    this.rutaGlobal = this.toolsService.obtenerUrl('url') + '/planillas';
    this.customHeaders = {
      headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpHeaders({
        'Content-Type': 'application/json'
      })
    };
    this.arrCarrito = [];
  }
  marcarAsistencia(dataAsistencia) {
    return this.http.post(this.rutaGlobal + '/marcador_asistencia/' + this.globalService.calcularNumeroRandomUrl(), dataAsistencia, this.customHeaders).toPromise();
  }
  obtenerDatos(dataAsistencia) {
    return this.http.post(this.rutaGlobal + '/obtener_datos/' + this.globalService.calcularNumeroRandomUrl(), dataAsistencia, this.customHeaders).toPromise();
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient
    }, {
      type: _global_service__WEBPACK_IMPORTED_MODULE_0__.GlobalService
    }, {
      type: _tools_service__WEBPACK_IMPORTED_MODULE_1__.ToolsService
    }];
  }
};
MarcadorService = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Injectable)({
  providedIn: 'root'
})], MarcadorService);


/***/ }),

/***/ 92862:
/*!*****************************************************************!*\
  !*** ./src/app/submenu/planilla/marcador/marcador.component.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MarcarMarcadorComponent: () => (/* binding */ MarcarMarcadorComponent)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _marcador_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./marcador.component.html?ngResource */ 28570);
/* harmony import */ var _marcador_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./marcador.component.scss?ngResource */ 37954);
/* harmony import */ var _marcador_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_marcador_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var src_app_service_global_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/service/global.service */ 43686);
/* harmony import */ var src_app_service_login_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/service/login.service */ 70418);
/* harmony import */ var src_app_service_marcador_marcador_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/service/marcador/marcador.service */ 17740);
/* harmony import */ var src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/service/tools.service */ 47560);










let MarcarMarcadorComponent = class MarcarMarcadorComponent {
  constructor(form, loginService, globalService, toolsService, marcadorService) {
    this.form = form;
    this.loginService = loginService;
    this.globalService = globalService;
    this.toolsService = toolsService;
    this.marcadorService = marcadorService;
    this.div_marcadorasistencia = true;
    this.setfocus_codigodoc = true;
    this.fecha_hora = "";
    this.hora_salida = '';
    this.fecha_salida = '';
    this.texto_salida = '';
    this.hora_marcador = '';
    this.fecha_marcador = '';
    this.texto_marcador = '';
    this.ishidden = true;
    this.datos_usuario = {};
  }
  ngOnInit() {
    var _this = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.formMarcador = _this.form.group({
        persona_codigo: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required]]
      });
      if (_this.loginService.codigo_empresa == "0000000001") {
        _this.ishidden = false;
      }
      _this.ip = yield _this.globalService.getPublicIP();
      _this.set_fecha_hora();
      setInterval(() => {
        _this.setFocusPersonaCodigo();
      }, 1000);
    })();
  }
  btn_marcarentrada() {
    var _this2 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.setfocus_codigodoc = false;
      let idLoading = yield _this2.toolsService.mostrarCargando('Buscando Datos');
      try {
        const fecha_hoy = _this2.toolsService.fechaHoy();
        const hora_hoy = _this2.toolsService.horaActual();
        let dataAsistencia = {
          codigo_empresa: _this2.loginService.codigo_empresa,
          fecha_trabajo: _this2.loginService.datosUsu.fecha_trabajo,
          ccod_personal: _this2.formMarcador.get("persona_codigo").value,
          fecha_asistencia: fecha_hoy,
          hora_asistencia: hora_hoy,
          tipo_asistencia: "Ingreso",
          hora_pc: new Date(),
          ccod_user: _this2.loginService.codigo_usuario,
          ccod_cencos: "00",
          ccod_ot: "00",
          ctipdoc_personal: "",
          cnom_personal: "",
          cape_personal: "",
          cnumdoc_personal: ""
        };
        const respObtenerDatos = yield _this2.marcadorService.obtenerDatos(dataAsistencia);
        const datos_persona = respObtenerDatos.personal[0];
        dataAsistencia.ctipdoc_personal = datos_persona.erp_codtid;
        dataAsistencia.cnom_personal = datos_persona.erp_nomper;
        dataAsistencia.cape_personal = datos_persona.erp_apepat + " " + datos_persona.erp_apemat;
        dataAsistencia.cnumdoc_personal = datos_persona.erp_numtid;
        const respMarcarAsistencia = yield _this2.marcadorService.marcarAsistencia(dataAsistencia);
        if (respMarcarAsistencia.estado) {
          _this2.div_marcadorasistencia = false;
          _this2.toolsService.mostrarAlerta(`Hora de ingreso registrada`, 'success', 4000);
          _this2.texto_marcador = `¡Hora de ingreso registrada!`;
          _this2.fecha_marcador = fecha_hoy;
          _this2.hora_marcador = hora_hoy;
          setTimeout(() => {
            _this2.formMarcador.get("persona_codigo").setValue("");
            _this2.div_marcadorasistencia = true;
            // this.personaCodigoInput.nativeElement.focus();
          }, 3000);
        } else {
          _this2.toolsService.mostrarAlerta(respMarcarAsistencia.message, 'error', 4000);
          setTimeout(() => {
            _this2.formMarcador.get("persona_codigo").setValue("");
            _this2.div_marcadorasistencia = true;
            // this.personaCodigoInput.nativeElement.focus();
          }, 1000);
        }
      } catch (e) {
        _this2.toolsService.mostrarAlerta(e.message, 'error', 4000);
      }
      yield _this2.toolsService.ocultarCargando(idLoading);
      _this2.setfocus_codigodoc = true;
    })();
  }
  setFocusPersonaCodigo() {
    if (this.personaCodigoInput && this.setfocus_codigodoc) {
      this.personaCodigoInput.nativeElement.focus();
    }
  }
  onKeyDown_personacodigo(event) {
    if (event.key === 'Enter') {
      this.btn_marcarentrada();
    }
  }
  set_fecha_hora() {
    var _this3 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const fecha_hoy = _this3.toolsService.fechaHoy();
      const hora_hoy = _this3.toolsService.horaActual();
      _this3.fecha_hora = fecha_hoy + " " + hora_hoy;
      setTimeout(() => {
        _this3.set_fecha_hora();
      }, 1000);
    })();
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormBuilder
    }, {
      type: src_app_service_login_service__WEBPACK_IMPORTED_MODULE_4__.LoginService
    }, {
      type: src_app_service_global_service__WEBPACK_IMPORTED_MODULE_3__.GlobalService
    }, {
      type: src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_6__.ToolsService
    }, {
      type: src_app_service_marcador_marcador_service__WEBPACK_IMPORTED_MODULE_5__.MarcadorService
    }];
  }
  static {
    this.propDecorators = {
      div_asistencia: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_8__.ViewChildren,
        args: ["div_asistencia", {
          read: _angular_core__WEBPACK_IMPORTED_MODULE_8__.ElementRef
        }]
      }],
      personaCodigoInput: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_8__.ViewChild,
        args: ['personaCodigoInput', {
          static: false
        }]
      }]
    };
  }
};
MarcarMarcadorComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
  selector: 'app-marcador',
  template: _marcador_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_marcador_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], MarcarMarcadorComponent);


/***/ }),

/***/ 61922:
/*!******************************************************************!*\
  !*** ./src/app/menu/marcador/marcador.component.scss?ngResource ***!
  \******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-menu-button {
  color: var(--ion-color-primary);
}

#container {
  text-align: center;
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
}

#container strong {
  font-size: 20px;
  line-height: 26px;
}

#container p {
  font-size: 16px;
  line-height: 22px;
  color: #8c8c8c;
  margin: 0;
}

#container a {
  text-decoration: none;
}

.custom-bg-primary {
  background-color: #5260ff;
}

.fs-badge {
  font-size: 11px;
  left: 89%;
  top: 1px;
}

.tab-bar-custom {
  height: 45px;
  margin-bottom: 0px;
  --border: 2.5px solid var(--ion-tab-bar-border-color, var(--ion-border-color, var(--ion-color-step-150, rgba(0, 0, 0, 0.07))));
}

.button-erp {
  --box-shadow:none;
  --ion-color-base:transparent !important;
  --border-style:none;
  --box-shadow:none;
  margin: 0px;
  --padding-start: 0px;
  --padding-end: 0px;
}

.bg-tertiary {
  background-color: #6a64ff;
}

.bg-1 {
  --color: rgb(255, 255, 255);
  --background:#6a64ff;
  --color-selected:rgb(45, 23, 23) ;
}

.bg-1.tab-selected {
  --background:#7d78fb;
}

.bg-2 {
  --color: rgb(255, 255, 255);
  --background:#0dcaf0;
  --color-selected:rgb(45, 23, 23) ;
}

.bg-2.tab-selected {
  --background:#50dcf8;
}

.bg-3 {
  --color: rgb(255, 255, 255);
  --background:#198754;
  --color-selected:rgb(45, 23, 23) ;
}

.bg-3.tab-selected {
  --background:#439770;
}

.bg-4 {
  --color: rgb(255, 255, 255);
  --background:#0d6efd;
}

.bg-4.tab-selected {
  --background:#408cff;
}

.menu {
  --padding-start:1px;
  --padding-end:1px;
}

.icon-custom {
  font-size: 25px;
}

.text-custom {
  --color: rgb(0, 0, 128);
  --ion-text-color-rgb: rgb(0, 0, 128);
  --color-selected: #fd821a;
}

.icon-color-erp {
  --color: rgb(0, 0, 128);
  --background: #fff;
  --box-shadow:none;
  --color-selected: #fd821a;
}

.icon-color-erp2 {
  --color: rgb(0, 0, 128);
  --background: #fff;
  --box-shadow:none;
  --color-selected: rgb(0, 0, 128);
}

.erp-color {
  --ion-color-base: rgb(0, 0, 128) ;
  color: rgb(0, 0, 128);
}

.border-color {
  border-color: rgb(0, 0, 128) !important;
}`, "",{"version":3,"sources":["webpack://./src/app/menu/marcador/marcador.component.scss"],"names":[],"mappings":"AAAA;EACI,+BAAA;AACJ;;AAEA;EACE,kBAAA;EACA,kBAAA;EACA,OAAA;EACA,QAAA;EACA,QAAA;EACA,2BAAA;AACF;;AAEA;EACE,eAAA;EACA,iBAAA;AACF;;AAEA;EACE,eAAA;EACA,iBAAA;EACA,cAAA;EACA,SAAA;AACF;;AAEA;EACE,qBAAA;AACF;;AAEA;EACE,yBAAA;AACF;;AAIA;EACE,eAAA;EACA,SAAA;EACA,QAAA;AADF;;AAKA;EACE,YAAA;EACA,kBAAA;EACA,8HAAA;AAFF;;AAWA;EAEE,iBAAA;EACA,uCAAA;EACA,mBAAA;EACA,iBAAA;EACA,WAAA;EACA,oBAAA;EACA,kBAAA;AATF;;AAaA;EACE,yBAAA;AAVF;;AAaA;EACE,2BAAA;EACA,oBAAA;EACA,iCAAA;AAVF;;AAaA;EACE,oBAAA;AAVF;;AAYA;EACE,2BAAA;EACA,oBAAA;EACA,iCAAA;AATF;;AAYA;EACE,oBAAA;AATF;;AAWA;EACE,2BAAA;EACA,oBAAA;EACA,iCAAA;AARF;;AAUA;EACE,oBAAA;AAPF;;AAUA;EACE,2BAAA;EACA,oBAAA;AAPF;;AASA;EACE,oBAAA;AANF;;AASA;EACE,mBAAA;EACA,iBAAA;AANF;;AAUA;EACE,eAAA;AAPF;;AAUA;EACE,uBAAA;EACA,oCAAA;EACA,yBAAA;AAPF;;AAcA;EACE,uBAAA;EACA,kBAAA;EACA,iBAAA;EACA,yBAAA;AAXF;;AAcA;EACE,uBAAA;EACA,kBAAA;EACA,iBAAA;EACA,gCAAA;AAXF;;AAcA;EACE,iCAAA;EACA,qBAAA;AAXF;;AAaA;EACE,uCAAA;AAVF","sourcesContent":["ion-menu-button {\r\n    color: var(--ion-color-primary);\r\n  }\r\n\r\n#container {\r\n  text-align: center;\r\n  position: absolute;\r\n  left: 0;\r\n  right: 0;\r\n  top: 50%;\r\n  transform: translateY(-50%);\r\n}\r\n\r\n#container strong {\r\n  font-size: 20px;\r\n  line-height: 26px;\r\n}\r\n\r\n#container p {\r\n  font-size: 16px;\r\n  line-height: 22px;\r\n  color: #8c8c8c;\r\n  margin: 0;\r\n}\r\n\r\n#container a {\r\n  text-decoration: none;\r\n}\r\n\r\n.custom-bg-primary{\r\n  background-color:#5260ff;\r\n}\r\n\r\n\r\n\r\n.fs-badge{\r\n  font-size: 11px;\r\n  left: 89%;\r\n  top: 1px;\r\n}\r\n\r\n\r\n.tab-bar-custom{\r\n  height: 45px;\r\n  margin-bottom: 0px;  \r\n  --border: 2.5px solid var(--ion-tab-bar-border-color, var(--ion-border-color, var(--ion-color-step-150, rgba(0, 0, 0, 0.07))));;\r\n}\r\n\r\n\r\n.erp-sidebar{\r\n  // background-color: #6c757d;\r\n}\r\n\r\n\r\n.button-erp{\r\n  // --background : #6c757d;\r\n  --box-shadow:none;\r\n  --ion-color-base:transparent !important;\r\n  --border-style:none;\r\n  --box-shadow:none;\r\n  margin: 0px;\r\n  --padding-start: 0px;\r\n  --padding-end: 0px;\r\n}\r\n\r\n\r\n.bg-tertiary{\r\n  background-color: #6a64ff;\r\n}\r\n\r\n.bg-1{\r\n  --color: rgb(255, 255, 255);\r\n  --background :#6a64ff;\r\n  --color-selected:rgb(45, 23, 23) ;\r\n}\r\n\r\n.bg-1.tab-selected{\r\n  --background :#7d78fb;\r\n}\r\n.bg-2{\r\n  --color: rgb(255, 255, 255);\r\n  --background:#0dcaf0;\r\n  --color-selected:rgb(45, 23, 23) ;\r\n\r\n}\r\n.bg-2.tab-selected{\r\n  --background :#50dcf8;\r\n}\r\n.bg-3{\r\n  --color: rgb(255, 255, 255);\r\n  --background:#198754;\r\n  --color-selected:rgb(45, 23, 23) ;\r\n}\r\n.bg-3.tab-selected{\r\n  --background :#439770;\r\n}\r\n\r\n.bg-4{\r\n  --color: rgb(255, 255, 255);\r\n  --background:#0d6efd;\r\n}\r\n.bg-4.tab-selected{\r\n  --background :#408cff;\r\n}\r\n\r\n.menu{\r\n  --padding-start:1px;\r\n  --padding-end:1px;\r\n}\r\n\r\n\r\n.icon-custom{\r\n  font-size: 25px;\r\n}\r\n\r\n.text-custom{\r\n  --color: rgb(0, 0, 128);\r\n  --ion-text-color-rgb: rgb(0, 0, 128);\r\n  --color-selected: #fd821a;\r\n}\r\n\r\n.text-custom.tab-selected{\r\n  // font-weight: 500;\r\n}\r\n\r\n.icon-color-erp{\r\n  --color: rgb(0, 0, 128);\r\n  --background : #fff;\r\n  --box-shadow:none;\r\n  --color-selected: #fd821a;\r\n}\r\n\r\n.icon-color-erp2{\r\n  --color: rgb(0, 0, 128);\r\n  --background : #fff;\r\n  --box-shadow:none;\r\n  --color-selected: rgb(0, 0, 128);\r\n}\r\n\r\n.erp-color{\r\n  --ion-color-base: rgb(0, 0, 128) ;\r\n  color: rgb(0, 0, 128) ;\r\n}\r\n.border-color{\r\n  border-color: rgb(0, 0, 128)!important;\r\n}\r\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 37954:
/*!******************************************************************************!*\
  !*** ./src/app/submenu/planilla/marcador/marcador.component.scss?ngResource ***!
  \******************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.ws {
  white-space: pre-line;
}

.app-label {
  color: #fd821a;
  padding: 0px 7px;
  font-size: 13px;
  font-weight: 300;
  position: relative;
  z-index: 2;
}

ion-label + ion-select.app-select {
  margin-top: -20px;
  position: unset;
  padding-top: 15px !important;
  position: relative;
  z-index: 1;
}

.app-select {
  color: black;
  border-top: none !important;
  border-right: none !important;
  border-left: none !important;
  border-bottom: 1px solid #9f9f9f !important;
  background: #edeef0;
  border-radius: 5px;
  transition: 150ms color ease-in-out;
}

.app-select:hover {
  border-color: #fd821a !important;
}

ion-modal.open-modal-fecha {
  --height: 47%;
  --width: 80%;
  --border-radius: 16px;
  --box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}

.app-span {
  background: #edeef0;
  border-top: none;
  border-right: none;
  border-left: none;
  border-bottom: 1px solid #a1a1a1;
  color: #b9b6b6;
  padding-right: 0px;
  padding-left: 17px;
}

.app-input-date {
  padding: 0px;
  text-align: end;
  background: #edeef0;
  border-left: none;
  border-top: none;
  border-right: none;
  border-bottom: 1px solid #a1a1a1;
  padding-right: 10px;
}

.app-input-date[type=date]::-webkit-calendar-picker-indicator {
  display: none !important;
}

.app-input-text {
  text-align: end;
  background: #edeef0;
  border-left: none;
  border-top: none;
  border-right: none;
  border-bottom: 1px solid #a1a1a1;
  padding-right: 10px;
}

ion-modal.open-modal-moneda {
  --height: 35%;
  --width: 65%;
  --border-radius: 16px;
  --box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}

ion-modal.open-modal-tipoCambio {
  --height: 35%;
  --width: 65%;
  --border-radius: 16px;
  --box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}

ion-item {
  --min-height: 35px;
}

ion-item ion-label {
  margin: 0px;
}

ion-item ion-radio {
  margin: auto;
}

.titulo-produ {
  color: rgb(98, 98, 98);
  background-color: rgba(216, 216, 216, 0.672);
}

ion-thumbnail {
  width: 200px;
  height: 200px;
  margin-right: auto;
  margin-left: auto;
}

.carta {
  box-shadow: rgba(0, 0, 0, 0.2) 0px 6px 1px -2px, rgba(0, 0, 0, 0.14) -2px -1px 2px 0px;
  border: 1px solid #cccccc;
}

.btn-borrar {
  --padding-start:0px;
  --padding-end:0px;
  --padding-top:0px;
  --padding-bottom:0px;
}

.color-border {
  border-color: grey !important;
  border-radius: 20px;
}

ion-button.custom-button {
  --border-color:transparent	;
  --padding-bottom:0px;
  --padding-top:0px;
  --padding-start:0px;
  --padding-end:0px;
  --border-style:none;
  --box-shadow:0;
  font-size: 15px;
  --background: white;
  --color:black;
}

ion-input.custom-input {
  --padding-bottom:0px;
  --padding-top:0px;
  text-align: center;
  --border-style:none;
  font-size: 17px;
  --padding-start:0px;
}`, "",{"version":3,"sources":["webpack://./src/app/submenu/planilla/marcador/marcador.component.scss"],"names":[],"mappings":"AAAA;EACI,qBAAA;AACJ;;AAEA;EACI,cAAA;EACA,gBAAA;EACA,eAAA;EACA,gBAAA;EACA,kBAAA;EACA,UAAA;AACJ;;AAEA;EACI,iBAAA;EACA,eAAA;EACA,4BAAA;EACA,kBAAA;EACA,UAAA;AACJ;;AAEA;EACI,YAAA;EACA,2BAAA;EACA,6BAAA;EACA,4BAAA;EACA,2CAAA;EACA,mBAAA;EACA,kBAAA;EACA,mCAAA;AACJ;;AAEA;EACI,gCAAA;AACJ;;AAEA;EACI,aAAA;EACA,YAAA;EACA,qBAAA;EACA,gFAAA;AACJ;;AAEA;EACI,mBAAA;EACA,gBAAA;EACA,kBAAA;EACA,iBAAA;EACA,gCAAA;EACA,cAAA;EACA,kBAAA;EACA,kBAAA;AACJ;;AAEA;EACI,YAAA;EACA,eAAA;EACA,mBAAA;EACA,iBAAA;EACA,gBAAA;EACA,kBAAA;EACA,gCAAA;EACA,mBAAA;AACJ;;AAEA;EACI,wBAAA;AACJ;;AAEA;EACI,eAAA;EACA,mBAAA;EACA,iBAAA;EACA,gBAAA;EACA,kBAAA;EACA,gCAAA;EACA,mBAAA;AACJ;;AAEA;EACI,aAAA;EACA,YAAA;EACA,qBAAA;EACA,gFAAA;AACJ;;AAEA;EACI,aAAA;EACA,YAAA;EACA,qBAAA;EACA,gFAAA;AACJ;;AAGA;EACI,kBAAA;AAAJ;;AAGA;EACI,WAAA;AAAJ;;AAGA;EACI,YAAA;AAAJ;;AAGA;EACI,sBAAA;EACA,4CAAA;AAAJ;;AAGA;EAGI,YAAA;EACA,aAAA;EACA,kBAAA;EACA,iBAAA;AAFJ;;AAKA;EACI,sFAAA;EAEA,yBAAA;AAHJ;;AAME;EACE,mBAAA;EACA,iBAAA;EACA,iBAAA;EACA,oBAAA;AAHJ;;AAMA;EACI,6BAAA;EACA,mBAAA;AAHJ;;AAOA;EAEI,2BAAA;EACF,oBAAA;EACA,iBAAA;EACA,mBAAA;EACA,iBAAA;EACA,mBAAA;EACA,cAAA;EACA,eAAA;EACA,mBAAA;EACA,aAAA;AALF;;AAQE;EACE,oBAAA;EACA,iBAAA;EACA,kBAAA;EACA,mBAAA;EACA,eAAA;EACA,mBAAA;AALJ","sourcesContent":[".ws {\r\n    white-space: pre-line;\r\n}\r\n\r\n.app-label{\r\n    color: #fd821a;\r\n    padding: 0px 7px;\r\n    font-size: 13px;\r\n    font-weight: 300;\r\n    position: relative;\r\n    z-index: 2;\r\n}\r\n\r\nion-label + ion-select.app-select{\r\n    margin-top: -20px;\r\n    position: unset;\r\n    padding-top: 15px !important;\r\n    position: relative;\r\n    z-index: 1;\r\n}\r\n\r\n.app-select {\r\n    color: black;\r\n    border-top: none !important;\r\n    border-right: none !important;\r\n    border-left: none !important;\r\n    border-bottom: 1px solid #9f9f9f !important;\r\n    background: #edeef0;\r\n    border-radius: 5px;\r\n    transition: 150ms color ease-in-out;\r\n}\r\n\r\n.app-select:hover{\r\n    border-color: #fd821a !important;\r\n}\r\n\r\nion-modal.open-modal-fecha {\r\n    --height: 47%;\r\n    --width: 80%;\r\n    --border-radius: 16px;\r\n    --box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);\r\n}\r\n\r\n.app-span {\r\n    background: #edeef0;\r\n    border-top: none;\r\n    border-right: none;\r\n    border-left: none;\r\n    border-bottom: 1px solid #a1a1a1;\r\n    color: #b9b6b6;\r\n    padding-right: 0px;\r\n    padding-left: 17px;\r\n}\r\n\r\n.app-input-date {\r\n    padding: 0px;\r\n    text-align: end;\r\n    background: #edeef0;\r\n    border-left: none;\r\n    border-top: none;\r\n    border-right: none;\r\n    border-bottom: 1px solid #a1a1a1;\r\n    padding-right: 10px;\r\n}\r\n\r\n.app-input-date[type=date]::-webkit-calendar-picker-indicator {\r\n    display: none !important;\r\n}\r\n\r\n.app-input-text {\r\n    text-align: end;\r\n    background: #edeef0;\r\n    border-left: none;\r\n    border-top: none;\r\n    border-right: none;\r\n    border-bottom: 1px solid #a1a1a1;\r\n    padding-right: 10px;\r\n}\r\n\r\nion-modal.open-modal-moneda {\r\n    --height: 35%;\r\n    --width: 65%;\r\n    --border-radius: 16px;\r\n    --box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);\r\n}\r\n\r\nion-modal.open-modal-tipoCambio {\r\n    --height: 35%;\r\n    --width: 65%;\r\n    --border-radius: 16px;\r\n    --box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);\r\n}\r\n\r\n\r\nion-item{\r\n    --min-height: 35px;\r\n}\r\n\r\nion-item ion-label {\r\n    margin: 0px;\r\n}\r\n\r\nion-item ion-radio{\r\n    margin: auto;\r\n}\r\n\r\n.titulo-produ{\r\n    color: rgb(98, 98, 98);\r\n    background-color: rgba(216, 216, 216, 0.672);\r\n }\r\n\r\nion-thumbnail {\r\n    // --size: 140px;\r\n    // --border-radius: 14px;\r\n    width: 200px;\r\n    height: 200px;\r\n    margin-right: auto;\r\n    margin-left: auto;\r\n}\r\n\r\n.carta{\r\n    box-shadow: rgb(0 0 0 / 20%) 0px 6px 1px -2px, \r\n                rgb(0 0 0 / 14%) -2px -1px 2px 0px;\r\n    border: 1px solid #cccccc;\r\n  }\r\n\r\n  .btn-borrar{\r\n    --padding-start:0px;\r\n    --padding-end:0px;\r\n    --padding-top:0px;\r\n    --padding-bottom:0px;\r\n}\r\n\r\n.color-border{\r\n    border-color: grey !important;\r\n    border-radius: 20px;\r\n}\r\n\r\n\r\nion-button.custom-button{\r\n    // --border-radius:\t50%;\r\n    --border-color:transparent\t;\r\n  --padding-bottom\t:0px;\r\n  --padding-top\t:0px;\r\n  --padding-start\t:0px;\r\n  --padding-end\t:0px;\r\n  --border-style\t:none;\r\n  --box-shadow:0;\r\n  font-size: 15px;\r\n  --background: white;\r\n  --color :black;\r\n  }\r\n\r\n  ion-input.custom-input{\r\n    --padding-bottom:0px;\r\n    --padding-top:0px;\r\n    text-align: center;\r\n    --border-style\t:none;\r\n    font-size: 17px;\r\n    --padding-start:0px;\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 34353:
/*!******************************************************************!*\
  !*** ./src/app/menu/marcador/marcador.component.html?ngResource ***!
  \******************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-content>\r\n</ion-content>\r\n\r\n<ion-tabs id=\"main-content\">\r\n \r\n</ion-tabs>\r\n\r\n";

/***/ }),

/***/ 28570:
/*!******************************************************************************!*\
  !*** ./src/app/submenu/planilla/marcador/marcador.component.html?ngResource ***!
  \******************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<style>\r\n    .card_containter{\r\n        font-family: 'Courier New', Courier, monospace!important;\r\n    }\r\n    #leafletMap {\r\n        height: 100%;\r\n    }\r\n    .icon_bottom {\r\n        position: fixed;\r\n        left: 0;\r\n        bottom: 10px;\r\n        right: 0;\r\n    }\r\n\r\n    .check-container {\r\n        width: 6.25rem;\r\n        height: 6.25rem;\r\n        display: flex;\r\n        flex-flow: column;\r\n        align-items: center;\r\n        justify-content: space-between;\r\n    }\r\n\r\n    .check-container .check-background {\r\n        width: 100%;\r\n        height: calc(100% - 1.25rem);\r\n        background: linear-gradient(to bottom right, #5de593, #41d67c);\r\n        box-shadow: 0px 0px 0px 65px rgba(255, 255, 255, 0.25) inset, 0px 0px 0px 65px rgba(255, 255, 255, 0.25) inset;\r\n        transform: scale(0.84);\r\n        border-radius: 50%;\r\n        animation: animateContainer 0.75s ease-out forwards 0.75s;\r\n        display: flex;\r\n        align-items: center;\r\n        justify-content: center;\r\n        opacity: 0;\r\n    }\r\n        \r\n    .check-container .check-background svg {\r\n        width: 65%;\r\n        transform: translateY(0.25rem);\r\n        stroke-dasharray: 80;\r\n        stroke-dashoffset: 80;\r\n        animation: animateCheck 0.35s forwards 1.25s ease-out;\r\n    }\r\n    .check-container .check-shadow {\r\n        bottom: calc(-15% - 5px);\r\n        left: 0;\r\n        border-radius: 50%;\r\n        background: radial-gradient(closest-side, #49da83, transparent);\r\n        animation: animateShadow 0.75s ease-out forwards 0.75s;\r\n    }\r\n\r\n    .container_asistencia {\r\n        animation: animateShadow 0.75s ease-out forwards 0.75s;\r\n    }\r\n\r\n    @keyframes animateContainer {\r\n        0% {\r\n            opacity: 0;\r\n            transform: scale(0);\r\n            box-shadow: 0px 0px 0px 65px rgba(255, 255, 255, 0.25) inset, 0px 0px 0px 65px rgba(255, 255, 255, 0.25) inset;\r\n        }\r\n        25% {\r\n            opacity: 1;\r\n            transform: scale(0.9);\r\n            box-shadow: 0px 0px 0px 65px rgba(255, 255, 255, 0.25) inset, 0px 0px 0px 65px rgba(255, 255, 255, 0.25) inset;\r\n        }\r\n        43.75% {\r\n            transform: scale(1.15);\r\n            box-shadow: 0px 0px 0px 43.334px rgba(255, 255, 255, 0.25) inset, 0px 0px 0px 65px rgba(255, 255, 255, 0.25) inset;\r\n        }\r\n        62.5% {\r\n            transform: scale(1);\r\n            box-shadow: 0px 0px 0px 0px rgba(255, 255, 255, 0.25) inset, 0px 0px 0px 21.667px rgba(255, 255, 255, 0.25) inset;\r\n        }\r\n        81.25% {\r\n            box-shadow: 0px 0px 0px 0px rgba(255, 255, 255, 0.25) inset, 0px 0px 0px 0px rgba(255, 255, 255, 0.25) inset;\r\n        }\r\n        100% {\r\n            opacity: 1;\r\n            box-shadow: 0px 0px 0px 0px rgba(255, 255, 255, 0.25) inset, 0px 0px 0px 0px rgba(255, 255, 255, 0.25) inset;\r\n        }\r\n    }\r\n    @keyframes animateCheck {\r\n        from {\r\n            stroke-dashoffset: 80;\r\n        }\r\n        to {\r\n            stroke-dashoffset: 0;\r\n        }\r\n    }\r\n    @keyframes animateShadow {\r\n        0% {\r\n            opacity: 0;\r\n            width: 100%;\r\n            height: 15%;\r\n        }\r\n        25% {\r\n            opacity: 0.25;\r\n        }\r\n        43.75% {\r\n            width: 40%;\r\n            height: 7%;\r\n            opacity: 0.35;\r\n        }\r\n        100% {\r\n            width: 85%;\r\n            height: 15%;\r\n            opacity: 0.25;\r\n        }\r\n    }\r\n</style>\r\n\r\n<ion-content>\r\n    <ion-card-header class=\"p-2 card_containter\" [hidden]=ishidden>\r\n        <form [formGroup]=\"formMarcador\" class=\"mx-4 px-4 \">\r\n            <div class=\"row\">\r\n                <div class=\"col-12 text-center pb-2\">\r\n                    <ion-label class=\"textos\" style=\"color: #596066; font-weight: bolder;\" id =\"persona_nombre\" >REGISTRO DE ASISTENCIA</ion-label>\r\n                </div>\r\n            </div>\r\n            \r\n            <div class=\"row pt-3\" style=\"align-items: center\">\r\n                <div class=\"col-lg-5 col-sm-5 col-4\" style=\"text-align: right\">\r\n                    <ion-label class=\"textos\" style=\"color: #2385ee; font-weight: bolder; \" >DNI</ion-label>\r\n                </div>\r\n                <div class=\"col-lg-2 col-sm-4 col-5 text-center px-0\">\r\n                    <input type=\"text\" class=\"form-control form-control-sm text-center\"  #personaCodigoInput formControlName=\"persona_codigo\"  (keydown)=\"onKeyDown_personacodigo($event)\">\r\n                </div>\r\n                <div class=\"col-2\">\r\n                    <ion-button (click)=\"btn_marcarentrada()\">&#10003;</ion-button>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\" style=\"text-align: center\">\r\n                <ion-label class=\"ws ms-auto\" style=\"color: #25406f; font-size: 0.8rem;\" > {{fecha_hora}} </ion-label>\r\n            </div>\r\n\r\n            \r\n            <div class=\"border-top my-2\"></div>\r\n\r\n\r\n            <div #div_asistencia  [hidden]=div_marcadorasistencia >\r\n                <div class=\"row\" style=\"justify-content: center\">\r\n                    <div class=\"col-sm-4 col-4 pt-3 text-center\" >\r\n                        <img src=\"https://erp-systemssoft.com/img/no-image.png\" class=\"border border-success rounded-circle rounded \">\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-12 text-center pt-3\">\r\n                    <ion-label class=\"textos\" style=\"color: #2385ee; font-weight: bolder;\" id =\"persona_nombre\" >Nombres y Apellidos</ion-label>\r\n                </div>\r\n                <div class=\"col-12 text-center py-0 my-0\">\r\n                    <ion-label class=\"iconos text-dark \" style=\"font-weight: bolder;\" id =\"persona_documento\"></ion-label>\r\n                </div>\r\n                <div class=\"col-12 text-center pt-2\" >\r\n                    <ion-label class=\"py-0 my-0 ws ms-auto\" style=\"color: #1bab0e; font-weight: bolder; font-size: 1.2rem;\" >&#x2713; {{hora_marcador}}</ion-label>\r\n                </div>\r\n                <div class=\"col-12 text-center\" >\r\n                    <ion-label class=\"py-0 my-0 ws ms-auto\" style=\"color: #1bab0e; font-weight: bolder; font-size: 1.1rem;\" >{{fecha_marcador}}</ion-label>\r\n                </div>\r\n\r\n                <div class=\"row justify-content-md-center\" style=\"justify-content: center\"  >\r\n                    <div class=\"check-container\" >\r\n                        <div class=\"check-background\">\r\n                            <svg viewBox=\"0 0 65 51\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\r\n                                <path d=\"M7 25L27.3077 44L58.5 7\" stroke=\"white\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>\r\n                            </svg>\r\n                        </div>\r\n                        <div class=\"check-shadow\"></div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n\r\n        </form>        \r\n    </ion-card-header>\r\n    <ion-card-header class=\"p-2\" [hidden]=!ishidden>\r\n        <form [formGroup]=\"formMarcador\" >\r\n            <ion-card-content class=\"custom-border-top border-success my-0 py-2\">\r\n                <ion-card-title class=\"titulos-grande\">Este módulo esta en desarrollo</ion-card-title>\r\n            </ion-card-content>\r\n        </form>        \r\n    </ion-card-header>\r\n</ion-content>";

/***/ })

}]);
//# sourceMappingURL=src_app_menu_marcador_marcador_module_ts.js.map