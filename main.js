(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["main"], {

  /***/ 0:
  /*!***************************!*\
    !*** multi ./src/main.ts ***!
    \***************************/
  /*! no static exports found */
  /***/ (function (module, exports, __webpack_require__) {

    module.exports = __webpack_require__(/*! /Users/morozovkirill/MyApps/lazy-panda/src/main.ts */"zUnb");


    /***/
  }),

  /***/ "6mqN":
  /*!***************************************************************************!*\
    !*** ./src/app/guides/exercises/golden-flower/six-healing-sounds.component.ts ***!
    \***************************************************************************/
  /*! exports provided: SixHealingSoundsComponent */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */
    __webpack_require__.d(__webpack_exports__, "GoldenFlowerComponent", function () {
      return GoldenFlowerComponent;
    });
    /* harmony import */
    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "mrSG");
    /* harmony import */
    var _raw_loader_golden_flower_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! raw-loader!./six-healing-sounds.component.html */ "7WOy");
    /* harmony import */
    var _golden_flower_component_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./six-healing-sounds.component.scss */ "rUIh");
    /* harmony import */
    var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ "fXoL");


    let GoldenFlowerComponent = class GoldenFlowerComponent {
      constructor() {
        this.showStageOne = false;
        this.showStageTwo = false;
        this.showStageThree = false;
      }

      onHeaderClick(header) {
        switch (header) {
          case 'showStageOne':
            this.showStageOne = !this.showStageOne;
            break;
          case 'showStageTwo':
            this.showStageTwo = !this.showStageTwo;
            break;
          case 'showStageThree':
            this.showStageThree = !this.showStageThree;
            break;
        }
      }
    };
    GoldenFlowerComponent.ctorParameters = () => [];
    GoldenFlowerComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
      Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-golden-flower',
        template: _raw_loader_golden_flower_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_golden_flower_component_scss__WEBPACK_IMPORTED_MODULE_2__["default"]]
      })
    ], GoldenFlowerComponent);


    /***/
  }),

  /***/ "7WOy":
  /*!*******************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/guides/exercises/golden-flower/six-healing-sounds.component.html ***!
    \*******************************************************************************************************************/
  /*! exports provided: default */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */
    __webpack_exports__["default"] = ("<ion-content [fullscreen]=\"true\">\n\n\n  <div id=\"container\">\n    <h1><b>Тайна</b></h1>\n    <h1><b>золотого</b></h1>\n    <h1><b>цветка</b></h1>\n    <p>Медитация мастера Лю Цу</p>\n\n    <br>\n    <br>\n    <div class=\"group\">\n      <div class=\"group-header\" (click)=\"onHeaderClick('showStageOne')\">\n        <h4>1-й этап</h4>\n        <ion-icons *ngIf=\"showStageOne\" name=\"chevron-up-outline\" size=\"small\"></ion-icons>\n        <ion-icons *ngIf=\"!showStageOne\" name=\"chevron-down-outline\" size=\"small\"></ion-icons>\n      </div>\n      <div *ngIf=\"showStageOne\">\n        <ol>\n          <li>Практикуйте Хранение Одного. Сначала на короткое время сфокусируйтесь на точке перед собой. Затем скосите\n            глаза и на минуту или две сфокусируйте их на кончике носа, после чего также на минуту или две перенесите\n            точку фокусировки на две трети длины носа вверх, на бугорок. Затем переместите точку фокусировки и\n            сконцентрируйтесь на точке между глазами и оставьте ее там на минуту или две.\n          </li>\n          <li>Закройте глаза.</li>\n          <li>Используйте свое воображение или силу визуализации для того, чтобы представить прямо перед своими глазами\n            солнце, если вы делаете это днем, или луну, если ночью. У этого солнца или луны улыбающееся лицо, и\n            улыбается оно прямо вам в глаза. Если вам будет легче, можете представить улыбающееся лицо любимого\n            человека.\n          </li>\n          <li>Направьте исходящую от солнца, луны или любимого человека энергию улыбки. Она направлена во внешний угол\n            левого глаза. Почувствуйте, как уголок вашего левого глаза начинает расслабляться и улыбаться.\n          </li>\n          <li>Поднимите левый уголок вашего рта в улыбке. Почувствуйте взаимосвязь между улыбающимся левым уголком\n            вашего рта и улыбающимся внешним уголком вашего левого глаза. Почувствуйте, как левая половина вашего лица\n            как бы воспряла и расслабилась.\n          </li>\n          <li>Повторите ту же процедуру для внешнего уголка вашего правого глаза и правого уголка рта.</li>\n          <li>Направьте улыбку во внутренний утолок левого глаза.</li>\n          <li>Повторите то же самое для внутреннего уголка правого глаза.</li>\n          <li>Переведите энергию улыбки от солнца или луны в зрачок глаза и почувствуйте, как он наполняется энергией.\n          </li>\n          <li>Повторите то же самое для правого зрачка и почувствуйте, как он наполняется энергией улыбки.</li>\n          <li>Переведите энергию улыбки в радужную оболочку левого глаза и почувствуйте, как она наполняется энергией\n            улыбки. Глубоко вдохните, как при Брюшном Дыхании, затем выдохните и втяните мышцу радужки, одновременно\n            втягивая анус для того, чтобы помочь себе почувствовать и активизировать радужную оболочку глаза. Вдохните и\n            расслабьтесь.\n          </li>\n          <li>Повторите то же самое для радужной оболочки правого глаза, выдохните и натяните мышцу радужки,\n            одновременно втягивая анус. Вдохните и расслабьтесь.\n          </li>\n          <li>Направьте улыбку во всю белую часть левого глаза, как снаружи, так и внутри, почувствуйте, как все глазное\n            яблоко наполняется энергией улыбки.\n          </li>\n          <li>Повторите то же самое для белка и внутренней части правого глаза.</li>\n          <li>Направьте улыбку в верхнее веко левого глаза и почувствуйте, как оно наполняется энергией улыбки.</li>\n          <li>Направьте улыбку в верхнее веко правого глаза и почувствуйте, как оно наполняется энергией улыбки.</li>\n          <li>Направьте улыбку в нижнее веко левого глаза и почувствуйте, как оно наполняется энергией улыбки.</li>\n          <li>Направьте улыбку в нижнее веко правого глаза и почувствуйте, как оно наполняется энергией улыбки.</li>\n          <li>Держите глаза закрытыми и сосредоточьте свое сознание на кончике носа.</li>\n          <li>Перенесите сначала свое сознание на бугорок на носу, а затем на Третий Глаз.</li>\n          <li>Направьте улыбку в Третий Глаз. Переведите энергию улыбки солнца, если на дворе день, луны, если на дворе\n            ночь, или улыбающегося лица любимого человека в область Третьего Глаза. Почувствуйте, как эта область\n            расслабляется по мере наполнения энергией.\n          </li>\n          <li>Переведите энергию улыбки в голову. Представьте себе, что ваш взгляд начинается на кончике носа, идет\n            вверх через бугорок в Третий Глаз и углубляется на 3 дюйма дальше в мозг. Мысленно оставайтесь там в течение\n            нескольких минут. Понаблюдайте за своими мыслями или просто посидите тихо.\n          </li>\n          <li>Разотрите руки и сделайте массаж лица, накройте глаза ладонями и перед тем, как открыть глаза, несколько\n            секунд впитывайте тепло.\n          </li>\n        </ol>\n      </div>\n    </div>\n\n    <div class=\"group\">\n      <div class=\"group-header\" (click)=\"onHeaderClick('showStageTwo')\">\n        <h4>2-й этап</h4>\n        <ion-icons *ngIf=\"showStageTwo\" name=\"chevron-up-outline\" size=\"small\"></ion-icons>\n        <ion-icons *ngIf=\"!showStageTwo\" name=\"chevron-down-outline\" size=\"small\"></ion-icons>\n      </div>\n      <div *ngIf=\"showStageTwo\">\n        <ol>\n          <li>Повторите упражнение Золотого Цветка до того места, где вы направляли улыбку в различные части глаз и\n            связывали эту улыбку с улыбкой поднятых уголков губ. Если вы связали внешние и внутренние уголки глаз,\n            зрачки, радужки, белки и верхние и нижние веки, то вы готовы приступить к дальнейшим этапам упражнения.\n          </li>\n          <li>Почувствуйте, как улыбается весь ваш левый глаз, и почувствуйте его взаимосвязь с поднятым левым уголком\n            ваших губ. Почувствуйте, как внешний уголок вашего левого глаза изгибается, когда вы улыбаетесь.\n          </li>\n          <li>Почувствуйте, как улыбается весь ваш правый глаз, и почувствуйте его взаимосвязь с поднятым правым уголком\n            ваших губ. Почувствуйте, как внешний уголок вашего правого глаза изгибается, когда вы улыбаетесь.\n          </li>\n          <li>Быстро перенесите точку концентрации на кончик носа и достаточно быстро поднимите ее к бугорку носа, а\n            затем к Третьему Глазу.\n          </li>\n          <li>Направьте улыбку в точку Третьего Глаза. Ощутите, как эта улыбка входит в пространство за Третьим Глазом,\n            ощущение должно быть такое, как будто вы смогли развернуть свое зрение в обратную сторону и заглянуть себе в\n            голову. Оставайтесь там две минуты или больше.\n          </li>\n          <li>Поместите язык между передней стороной зубов и внутренней стороной губ, 9 раз проведите языком по кругу —\n            все равно, в каком направлении, — затем поместите язык за зубами и 6 раз проведите языком в обратном\n            направлении. Ваш рот должен наполниться слюной. Подвигайте нижней челюстью вперед-назад, как будто вы «жуете\n            слюну», наполняя ее энергией улыбки.\n          </li>\n          <li>Поместите кончик языка на нёбо за зубами. Втяните подбородок, выпрямите заднюю часть шеи и напрягите\n            горло, с шумом проглотите слюну.\n          </li>\n          <li>Проследите путь слюны и опустите свою концентрацию и энергию улыбки в точку Нижнего Даньтяня, примерно на\n            две трети вглубь тела и чуть больше дюйма ниже пупка. Если вы ничего не чувствуете, просто воспользуйтесь\n            своим воображением и представьте себе, как это должно быть.\n          </li>\n          <li>Выполните Дыхание Кузнечных Мехов — примерно 18 или больше коротких резких вдохов и выдохов, как при\n            Брюшном Дыхании, причем каждый вдох или выдох не должен длиться больше одной секунды. Используйте брюшные\n            мышцы для того, чтобы сильно сократить живот на выдохе. Вдох и выдох делайте через нос.\n          </li>\n          <li>Несколько минут удерживайте свою концентрацию на Нижнем Даньтяне и одновременно переключитесь на медленное\n            Брюшное Дыхание (это называется Медленный Огонь).\n          </li>\n          <li>Завершение упражнения:</li>\n          <p><b>Мужчины:</b> Положите левую руку на пупок и накройте ее правой рукой сверху. Сделайте 36 круговых\n            движений по часовой стрелке (сверху вниз идете по левой стороне, а поднимаетесь по правой), круги не должны\n            превышать трех дюймов, ладони накрывают одна другую. Затем поменяйте направление и сделайте 24 круговых\n            движения против часовой стрелки. Также пользуйтесь сознанием для направления ци вокруг пупка. На последнем\n            движении направьте ци в Нижний Даныпянъ.</p>\n          <p><b>Женщины:</b> Положите свою правую руку на пупок и накройте ее своей левой рукой сверху. Сделайте 36\n            круговых движений против часовой стрелки (сверху вниз идете по правой стороне, а поднимаетесь по левой),\n            круги не должны быть больше трех дюймов, ладони накрывают одна другую. Затем поменяйте направление и\n            сделайте 24 круговых движения по часовой стрелке. Также пользуйтесь сознанием для наравления ци вокруг пука.\n            На последнем движении направьте ци в Нижний Данътянь.</p>\n          <li>Разотрите ладони и сделайте Массаж Лица. Снова разотрите ладони, накройте ими глаза и впитывайте ци\n            глазами.\n          </li>\n        </ol>\n\n      </div>\n    </div>\n\n    <div class=\"group\">\n      <div class=\"group-header\" (click)=\"onHeaderClick('showStageThree')\">\n        <h4>3-й этап</h4>\n        <ion-icons *ngIf=\"showStageThree\" name=\"chevron-up-outline\" size=\"small\"></ion-icons>\n        <ion-icons *ngIf=\"!showStageThree\" name=\"chevron-down-outline\" size=\"small\"></ion-icons>\n      </div>\n      <div *ngIf=\"showStageThree\">\n        <ol>\n          <li>Кончик вашего языка поднят к нёбу.</li>\n          <li>Направьте свое сознание на кончик носа, сместитесь на бугорок носа, а затем в Третий Глаз.</li>\n          <li>Представьте солнце (не используйте образ луны для этого упражнения), улыбающееся вам прямо в глаза.\n            Направьте улыбку во внешние и внутренние уголки обоих глаз, в зрачки, радужки, белки, верхние и нижние веки,\n            почувствуйте их взаимосвязь с уголками губ.\n          </li>\n          <li>Выполните Улыбку Передней Линии (пять основных органов).</li>\n          <li>Проглотите слюну и сделайте Улыбку Средней Линии (шея, желудок, толстый и тонкий кишечники, прямая кишка и\n            анус).\n          </li>\n          <li>Соберите энергию улыбки в точке Третьего Глаза. Внутренним зрением направьте свою улыбку на три дюйма\n            прямо назад в гипофиз. Почувствуйте, как гипофиз открывается и начинает расцветать. Ощутите, как энергия\n            улыбки расширяется вокруг гипофиза и заполняет весь Хрустальный Дворец, который включает таламус и\n            шишковидную железу. Это энергетический центр нервной системы. Почувствуйте, как центр вашего мозга излучает\n            яркий золотой свет, который освещает весь ваш мозг.\n          </li>\n          <li>\n            Сместите вашу улыбку в форме сияющего света вверх к левой стороне мозга.\n            <br/>\n            Перемещайте внутреннее улыбающееся зрение вперед и назад по левому полушарию. Двигайтесь вперед-назад,\n            вверх-вниз до тех пор, пока не почувствуете всю левую сторону мозга наполненной лучащейся энергией улыбки.\n          </li>\n\n          <li>Теперь переместите Внутреннюю Улыбку в правую часть мозга. Двигайтесь вперед-назад, вверх-вниз, до тех\n            пор, пока не почувствуете всю правую сторону мозга наполненной лучащейся энергией улыбки и любви.\n          </li>\n          <li>Перенесите золотую лучащуюся улыбку в переднюю часть мозга и двигайте ее назад через середину мозга.\n            Граница между правым полушарием и левым растворяется. Затем улыбка поворачивает вниз в мозжечок, который\n            находится в основании черепа. Это уравновесит ваши полушария и укрепит нервы.\n          </li>\n          <li>Переместите Внутреннюю Улыбку в средину, где мозг стыкуется с самыми верхними позвонками шеи.\n            Почувствуйте, как она расширяется, становится мягкой и входит в позвоночный столб. Перемещайте Внутреннюю\n            Улыбку, начиная с шейных позвонков у основания черепа. Наполните лучащейся энергией любви каждый позвонок и\n            диск под ним. Считайте каждый позвонок, когда опускаете улыбку вниз через позвоночник. Пройдите один за\n            другим все семь шейных позвонков.\n          </li>\n          <li>Когда закончите шейные позвонки, продолжайте спускаться через двенадцать грудных позвонков, проходите\n            позвонки один за другим.\n          </li>\n          <li>Дальше направьте улыбку в пять поясничных позвонков нижнего отдела спины.</li>\n          <li>Продолжите в крестце, улыбнитесь этой треугольной кости, состоящей из пяти сросшихся позвонков.</li>\n          <li>В конце улыбнитесь своему копчику —кости в самом кончике вашего позвоночника.</li>\n          <li>Теперь весь ваш позвоночник наполнен улыбающимся золотым лучащимся светом. Почувствуйте, как ваш\n            позвоночный столб начинает чувствовать себя свободно и комфортно. Почувствуйте, как диски становятся мягче,\n            когда вы направляете в них улыбку. Почувствуйте, как ваш позвоночник расширяется и удлиняется, позволяя вам\n            почувствовать себя более высокими. Лучистая энергия улыбки заполняет весь ваш позвоночник и выходит из него\n            во все нервы вашего тела.\n          </li>\n          <li>Почувствуйте, как Внутренняя Улыбка излучается в ваши руки и кисти.</li>\n          <li>Почувствуйте, как Внутренняя Улыбка излучается в ваши руки и кисти. <br/>Улыбнитесь своим пальцам,\n            почувствуйте, как кончик каждого пальца улыбается и светится подобно маленькому солнцу.\n          </li>\n          <li>Направьте улыбку вниз в половые органы, а затем в ноги, через колени и лодыжки в свои стопы. Улыбнитесь\n            своим пальцам ног, почувствуйте, как кончик каждого пальца улыбается и светится подобно маленькому солнцу.\n            Почувствуйте, как все ваше тело улыбается и излучает золотой свет.\n          </li>\n          <li>Верните свою Внутреннюю Улыбку в область Третьего Глаза. С помощью языка выделите слюну и наполните ее\n            золотым лучистым светом. Проглотите слюну и проследите ее путь вниз в Нижний Даньтянъ. Сделайте Дыхание\n            Кузнечных Мехов для Разогрева Печи. Сделайте минимум 18 быстрых вдохов.\n          </li>\n          <li>Верните свою Внутреннюю Улыбку в область Третьего Глаза. С помощью языка выделите слюну и наполните ее\n            золотым лучистым светом. Проглотите слюну и проследите ее путь вниз в Нижний Даньтянъ. Сделайте Дыхание\n            Кузнечных Мехов для Разогрева Печи. Сделайте минимум 18 быстрых вдохов.\n          </li>\n          <p><b>Завершение:</b></p>\n          <li><b>Мужчины:</b> заставьте энергию двигаться спиральными движениями по часовой стрелке 36 раз вокруг пупка,\n            поменяйте направление и сделайте 24 раза против часовой стрелки.\n            <br/> <br/><b>Женщины: </b>заставьте энергию двигаться спиральными движениями против часовой стрелки 36 раз\n            вокруг пупка, поменяйте направление и сделайте 24 раза по часовой стрелке.\n          </li>\n          <li>Разотрите ладони и сделайте массаж лица. Разотрите их снова, накройте ими глаза и впитывайте ци прямо в\n            глаза.\n          </li>\n          <li>Разотрите ладони и сделайте массаж лица. Разотрите их снова, накройте ими глаза и впитывайте ци прямо в\n            глаза.\n          </li>\n          <li><b>Мужчины:</b> положите левую ладонь на пупок и накройте ее правой ладонью сверху.\n            <br/> <br/>\n            <b>Женщины:</b> положите правую ладонь на пупок и накройте ее левой ладонью сверху. Тихо посидите так с\n            минуту или две, чтобы закончить упражнение.\n          </li>\n        </ol>\n\n      </div>\n    </div>\n\n  </div>\n  <app-footer></app-footer>\n</ion-content>\n");

    /***/
  }),

  /***/ "AytR":
  /*!*****************************************!*\
    !*** ./src/environments/environment.ts ***!
    \*****************************************/
  /*! exports provided: environment */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */
    __webpack_require__.d(__webpack_exports__, "environment", function () {
      return environment;
    });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
    const environment = {
      production: false
    };
    /*
     * For easier debugging in development mode, you can import the following file
     * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
     *
     * This import should be commented out in production mode because it will have a negative impact
     * on performance if an error is thrown.
     */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.


    /***/
  }),

  /***/ "Sy1n":
  /*!**********************************!*\
    !*** ./src/app/app.component.ts ***!
    \**********************************/
  /*! exports provided: AppComponent */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */
    __webpack_require__.d(__webpack_exports__, "AppComponent", function () {
      return AppComponent;
    });
    /* harmony import */
    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "mrSG");
    /* harmony import */
    var _raw_loader_app_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! raw-loader!./app.component.html */ "VzVu");
    /* harmony import */
    var _app_component_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app.component.scss */ "ynWL");
    /* harmony import */
    var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ "fXoL");


    let AppComponent = class AppComponent {
      constructor() {
      }
    };
    AppComponent.ctorParameters = () => [];
    AppComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
      Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-root',
        template: _raw_loader_app_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_app_component_scss__WEBPACK_IMPORTED_MODULE_2__["default"]]
      })
    ], AppComponent);


    /***/
  }),

  /***/ "VzVu":
  /*!**************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/app.component.html ***!
    \**************************************************************************/
  /*! exports provided: default */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */
    __webpack_exports__["default"] = ("<ion-app>\n  <ion-router-outlet></ion-router-outlet>\n</ion-app>\n");

    /***/
  }),

  /***/ "ZAI4":
  /*!*******************************!*\
    !*** ./src/app/app.module.ts ***!
    \*******************************/
  /*! exports provided: AppModule */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */
    __webpack_require__.d(__webpack_exports__, "AppModule", function () {
      return AppModule;
    });
    /* harmony import */
    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "mrSG");
    /* harmony import */
    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
    /* harmony import */
    var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/platform-browser */ "jhN1");
    /* harmony import */
    var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ "tyNb");
    /* harmony import */
    var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ "TEn/");
    /* harmony import */
    var _app_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./app-routing.module */ "vY5A");
    /* harmony import */
    var _app_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./app.component */ "Sy1n");


    let AppModule = class AppModule {
    };
    AppModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
      Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
        declarations: [_app_component__WEBPACK_IMPORTED_MODULE_6__["AppComponent"]],
        entryComponents: [],
        imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_2__["BrowserModule"], _ionic_angular__WEBPACK_IMPORTED_MODULE_4__["IonicModule"].forRoot(), _app_routing_module__WEBPACK_IMPORTED_MODULE_5__["AppRoutingModule"]],
        providers: [{
          provide: _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouteReuseStrategy"],
          useClass: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__["IonicRouteStrategy"]
        }],
        bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_6__["AppComponent"]],
      })
    ], AppModule);


    /***/
  }),

  /***/ "kLfG":
  /*!*****************************************************************************************************************************************!*\
    !*** ./node_modules/@ionic/core/dist/esm lazy ^\.\/.*\.entry\.js$ include: \.entry\.js$ exclude: \.system\.entry\.js$ namespace object ***!
    \*****************************************************************************************************************************************/
  /*! no static exports found */
  /***/ (function (module, exports, __webpack_require__) {

    var map = {
      "./ion-action-sheet.entry.js": [
        "dUtr",
        "common",
        0
      ],
      "./ion-alert.entry.js": [
        "Q8AI",
        "common",
        1
      ],
      "./ion-app_8.entry.js": [
        "hgI1",
        "common",
        2
      ],
      "./ion-avatar_3.entry.js": [
        "CfoV",
        "common",
        3
      ],
      "./ion-back-button.entry.js": [
        "Nt02",
        "common",
        4
      ],
      "./ion-backdrop.entry.js": [
        "Q2Bp",
        5
      ],
      "./ion-button_2.entry.js": [
        "0Pbj",
        "common",
        6
      ],
      "./ion-card_5.entry.js": [
        "ydQj",
        "common",
        7
      ],
      "./ion-checkbox.entry.js": [
        "4fMi",
        "common",
        8
      ],
      "./ion-chip.entry.js": [
        "czK9",
        "common",
        9
      ],
      "./ion-col_3.entry.js": [
        "/CAe",
        10
      ],
      "./ion-datetime_3.entry.js": [
        "WgF3",
        "common",
        11
      ],
      "./ion-fab_3.entry.js": [
        "uQcF",
        "common",
        12
      ],
      "./ion-img.entry.js": [
        "wHD8",
        13
      ],
      "./ion-infinite-scroll_2.entry.js": [
        "2lz6",
        14
      ],
      "./ion-input.entry.js": [
        "ercB",
        "common",
        15
      ],
      "./ion-item-option_3.entry.js": [
        "MGMP",
        "common",
        16
      ],
      "./ion-item_8.entry.js": [
        "9bur",
        "common",
        17
      ],
      "./ion-loading.entry.js": [
        "cABk",
        "common",
        18
      ],
      "./ion-menu_3.entry.js": [
        "kyFE",
        "common",
        19
      ],
      "./ion-modal.entry.js": [
        "TvZU",
        "common",
        20
      ],
      "./ion-nav_2.entry.js": [
        "vnES",
        "common",
        21
      ],
      "./ion-popover.entry.js": [
        "qCuA",
        "common",
        22
      ],
      "./ion-progress-bar.entry.js": [
        "0tOe",
        "common",
        23
      ],
      "./ion-radio_2.entry.js": [
        "h11V",
        "common",
        24
      ],
      "./ion-range.entry.js": [
        "XGij",
        "common",
        25
      ],
      "./ion-refresher_2.entry.js": [
        "nYbb",
        "common",
        26
      ],
      "./ion-reorder_2.entry.js": [
        "smMY",
        "common",
        27
      ],
      "./ion-ripple-effect.entry.js": [
        "STjf",
        28
      ],
      "./ion-route_4.entry.js": [
        "k5eQ",
        "common",
        29
      ],
      "./ion-searchbar.entry.js": [
        "OR5t",
        "common",
        30
      ],
      "./ion-segment_2.entry.js": [
        "fSgp",
        "common",
        31
      ],
      "./ion-select_3.entry.js": [
        "lfGF",
        "common",
        32
      ],
      "./ion-slide_2.entry.js": [
        "5xYT",
        33
      ],
      "./ion-spinner.entry.js": [
        "nI0H",
        "common",
        34
      ],
      "./ion-split-pane.entry.js": [
        "NAQR",
        35
      ],
      "./ion-tab-bar_2.entry.js": [
        "knkW",
        "common",
        36
      ],
      "./ion-tab_2.entry.js": [
        "TpdJ",
        "common",
        37
      ],
      "./ion-text.entry.js": [
        "ISmu",
        "common",
        38
      ],
      "./ion-textarea.entry.js": [
        "U7LX",
        "common",
        39
      ],
      "./ion-toast.entry.js": [
        "L3sA",
        "common",
        40
      ],
      "./ion-toggle.entry.js": [
        "IUOf",
        "common",
        41
      ],
      "./ion-virtual-scroll.entry.js": [
        "8Mb5",
        42
      ]
    };

    function webpackAsyncContext(req) {
      if (!__webpack_require__.o(map, req)) {
        return Promise.resolve().then(function () {
          var e = new Error("Cannot find module '" + req + "'");
          e.code = 'MODULE_NOT_FOUND';
          throw e;
        });
      }

      var ids = map[req], id = ids[0];
      return Promise.all(ids.slice(1).map(__webpack_require__.e)).then(function () {
        return __webpack_require__(id);
      });
    }

    webpackAsyncContext.keys = function webpackAsyncContextKeys() {
      return Object.keys(map);
    };
    webpackAsyncContext.id = "kLfG";
    module.exports = webpackAsyncContext;

    /***/
  }),

  /***/ "rUIh":
  /*!*****************************************************************************!*\
    !*** ./src/app/guides/exercises/golden-flower/six-healing-sounds.component.scss ***!
    \*****************************************************************************/
  /*! exports provided: default */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */
    __webpack_exports__["default"] = ("@font-face {\n  font-family: \"ChinaCyr\";\n  src: url('chinacyr.ttf');\n}\n.group {\n  text-align: left;\n}\n#container {\n  font-family: \"ChinaCyr\", sans-serif;\n  text-align: center;\n  position: absolute;\n  left: 0;\n  right: 0;\n  color: #525252;\n  padding: 30px 20px;\n  font-size: 30px;\n  line-height: 26px;\n  height: auto;\n}\n.group-header {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  cursor: pointer;\n}\n.mainIcon {\n  border-radius: 50%;\n  width: 250px;\n  height: 250px;\n  border: 1px solid #a1897a;\n}\n.in-construction {\n  pointer-events: none;\n  color: #cdcdcd;\n}\nh1 {\n  font-size: 32px;\n  margin: 6px 0 3px 0;\n}\n#container li, p {\n  font-size: 18px;\n  color: #5c5c5c;\n  margin-bottom: 10px;\n  font-family: sans-serif;\n}\n#container a {\n  text-decoration: none;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NoYXJlZC9jb21wb25lbnRzL2dvbGRlbi1mbG93ZXIuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSx1QkFBQTtFQUNBLHdCQUFBO0FBQ0Y7QUFFQTtFQUNFLGdCQUFBO0FBQUY7QUFHQTtFQUNFLG1DQUFBO0VBQ0Esa0JBQUE7RUFDQSxrQkFBQTtFQUNBLE9BQUE7RUFDQSxRQUFBO0VBQ0EsY0FBQTtFQUNBLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsWUFBQTtBQUFGO0FBR0E7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLDhCQUFBO0VBQ0EsZUFBQTtBQUFGO0FBR0E7RUFDRSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0EseUJBQUE7QUFBRjtBQUdBO0VBQ0Usb0JBQUE7RUFDQSxjQUFBO0FBQUY7QUFHQTtFQUNFLGVBQUE7RUFDQSxtQkFBQTtBQUFGO0FBR0E7RUFDRSxlQUFBO0VBQ0EsY0FBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7QUFBRjtBQUdBO0VBQ0UscUJBQUE7QUFBRiIsImZpbGUiOiJnb2xkZW4tZmxvd2VyLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiQGZvbnQtZmFjZSB7XG4gIGZvbnQtZmFtaWx5OiBcIkNoaW5hQ3lyXCI7XG4gIHNyYzogdXJsKFwiLi4vLi4vLi4vLi4vYXNzZXRzL2ZvbnRzL2NoaW5hY3lyLnR0ZlwiKTtcbn1cblxuLmdyb3VwIHtcbiAgdGV4dC1hbGlnbjogbGVmdDtcbn1cblxuI2NvbnRhaW5lciB7XG4gIGZvbnQtZmFtaWx5OiBcIkNoaW5hQ3lyXCIsIHNhbnMtc2VyaWY7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICBsZWZ0OiAwO1xuICByaWdodDogMDtcbiAgY29sb3I6ICM1MjUyNTI7XG4gIHBhZGRpbmc6IDMwcHggMjBweDtcbiAgZm9udC1zaXplOiAzMHB4O1xuICBsaW5lLWhlaWdodDogMjZweDtcbiAgaGVpZ2h0OiBhdXRvO1xufVxuXG4uZ3JvdXAtaGVhZGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5tYWluSWNvbiB7XG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgd2lkdGg6IDI1MHB4O1xuICBoZWlnaHQ6IDI1MHB4O1xuICBib3JkZXI6IDFweCBzb2xpZCAjYTE4OTdhO1xufVxuXG4uaW4tY29uc3RydWN0aW9ue1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbiAgY29sb3I6ICNjZGNkY2Q7XG59XG5cbmgxIHtcbiAgZm9udC1zaXplOiAzMnB4O1xuICBtYXJnaW46IDZweCAwIDNweCAwO1xufVxuXG4jY29udGFpbmVyIGxpLCBwe1xuICBmb250LXNpemU6IDE4cHg7XG4gIGNvbG9yOiAjNWM1YzVjO1xuICBtYXJnaW4tYm90dG9tOiAxMHB4O1xuICBmb250LWZhbWlseTogc2Fucy1zZXJpZjtcbn1cblxuI2NvbnRhaW5lciBhIHtcbiAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xufVxuIl19 */");

    /***/
  }),

  /***/ "vY5A":
  /*!***************************************!*\
    !*** ./src/app/app-routing.module.ts ***!
    \***************************************/
  /*! exports provided: AppRoutingModule */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */
    __webpack_require__.d(__webpack_exports__, "AppRoutingModule", function () {
      return AppRoutingModule;
    });
    /* harmony import */
    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "mrSG");
    /* harmony import */
    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
    /* harmony import */
    var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "tyNb");
    /* harmony import */
    var _guides_exercises_golden_flower_golden_flower_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./guides/exercises/golden-flower/golden-flower.component */ "6mqN");


    const routes = [
      {
        path: '',
        loadChildren: () => __webpack_require__.e(/*! import() | tabs-tabs-module */ "tabs-tabs-module").then(__webpack_require__.bind(null, /*! ./tabs/tabs.module */ "hO9l")).then(m => m.TabsPageModule)
      },
      {
        path: 'dic/golden-flower',
        component: _guides_exercises_golden_flower_golden_flower_component__WEBPACK_IMPORTED_MODULE_3__["GoldenFlowerComponent"],
        children: [
          {
            path: '',
            loadChildren: () => __webpack_require__.e(/*! import() | guides-exercises-golden-flower-golden-flower-module */ "guides-exercises-golden-flower-golden-flower-module").then(__webpack_require__.bind(null, /*! ./guides/exercises/golden-flower/golden-flower.module */ "/079")).then((m) => m.GoldenFlowerModule),
          },
        ],
      },
    ];
    let AppRoutingModule = class AppRoutingModule {
    };
    AppRoutingModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
      Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
        imports: [
          _angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forRoot(routes, {preloadingStrategy: _angular_router__WEBPACK_IMPORTED_MODULE_2__["PreloadAllModules"]})
        ],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
      })
    ], AppRoutingModule);


    /***/
  }),

  /***/ "ynWL":
  /*!************************************!*\
    !*** ./src/app/app.component.scss ***!
    \************************************/
  /*! exports provided: default */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */
    __webpack_exports__["default"] = ("ion-content {\n  background-color: transparent;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNoYXJlZC9jb21wb25lbnRzL2FwcC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLDZCQUFBO0FBQ0YiLCJmaWxlIjoiYXBwLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiaW9uLWNvbnRlbnR7XG4gIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xufVxuXG4iXX0= */");

    /***/
  }),

  /***/ "zUnb":
  /*!*********************!*\
    !*** ./src/main.ts ***!
    \*********************/
  /*! no exports provided */
  /***/ (function (module, __webpack_exports__, __webpack_require__) {

    "use strict";
    __webpack_require__.r(__webpack_exports__);
    /* harmony import */
    var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
    /* harmony import */
    var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/platform-browser-dynamic */ "a3Wg");
    /* harmony import */
    var _app_app_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app/app.module */ "ZAI4");
    /* harmony import */
    var _environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./environments/environment */ "AytR");


    if (_environments_environment__WEBPACK_IMPORTED_MODULE_3__["environment"].production) {
      Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["enableProdMode"])();
    }
    Object(_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_1__["platformBrowserDynamic"])().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_2__["AppModule"])
      .catch(err => console.log(err));


    /***/
  }),

  /***/ "zn8P":
  /*!******************************************************!*\
    !*** ./$$_lazy_route_resource lazy namespace object ***!
    \******************************************************/
  /*! no static exports found */
  /***/ (function (module, exports) {

    function webpackEmptyAsyncContext(req) {
      // Here Promise.resolve().then() is used instead of new Promise() to prevent
      // uncaught exception popping up in devtools
      return Promise.resolve().then(function () {
        var e = new Error("Cannot find module '" + req + "'");
        e.code = 'MODULE_NOT_FOUND';
        throw e;
      });
    }

    webpackEmptyAsyncContext.keys = function () {
      return [];
    };
    webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
    module.exports = webpackEmptyAsyncContext;
    webpackEmptyAsyncContext.id = "zn8P";

    /***/
  })

}, [[0, "runtime", "vendor"]]]);
//# sourceMappingURL=main.js.map
