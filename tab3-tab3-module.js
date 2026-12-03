(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["tab3-tab3-module"], {

  /***/ "IqiF":
  /*!***********************************!*\
    !*** ./src/app/tab4/tab4.page.ts ***!
    \***********************************/
  /*! exports provided: Tab4Page */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */
    __webpack_require__.d(__webpack_exports__, "Tab3Page", function () {
      return Tab3Page;
    });
    /* harmony import */
    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "mrSG");
    /* harmony import */
    var _raw_loader_tab3_page_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! raw-loader!./tab4.page.html */ "h1hx");
    /* harmony import */
    var _tab3_page_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./tab4.page.scss */ "nRCe");
    /* harmony import */
    var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ "fXoL");


    let Tab3Page = class Tab3Page {
      constructor() {
        this.showExercisesList = false;
        this.exercises = [
          {name: 'Медитация Золотого цветка', url: '/dic/golden-flower'},
          {name: 'Шесть целительных звуков', url: ''}
        ];
      }

      onHeaderClick(header) {
        switch (header) {
          case 'showExercisesList':
            this.showExercisesList = !this.showExercisesList;
            break;
        }
      }
    };
    Tab3Page.ctorParameters = () => [];
    Tab3Page = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
      Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-tab4',
        template: _raw_loader_tab3_page_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_tab3_page_scss__WEBPACK_IMPORTED_MODULE_2__["default"]]
      })
    ], Tab3Page);


    /***/
  }),

  /***/ "OcaV":
  /*!*********************************************!*\
    !*** ./src/app/tab4/tab4-routing.module.ts ***!
    \*********************************************/
  /*! exports provided: Tab3PageRoutingModule */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */
    __webpack_require__.d(__webpack_exports__, "Tab3PageRoutingModule", function () {
      return Tab3PageRoutingModule;
    });
    /* harmony import */
    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "mrSG");
    /* harmony import */
    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
    /* harmony import */
    var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "tyNb");
    /* harmony import */
    var _tab3_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./tab4.page */ "IqiF");


    const routes = [
      {
        path: '',
        component: _tab3_page__WEBPACK_IMPORTED_MODULE_3__["Tab3Page"],
      }
    ];
    let Tab3PageRoutingModule = class Tab3PageRoutingModule {
    };
    Tab3PageRoutingModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
      Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
      })
    ], Tab3PageRoutingModule);


    /***/
  }),

  /***/ "h1hx":
  /*!***************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/tab4/tab4.page.html ***!
    \***************************************************************************/
  /*! exports provided: default */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */
    __webpack_exports__["default"] = ("<!--<ion-header [translucent]=\"true\">-->\n<!--  <ion-toolbar>-->\n<!--    <ion-title>-->\n<!--      Tab 1-->\n<!--    </ion-title>-->\n<!--  </ion-toolbar>-->\n<!--</ion-header>-->\n\n<ion-content [fullscreen]=\"true\">\n\n\n  <div id=\"container\">\n    <strong>Справочники</strong>\n    <p>Explore <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://ionicframework.com/docs/components\">UI\n      Components</a></p>\n    <br>\n    <img class=\"mainIcon\" src=\"../../assets/study.png\" alt=\"\">\n    <br>\n    <br>\n    <div class=\"group\">\n      <div class=\"group-header\" (click)=\"onHeaderClick('showExercisesList')\">\n        <h4><b>Упражнения</b></h4>\n        <ion-icons *ngIf=\"showExercisesList\" name=\"chevron-up-outline\" size=\"small\"></ion-icons>\n        <ion-icons *ngIf=\"!showExercisesList\" name=\"chevron-down-outline\" size=\"small\"></ion-icons>\n      </div>\n      <div *ngIf=\"showExercisesList\">\n        <a *ngFor=\"let e of exercises\" [href]=\"e.url\"><p>{{e.name}}</p></a>\n      </div>\n    </div>\n\n    <div class=\"in-construction\">\n      <div class=\"group\">\n        <div class=\"group-header\" (click)=\"onHeaderClick('showExercisesList')\">\n          <h4>Травы</h4>\n          <ion-icons *ngIf=\"showExercisesList\" name=\"chevron-up-outline\" size=\"small\"></ion-icons>\n          <ion-icons *ngIf=\"!showExercisesList\" name=\"chevron-down-outline\" size=\"small\"></ion-icons>\n        </div>\n\n      </div>\n\n      <div class=\"group\">\n        <div class=\"group-header\" (click)=\"onHeaderClick('showExercisesList')\">\n          <h4>Камни</h4>\n          <ion-icons *ngIf=\"showExercisesList\" name=\"chevron-up-outline\" size=\"small\"></ion-icons>\n          <ion-icons *ngIf=\"!showExercisesList\" name=\"chevron-down-outline\" size=\"small\"></ion-icons>\n        </div>\n\n      </div>\n\n      <div class=\"group\">\n        <div class=\"group-header\" (click)=\"onHeaderClick('showExercisesList')\">\n          <h4>Животные</h4>\n          <ion-icons *ngIf=\"showExercisesList\" name=\"chevron-up-outline\" size=\"small\"></ion-icons>\n          <ion-icons *ngIf=\"!showExercisesList\" name=\"chevron-down-outline\" size=\"small\"></ion-icons>\n        </div>\n\n      </div>\n\n      <div class=\"group\">\n        <div class=\"group-header\" (click)=\"onHeaderClick('showExercisesList')\">\n          <h4>Персонажи</h4>\n          <ion-icons *ngIf=\"showExercisesList\" name=\"chevron-up-outline\" size=\"small\"></ion-icons>\n          <ion-icons *ngIf=\"!showExercisesList\" name=\"chevron-down-outline\" size=\"small\"></ion-icons>\n        </div>\n\n      </div>\n\n      <div class=\"group\">\n        <div class=\"group-header\" (click)=\"onHeaderClick('showExercisesList')\">\n          <h4>Артефакты</h4>\n          <ion-icons *ngIf=\"showExercisesList\" name=\"chevron-up-outline\" size=\"small\"></ion-icons>\n          <ion-icons *ngIf=\"!showExercisesList\" name=\"chevron-down-outline\" size=\"small\"></ion-icons>\n        </div>\n\n      </div>\n    </div>\n\n\n  </div>\n</ion-content>\n");

    /***/
  }),

  /***/ "k+ul":
  /*!*************************************!*\
    !*** ./src/app/tab4/tab4.module.ts ***!
    \*************************************/
  /*! exports provided: Tab3PageModule */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */
    __webpack_require__.d(__webpack_exports__, "Tab3PageModule", function () {
      return Tab3PageModule;
    });
    /* harmony import */
    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "mrSG");
    /* harmony import */
    var _ionic_angular__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @ionic/angular */ "TEn/");
    /* harmony import */
    var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "tyNb");
    /* harmony import */
    var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ "fXoL");
    /* harmony import */
    var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ "ofXK");
    /* harmony import */
    var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ "3Pt+");
    /* harmony import */
    var _tab3_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./tab4.page */ "IqiF");
    /* harmony import */
    var _tab3_routing_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./tab4-routing.module */ "OcaV");


    let Tab3PageModule = class Tab3PageModule {
    };
    Tab3PageModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
      Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["NgModule"])({
        imports: [
          _ionic_angular__WEBPACK_IMPORTED_MODULE_1__["IonicModule"],
          _angular_common__WEBPACK_IMPORTED_MODULE_4__["CommonModule"],
          _angular_forms__WEBPACK_IMPORTED_MODULE_5__["FormsModule"],
          _angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild([{
            path: '',
            component: _tab3_page__WEBPACK_IMPORTED_MODULE_6__["Tab3Page"]
          }]),
          _tab3_routing_module__WEBPACK_IMPORTED_MODULE_7__["Tab3PageRoutingModule"],
        ],
        declarations: [_tab3_page__WEBPACK_IMPORTED_MODULE_6__["Tab3Page"]]
      })
    ], Tab3PageModule);


    /***/
  }),

  /***/ "nRCe":
  /*!*************************************!*\
    !*** ./src/app/tab4/tab4.page.scss ***!
    \*************************************/
  /*! exports provided: default */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */
    __webpack_exports__["default"] = ("@font-face {\n  font-family: \"ChinaCyr\";\n  src: url('chinacyr.ttf');\n}\n.group {\n  text-align: left;\n}\n#container {\n  font-family: \"ChinaCyr\", sans-serif;\n  text-align: center;\n  height: 100%;\n  position: absolute;\n  left: 0;\n  right: 0;\n  color: #525252;\n  padding: 30px 20px;\n  font-size: 30px;\n  line-height: 26px;\n}\n.group-header {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  cursor: pointer;\n}\n.mainIcon {\n  border-radius: 50%;\n  width: 250px;\n  height: 250px;\n  border: 1px solid #a1897a;\n}\n.in-construction {\n  pointer-events: none;\n  color: #cdcdcd;\n}\n#container p {\n  font-size: 16px;\n  color: #8c8c8c;\n}\n#container a {\n  text-decoration: none;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uL3NoYXJlZC9jb21wb25lbnRzL3RhYjMucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsdUJBQUE7RUFDQSx3QkFBQTtBQUNGO0FBR0E7RUFDRSxnQkFBQTtBQURGO0FBSUE7RUFDRSxtQ0FBQTtFQUNBLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0VBQ0EsT0FBQTtFQUNBLFFBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7QUFERjtBQUlBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSw4QkFBQTtFQUNBLGVBQUE7QUFERjtBQUlBO0VBQ0Usa0JBQUE7RUFDQSxZQUFBO0VBQ0EsYUFBQTtFQUNBLHlCQUFBO0FBREY7QUFJQTtFQUNFLG9CQUFBO0VBQ0EsY0FBQTtBQURGO0FBSUE7RUFDRSxlQUFBO0VBQ0EsY0FBQTtBQURGO0FBSUE7RUFDRSxxQkFBQTtBQURGIiwiZmlsZSI6InRhYjMucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiQGZvbnQtZmFjZSB7XG4gIGZvbnQtZmFtaWx5OiBcIkNoaW5hQ3lyXCI7XG4gIHNyYzogdXJsKFwiLi4vLi4vYXNzZXRzL2ZvbnRzL2NoaW5hY3lyLnR0ZlwiKTtcbn1cblxuXG4uZ3JvdXAge1xuICB0ZXh0LWFsaWduOiBsZWZ0O1xufVxuXG4jY29udGFpbmVyIHtcbiAgZm9udC1mYW1pbHk6IFwiQ2hpbmFDeXJcIiwgc2Fucy1zZXJpZjtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBoZWlnaHQ6IDEwMCU7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgbGVmdDogMDtcbiAgcmlnaHQ6IDA7XG4gIGNvbG9yOiAjNTI1MjUyO1xuICBwYWRkaW5nOiAzMHB4IDIwcHg7XG4gIGZvbnQtc2l6ZTogMzBweDtcbiAgbGluZS1oZWlnaHQ6IDI2cHg7XG59XG5cbi5ncm91cC1oZWFkZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLm1haW5JY29uIHtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICB3aWR0aDogMjUwcHg7XG4gIGhlaWdodDogMjUwcHg7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNhMTg5N2E7XG59XG5cbi5pbi1jb25zdHJ1Y3Rpb257XG4gIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICBjb2xvcjogI2NkY2RjZDtcbn1cblxuI2NvbnRhaW5lciBwIHtcbiAgZm9udC1zaXplOiAxNnB4O1xuICBjb2xvcjogIzhjOGM4Yztcbn1cblxuI2NvbnRhaW5lciBhIHtcbiAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xufVxuIl19 */");

    /***/
  })

}]);
//# sourceMappingURL=tab4-tab4-module.js.map
