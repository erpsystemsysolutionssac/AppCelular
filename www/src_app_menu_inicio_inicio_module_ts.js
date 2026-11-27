(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_menu_inicio_inicio_module_ts"],{

/***/ 88892:
/*!******************************************************!*\
  !*** ./src/app/menu/inicio/inicio-routing.module.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InicioRoutingModule: () => (/* binding */ InicioRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _inicio_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./inicio.component */ 57418);




const routes = [{
  path: '',
  component: _inicio_component__WEBPACK_IMPORTED_MODULE_0__.InicioComponent
}];
let InicioRoutingModule = class InicioRoutingModule {};
InicioRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], InicioRoutingModule);


/***/ }),

/***/ 57418:
/*!*************************************************!*\
  !*** ./src/app/menu/inicio/inicio.component.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InicioComponent: () => (/* binding */ InicioComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _inicio_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./inicio.component.html?ngResource */ 65590);
/* harmony import */ var _inicio_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./inicio.component.scss?ngResource */ 13654);
/* harmony import */ var _inicio_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_inicio_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_app_service_login_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/service/login.service */ 70418);
/* harmony import */ var src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/service/tools.service */ 47560);







let InicioComponent = class InicioComponent {
  constructor(loginService, router, toolsService) {
    this.loginService = loginService;
    this.router = router;
    this.toolsService = toolsService;
  }
  ngOnInit() {}
  irModulo(modulo, acceso) {
    if (!this.isAcceso(acceso)) {
      this.toolsService.mostrarAlerta('No tiene el permiso activo', 'warning');
      return;
    }
    this.loginService.updateModulo(modulo);
    this.router.navigate(['/' + modulo]);
  }
  isAcceso(modulo) {
    const permisos = this.loginService.permisosUsu;
    let resp = permisos.find(p => p.modulo == modulo);
    if (resp) {
      return resp.acceso == 'S';
    }
    return false;
  }
  static {
    this.ctorParameters = () => [{
      type: src_app_service_login_service__WEBPACK_IMPORTED_MODULE_2__.LoginService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.Router
    }, {
      type: src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_3__.ToolsService
    }];
  }
};
InicioComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
  selector: 'app-inicio',
  template: _inicio_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_inicio_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], InicioComponent);


/***/ }),

/***/ 53853:
/*!**********************************************!*\
  !*** ./src/app/menu/inicio/inicio.module.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InicioModule: () => (/* binding */ InicioModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _inicio_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./inicio-routing.module */ 88892);
/* harmony import */ var _inicio_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./inicio.component */ 57418);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var src_app_layout_header_header_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/layout/header/header.module */ 45046);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 95072);








let InicioModule = class InicioModule {};
InicioModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  declarations: [_inicio_component__WEBPACK_IMPORTED_MODULE_1__.InicioComponent],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _inicio_routing_module__WEBPACK_IMPORTED_MODULE_0__.InicioRoutingModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule, src_app_layout_header_header_module__WEBPACK_IMPORTED_MODULE_2__.HeaderModule, _angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule]
})], InicioModule);


/***/ }),

/***/ 13654:
/*!**************************************************************!*\
  !*** ./src/app/menu/inicio/inicio.component.scss?ngResource ***!
  \**************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
/* =========================================================
   CONTENEDOR PRINCIPAL
========================================================= */
.menu-content {
  --background: #f5f7fb;
}

.menu-container {
  width: 100%;
  max-width: 1250px;
  margin: 0 auto;
  padding: 25px 25px 40px;
}

/* =========================================================
   SECCIÓN DEL MÓDULO
========================================================= */
.module-section {
  margin-bottom: 30px;
}

/* =========================================================
   TÍTULO DEL MÓDULO
========================================================= */
.module-title {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 15px;
}

.module-title h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
}

.module-title span {
  display: block;
  margin-top: 0px;
  font-size: 13px;
  color: #8a94a6;
}

/* =========================================================
   ICONO DEL TÍTULO
========================================================= */
.module-title-icon {
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  font-size: 23px;
}

.module-title-icon.ventas {
  color: #2563eb;
  background: #e8f0ff;
}

.module-title-icon.compras {
  color: #16a34a;
  background: #e9f9ef;
}

.module-title-icon.planilla {
  color: #7c3aed;
  background: #f0eaff;
}

/* =========================================================
   GRID
========================================================= */
.module-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

/* =========================================================
   TARJETA
========================================================= */
.module-card {
  min-height: 82px;
  display: flex;
  align-items: center;
  padding: 14px 16px;
  background: #ffffff;
  border-radius: 15px;
  border: 1px solid #edf0f5;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.04);
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}

/* =========================================================
   HOVER
========================================================= */
.module-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.08);
}

/* =========================================================
   ICONO DE TARJETA
========================================================= */
.card-icon {
  width: 48px;
  height: 48px;
  min-width: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 13px;
  font-size: 24px;
  margin-right: 14px;
}

/* =========================================================
   INFORMACIÓN
========================================================= */
.card-info {
  flex: 1;
  min-width: 0;
}

.card-info h3 {
  margin: 0;
  color: #263238;
  font-size: 16px;
  font-weight: 600;
}

.card-info span {
  display: block;
  margin-top: 0px;
  color: #929aaa;
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* =========================================================
   FLECHA
========================================================= */
.card-arrow {
  font-size: 20px;
  margin-left: 10px;
  color: #b7beca;
  transition: transform 0.2s ease;
}

.module-card:hover .card-arrow {
  transform: translateX(3px);
}

/* =========================================================
   COLORES
========================================================= */
/* Azul */
.module-card.blue .card-icon {
  color: #2563eb;
  background: #eaf1ff;
}

.module-card.blue:hover {
  border-color: #cbdcff;
}

/* Rojo */
.module-card.red .card-icon {
  color: #dc2626;
  background: #ffeded;
}

.module-card.red:hover {
  border-color: #ffd0d0;
}

/* Naranja */
.module-card.orange .card-icon {
  color: #ea580c;
  background: #fff1e8;
}

.module-card.orange:hover {
  border-color: #ffd8bf;
}

/* Celeste */
.module-card.sky .card-icon {
  color: #0284c7;
  background: #e7f7ff;
}

.module-card.sky:hover {
  border-color: #c8edff;
}

/* Verde */
.module-card.green .card-icon {
  color: #16a34a;
  background: #eaf9ef;
}

.module-card.green:hover {
  border-color: #c9efd5;
}

/* Morado */
.module-card.purple .card-icon {
  color: #7c3aed;
  background: #f1ebff;
}

.module-card.purple:hover {
  border-color: #ddd0ff;
}

/* =========================================================
   TABLET
========================================================= */
@media (max-width: 768px) {
  .menu-container {
    padding: 20px 16px 30px;
  }
  .module-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .module-card {
    min-height: 76px;
    padding: 12px;
  }
  .card-icon {
    width: 42px;
    height: 42px;
    min-width: 42px;
    font-size: 21px;
    margin-right: 10px;
  }
  .card-info h3 {
    font-size: 14px;
  }
  .card-info span {
    font-size: 11px;
  }
  .card-arrow {
    font-size: 18px;
  }
}
/* =========================================================
   CELULARES
========================================================= */
@media (max-width: 480px) {
  .menu-container {
    padding: 15px 12px 25px;
  }
  .module-section {
    margin-bottom: 24px;
  }
  .module-title {
    margin-bottom: 11px;
  }
  .module-title-icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    font-size: 20px;
  }
  .module-title h2 {
    font-size: 18px;
  }
  .module-title span {
    font-size: 12px;
  }
  .module-grid {
    gap: 9px;
  }
  .module-card {
    min-height: 72px;
    padding: 10px;
    border-radius: 12px;
  }
  .card-icon {
    width: 38px;
    height: 38px;
    min-width: 38px;
    margin-right: 8px;
    border-radius: 10px;
    font-size: 19px;
  }
  .card-info h3 {
    font-size: 14px;
  }
  .card-info span {
    font-size: 11px;
  }
  .card-arrow {
    display: none;
  }
}
/* =========================================================
   CELULARES MUY PEQUEÑOS
========================================================= */
@media (max-width: 360px) {
  .module-grid {
    grid-template-columns: 1fr;
  }
  .module-card {
    min-height: 70px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/menu/inicio/inicio.component.scss"],"names":[],"mappings":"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","sourcesContent":["/* =========================================================\r\n   CONTENEDOR PRINCIPAL\r\n========================================================= */\r\n\r\n.menu-content {\r\n  --background: #f5f7fb;\r\n}\r\n\r\n.menu-container {\r\n  width: 100%;\r\n  max-width: 1250px;\r\n  margin: 0 auto;\r\n  padding: 25px 25px 40px;\r\n}\r\n\r\n\r\n/* =========================================================\r\n   SECCIÓN DEL MÓDULO\r\n========================================================= */\r\n\r\n.module-section {\r\n  margin-bottom: 30px;\r\n}\r\n\r\n\r\n/* =========================================================\r\n   TÍTULO DEL MÓDULO\r\n========================================================= */\r\n\r\n.module-title {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin-bottom: 15px;\r\n}\r\n\r\n.module-title h2 {\r\n  margin: 0;\r\n  font-size: 20px;\r\n  font-weight: 700;\r\n  color: #1f2937;\r\n}\r\n\r\n.module-title span {\r\n  display: block;\r\n  margin-top: 0px;\r\n  font-size: 13px;\r\n  color: #8a94a6;\r\n}\r\n\r\n\r\n/* =========================================================\r\n   ICONO DEL TÍTULO\r\n========================================================= */\r\n\r\n.module-title-icon {\r\n  width: 45px;\r\n  height: 45px;\r\n\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n\r\n  border-radius: 12px;\r\n\r\n  font-size: 23px;\r\n}\r\n\r\n.module-title-icon.ventas {\r\n  color: #2563eb;\r\n  background: #e8f0ff;\r\n}\r\n\r\n.module-title-icon.compras {\r\n  color: #16a34a;\r\n  background: #e9f9ef;\r\n}\r\n\r\n.module-title-icon.planilla {\r\n  color: #7c3aed;\r\n  background: #f0eaff;\r\n}\r\n\r\n\r\n/* =========================================================\r\n   GRID\r\n========================================================= */\r\n\r\n.module-grid {\r\n  display: grid;\r\n\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n\r\n  gap: 14px;\r\n}\r\n\r\n\r\n/* =========================================================\r\n   TARJETA\r\n========================================================= */\r\n\r\n.module-card {\r\n  min-height: 82px;\r\n\r\n  display: flex;\r\n  align-items: center;\r\n\r\n  padding: 14px 16px;\r\n\r\n  background: #ffffff;\r\n\r\n  border-radius: 15px;\r\n\r\n  border: 1px solid #edf0f5;\r\n\r\n  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.04);\r\n\r\n  cursor: pointer;\r\n\r\n  transition:\r\n    transform 0.18s ease,\r\n    box-shadow 0.18s ease,\r\n    border-color 0.18s ease;\r\n}\r\n\r\n\r\n/* =========================================================\r\n   HOVER\r\n========================================================= */\r\n\r\n.module-card:hover {\r\n  transform: translateY(-2px);\r\n\r\n  box-shadow:\r\n    0 8px 22px rgba(0, 0, 0, 0.08);\r\n}\r\n\r\n\r\n/* =========================================================\r\n   ICONO DE TARJETA\r\n========================================================= */\r\n\r\n.card-icon {\r\n  width: 48px;\r\n  height: 48px;\r\n\r\n  min-width: 48px;\r\n\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n\r\n  border-radius: 13px;\r\n\r\n  font-size: 24px;\r\n\r\n  margin-right: 14px;\r\n}\r\n\r\n\r\n/* =========================================================\r\n   INFORMACIÓN\r\n========================================================= */\r\n\r\n.card-info {\r\n  flex: 1;\r\n  min-width: 0;\r\n}\r\n\r\n.card-info h3 {\r\n  margin: 0;\r\n\r\n  color: #263238;\r\n\r\n  font-size: 16px;\r\n\r\n  font-weight: 600;\r\n}\r\n\r\n.card-info span {\r\n  display: block;\r\n\r\n  margin-top: 0px;\r\n\r\n  color: #929aaa;\r\n\r\n  font-size: 12px;\r\n\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n\r\n/* =========================================================\r\n   FLECHA\r\n========================================================= */\r\n\r\n.card-arrow {\r\n  font-size: 20px;\r\n\r\n  margin-left: 10px;\r\n\r\n  color: #b7beca;\r\n\r\n  transition: transform 0.2s ease;\r\n}\r\n\r\n.module-card:hover .card-arrow {\r\n  transform: translateX(3px);\r\n}\r\n\r\n\r\n/* =========================================================\r\n   COLORES\r\n========================================================= */\r\n\r\n/* Azul */\r\n\r\n.module-card.blue .card-icon {\r\n  color: #2563eb;\r\n  background: #eaf1ff;\r\n}\r\n\r\n.module-card.blue:hover {\r\n  border-color: #cbdcff;\r\n}\r\n\r\n\r\n/* Rojo */\r\n\r\n.module-card.red .card-icon {\r\n  color: #dc2626;\r\n  background: #ffeded;\r\n}\r\n\r\n.module-card.red:hover {\r\n  border-color: #ffd0d0;\r\n}\r\n\r\n\r\n/* Naranja */\r\n\r\n.module-card.orange .card-icon {\r\n  color: #ea580c;\r\n  background: #fff1e8;\r\n}\r\n\r\n.module-card.orange:hover {\r\n  border-color: #ffd8bf;\r\n}\r\n\r\n\r\n/* Celeste */\r\n\r\n.module-card.sky .card-icon {\r\n  color: #0284c7;\r\n  background: #e7f7ff;\r\n}\r\n\r\n.module-card.sky:hover {\r\n  border-color: #c8edff;\r\n}\r\n\r\n\r\n/* Verde */\r\n\r\n.module-card.green .card-icon {\r\n  color: #16a34a;\r\n  background: #eaf9ef;\r\n}\r\n\r\n.module-card.green:hover {\r\n  border-color: #c9efd5;\r\n}\r\n\r\n\r\n/* Morado */\r\n\r\n.module-card.purple .card-icon {\r\n  color: #7c3aed;\r\n  background: #f1ebff;\r\n}\r\n\r\n.module-card.purple:hover {\r\n  border-color: #ddd0ff;\r\n}\r\n\r\n\r\n/* =========================================================\r\n   TABLET\r\n========================================================= */\r\n\r\n@media (max-width: 768px) {\r\n\r\n  .menu-container {\r\n    padding: 20px 16px 30px;\r\n  }\r\n\r\n  .module-grid {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    gap: 10px;\r\n  }\r\n\r\n  .module-card {\r\n    min-height: 76px;\r\n    padding: 12px;\r\n  }\r\n\r\n  .card-icon {\r\n    width: 42px;\r\n    height: 42px;\r\n    min-width: 42px;\r\n    font-size: 21px;\r\n    margin-right: 10px;\r\n  }\r\n\r\n  .card-info h3 {\r\n    font-size: 14px;\r\n  }\r\n\r\n  .card-info span {\r\n    font-size: 11px;\r\n  }\r\n\r\n  .card-arrow {\r\n    font-size: 18px;\r\n  }\r\n}\r\n\r\n\r\n/* =========================================================\r\n   CELULARES\r\n========================================================= */\r\n\r\n@media (max-width: 480px) {\r\n\r\n  .menu-container {\r\n    padding: 15px 12px 25px;\r\n  }\r\n\r\n  .module-section {\r\n    margin-bottom: 24px;\r\n  }\r\n\r\n  .module-title {\r\n    margin-bottom: 11px;\r\n  }\r\n\r\n  .module-title-icon {\r\n    width: 40px;\r\n    height: 40px;\r\n    border-radius: 10px;\r\n    font-size: 20px;\r\n  }\r\n\r\n  .module-title h2 {\r\n    font-size: 18px;\r\n  }\r\n\r\n  .module-title span {\r\n    font-size: 12px;\r\n  }\r\n\r\n  .module-grid {\r\n    gap: 9px;\r\n  }\r\n\r\n  .module-card {\r\n    min-height: 72px;\r\n    padding: 10px;\r\n    border-radius: 12px;\r\n  }\r\n\r\n  .card-icon {\r\n    width: 38px;\r\n    height: 38px;\r\n    min-width: 38px;\r\n\r\n    margin-right: 8px;\r\n\r\n    border-radius: 10px;\r\n\r\n    font-size: 19px;\r\n  }\r\n\r\n  .card-info h3 {\r\n    font-size: 14px;\r\n  }\r\n\r\n  .card-info span {\r\n    font-size: 11px;\r\n  }\r\n\r\n  .card-arrow {\r\n    display: none;\r\n  }\r\n}\r\n\r\n\r\n/* =========================================================\r\n   CELULARES MUY PEQUEÑOS\r\n========================================================= */\r\n\r\n@media (max-width: 360px) {\r\n\r\n  .module-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .module-card {\r\n    min-height: 70px;\r\n  }\r\n\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 65590:
/*!**************************************************************!*\
  !*** ./src/app/menu/inicio/inicio.component.html?ngResource ***!
  \**************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-content [fullscreen]=\"true\" class=\"menu-content\">\r\n\r\n  <div class=\"menu-container\">\r\n\r\n    <!-- ==================== VENTAS ==================== -->\r\n    <section class=\"module-section\">\r\n      <div class=\"module-title\">\r\n        <div class=\"module-title-icon ventas\">\r\n          <ion-icon name=\"cart-outline\"></ion-icon>\r\n        </div>\r\n\r\n        <div>\r\n          <h2>Ventas</h2>\r\n          <span>Gestión comercial</span>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"module-grid\">\r\n        <!-- Pedidos -->\r\n        <div class=\"module-card blue\" (click)=\"irModulo('tomadorPedidos', 'proceso_ventas__sist_pedidos__solicitud_pedidos')\">\r\n          <div class=\"card-icon\">\r\n            <ion-icon name=\"clipboard-outline\"></ion-icon>\r\n          </div>\r\n\r\n          <div class=\"card-info\">\r\n            <h3>Pedidos</h3>\r\n            <span>Registrar pedidos</span>\r\n          </div>\r\n\r\n          <ion-icon class=\"card-arrow\" name=\"chevron-forward-outline\"></ion-icon>\r\n        </div>\r\n\r\n        <!-- Aprobación -->\r\n        <div class=\"module-card blue\" (click)=\"irModulo('tomadorPedidos/aprobacion', 'proceso_ventas__sist_pedidos__aprobacion')\">\r\n          <div class=\"card-icon\">\r\n            <ion-icon name=\"checkmark-done-outline\"></ion-icon>\r\n          </div>\r\n\r\n          <div class=\"card-info\">\r\n            <h3>Aprobación</h3>\r\n            <span>Aprobar pedidos</span>\r\n          </div>\r\n\r\n          <ion-icon class=\"card-arrow\" name=\"chevron-forward-outline\"></ion-icon>\r\n        </div>\r\n\r\n        <!-- Guías -->\r\n        <div class=\"module-card red\" (click)=\"irModulo('guiaRemision', 'proceso_ventas__sist_venta_facturacion__guia_remision')\">\r\n          <div class=\"card-icon\">\r\n            <ion-icon name=\"document-text-outline\"></ion-icon>\r\n          </div>\r\n\r\n          <div class=\"card-info\">\r\n            <h3>Guías de Remisión</h3>\r\n            <span>Gestionar documentos</span>\r\n          </div>\r\n\r\n          <ion-icon class=\"card-arrow\" name=\"chevron-forward-outline\"></ion-icon>\r\n        </div>\r\n\r\n        <!-- Facturación -->\r\n        <div class=\"module-card orange\" (click)=\"irModulo('facturacion', 'proceso_ventas__sist_venta_facturacion__ventas_facturacion')\">\r\n          <div class=\"card-icon\">\r\n            <ion-icon name=\"receipt-outline\"></ion-icon>\r\n          </div>\r\n\r\n          <div class=\"card-info\">\r\n            <h3>Facturación</h3>\r\n            <span>Emitir comprobantes</span>\r\n          </div>\r\n\r\n          <ion-icon class=\"card-arrow\" name=\"chevron-forward-outline\"></ion-icon>\r\n        </div>\r\n\r\n        <!-- Despacho -->\r\n        <div class=\"module-card sky\" (click)=\"irModulo('despacho', 'proceso_ventas__sist_despacho__despacho_consolidados')\">\r\n          <div class=\"card-icon\">\r\n            <ion-icon name=\"car-outline\"></ion-icon>\r\n          </div>\r\n\r\n          <div class=\"card-info\">\r\n            <h3>Despacho</h3>\r\n            <span>Control de despachos</span>\r\n          </div>\r\n\r\n          <ion-icon class=\"card-arrow\" name=\"chevron-forward-outline\"></ion-icon>\r\n        </div>\r\n\r\n        <!-- Aprobación despacho -->\r\n        <div class=\"module-card sky\" (click)=\"irModulo('asistencia', 'proceso_ventas__sist_despacho__despacho_consolidados')\">\r\n          <div class=\"card-icon\">\r\n            <ion-icon name=\"checkmark-done-outline\"></ion-icon>\r\n          </div>\r\n\r\n          <div class=\"card-info\">\r\n            <h3>Aprobación</h3>\r\n            <span>Aprobar despachos</span>\r\n          </div>\r\n\r\n          <ion-icon class=\"card-arrow\" name=\"chevron-forward-outline\"></ion-icon>\r\n        </div>\r\n\r\n        <!-- Tickets -->\r\n        <div class=\"module-card red\" (click)=\"irModulo('tickets', 'proceso_pto_venta__sist_emision_tickets__consumo_tickets')\">\r\n          <div class=\"card-icon\">\r\n            <ion-icon name=\"scan-outline\"></ion-icon>\r\n          </div>\r\n\r\n          <div class=\"card-info\">\r\n            <h3>Atención de Tickets</h3>\r\n            <span>Gestionar solicitudes</span>\r\n          </div>\r\n\r\n          <ion-icon class=\"card-arrow\" name=\"chevron-forward-outline\"></ion-icon>\r\n        </div>\r\n      </div>\r\n    </section>\r\n\r\n    <!-- ==================== COMPRAS ==================== -->\r\n    <section class=\"module-section\">\r\n      <div class=\"module-title\">\r\n        <div class=\"module-title-icon compras\">\r\n          <ion-icon name=\"bag-handle-outline\"></ion-icon>\r\n        </div>\r\n\r\n        <div>\r\n          <h2>Compras</h2>\r\n          <span>Gestión de adquisiciones</span>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"module-grid\">\r\n        <!-- Requerimiento -->\r\n        <div class=\"module-card green\" (click)=\"irModulo('requerimiento', 'proceso_compra__sist_requerimiento__solicitud_compra')\">\r\n          <div class=\"card-icon\">\r\n            <ion-icon name=\"reader-outline\"></ion-icon>\r\n          </div>\r\n\r\n          <div class=\"card-info\">\r\n            <h3>Requerimiento</h3>\r\n            <span>Registrar requerimientos</span>\r\n          </div>\r\n\r\n          <ion-icon class=\"card-arrow\" name=\"chevron-forward-outline\"></ion-icon>\r\n        </div>\r\n\r\n        <!-- Aprobación -->\r\n        <div class=\"module-card green\" (click)=\"irModulo('requerimiento/aprobacion', 'proceso_compra__sist_requerimiento__aprobacion_01')\">\r\n\r\n          <div class=\"card-icon\">\r\n            <ion-icon name=\"checkmark-done-outline\"></ion-icon>\r\n          </div>\r\n\r\n          <div class=\"card-info\">\r\n            <h3>Aprobación</h3>\r\n            <span>Aprobar requerimientos</span>\r\n          </div>\r\n\r\n          <ion-icon class=\"card-arrow\" name=\"chevron-forward-outline\"></ion-icon>\r\n        </div>\r\n      </div>\r\n    </section>\r\n\r\n    <!-- ==================== PLANILLA ==================== -->\r\n    <section class=\"module-section\">\r\n      <div class=\"module-title\">\r\n        <div class=\"module-title-icon planilla\">\r\n          <ion-icon name=\"people-outline\"></ion-icon>\r\n        </div>\r\n\r\n        <div>\r\n          <h2>Planilla</h2>\r\n          <span>Gestión del personal</span>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"module-grid\">\r\n        <!-- Asistencia -->\r\n        <div class=\"module-card purple\" (click)=\"irModulo('asistencia', 'proceso_planillas__sist_planillas')\">\r\n          <div class=\"card-icon\">\r\n            <ion-icon name=\"calendar-outline\"></ion-icon>\r\n          </div>\r\n\r\n          <div class=\"card-info\">\r\n            <h3>Asistencia</h3>\r\n            <span>Control de asistencia</span>\r\n          </div>\r\n\r\n          <ion-icon class=\"card-arrow\" name=\"chevron-forward-outline\"></ion-icon>\r\n        </div>\r\n\r\n        <!-- Marcador -->\r\n        <div class=\"module-card purple\" (click)=\"irModulo('marcador', 'proceso_planillas__sist_planillas')\">\r\n          <div class=\"card-icon\">\r\n            <ion-icon name=\"time-outline\"></ion-icon>\r\n          </div>\r\n\r\n          <div class=\"card-info\">\r\n            <h3>Marcador</h3>\r\n            <span>Control de marcaciones</span>\r\n          </div>\r\n\r\n          <ion-icon class=\"card-arrow\" name=\"chevron-forward-outline\"></ion-icon>\r\n        </div>\r\n      </div>\r\n    </section>\r\n  </div>\r\n\r\n</ion-content>";

/***/ })

}]);
//# sourceMappingURL=src_app_menu_inicio_inicio_module_ts.js.map