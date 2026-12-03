(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["guides-exercises-golden-flower-golden-flower-module"],{

/***/ "/079":
/*!************************************************************************!*\
  !*** ./src/app/guides/exercises/golden-flower/exercises.module.ts ***!
  \************************************************************************/
/*! exports provided: ExercisesModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GoldenFlowerModule", function() { return GoldenFlowerModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "mrSG");
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @ionic/angular */ "TEn/");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "3Pt+");
/* harmony import */ var _golden_flower_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./golden-flower.component */ "6mqN");
/* harmony import */ var _shared_components_footer_footer_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../shared/components/footer/footer.component */ "aF9I");







let GoldenFlowerModule = class GoldenFlowerModule {
};
GoldenFlowerModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["NgModule"])({
        imports: [
            _ionic_angular__WEBPACK_IMPORTED_MODULE_1__["IonicModule"],
            _angular_common__WEBPACK_IMPORTED_MODULE_3__["CommonModule"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"],
        ],
        declarations: [_golden_flower_component__WEBPACK_IMPORTED_MODULE_5__["GoldenFlowerComponent"], _shared_components_footer_footer_component__WEBPACK_IMPORTED_MODULE_6__["FooterComponent"]]
    })
], GoldenFlowerModule);



/***/ }),

/***/ "AYYD":
/*!****************************************************************!*\
  !*** ./src/app/shared/components/footer/footer.component.scss ***!
  \****************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".footer {\n  display: flex;\n  flex-direction: row;\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n}\n\n.button {\n  width: 100%;\n  height: 60px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.one {\n  background: #efefef center no-repeat url('first.svg');\n  background-size: 20%;\n}\n\n.two {\n  background: #efefef center no-repeat url('second.svg');\n  background-size: 20%;\n}\n\n.three {\n  background: #efefef center no-repeat url('third.svg');\n  background-size: 20%;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uL2Zvb3Rlci5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLGVBQUE7RUFDQSxTQUFBO0VBQ0EsT0FBQTtFQUNBLFdBQUE7QUFDRjs7QUFFQTtFQUNFLFdBQUE7RUFDQSxZQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7QUFDRjs7QUFDQTtFQUNFLHFEQUFBO0VBQ0Esb0JBQUE7QUFFRjs7QUFDQTtFQUNFLHNEQUFBO0VBQ0Esb0JBQUE7QUFFRjs7QUFDQTtFQUNFLHFEQUFBO0VBQ0Esb0JBQUE7QUFFRiIsImZpbGUiOiJmb290ZXIuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuZm9vdGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgcG9zaXRpb246IGZpeGVkO1xuICBib3R0b206IDA7XG4gIGxlZnQ6IDA7XG4gIHdpZHRoOiAxMDAlO1xufVxuXG4uYnV0dG9uIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogNjBweDtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG59XG4ub25lIHtcbiAgYmFja2dyb3VuZDogI2VmZWZlZiBjZW50ZXIgbm8tcmVwZWF0IHVybCguLi8uLi8uLi8uLi9hc3NldHMvZmlyc3Quc3ZnKTtcbiAgYmFja2dyb3VuZC1zaXplOiAyMCU7XG59XG5cbi50d28ge1xuICBiYWNrZ3JvdW5kOiAjZWZlZmVmIGNlbnRlciBuby1yZXBlYXQgdXJsKC4uLy4uLy4uLy4uL2Fzc2V0cy9zZWNvbmQuc3ZnKTtcbiAgYmFja2dyb3VuZC1zaXplOiAyMCU7XG59XG5cbi50aHJlZSB7XG4gIGJhY2tncm91bmQ6ICNlZmVmZWYgY2VudGVyIG5vLXJlcGVhdCB1cmwoLi4vLi4vLi4vLi4vYXNzZXRzL3RoaXJkLnN2Zyk7XG4gIGJhY2tncm91bmQtc2l6ZTogMjAlO1xufVxuIl19 */");

/***/ }),

/***/ "OPFr":
/*!******************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/shared/components/footer/footer.component.html ***!
  \******************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"footer\">\n  <div class=\"button one\" (click)=\"goto('tabs/tab2')\"></div>\n  <div class=\"button two\" (click)=\"goto('tabs/tab3')\"></div>\n  <div class=\"button three\" (click)=\"goto('tabs/tab4')\"></div>\n</div>\n");

/***/ }),

/***/ "aF9I":
/*!**************************************************************!*\
  !*** ./src/app/shared/components/footer/footer.component.ts ***!
  \**************************************************************/
/*! exports provided: FooterComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FooterComponent", function() { return FooterComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "mrSG");
/* harmony import */ var _raw_loader_footer_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! raw-loader!./footer.component.html */ "OPFr");
/* harmony import */ var _footer_component_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./footer.component.scss */ "AYYD");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ "tyNb");





let FooterComponent = class FooterComponent {
    constructor(router) {
        this.router = router;
    }
    ngOnInit() { }
    goto(link) {
        this.router.navigate([link]);
    }
};
FooterComponent.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_4__["Router"] }
];
FooterComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-footer',
        template: _raw_loader_footer_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_footer_component_scss__WEBPACK_IMPORTED_MODULE_2__["default"]]
    })
], FooterComponent);



/***/ })

}]);
//# sourceMappingURL=guides-exercises-golden-flower-golden-flower-module.js.map
