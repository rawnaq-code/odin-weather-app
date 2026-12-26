/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css"
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `* {\n    margin: 0;\n    padding: 0;\n    box-sizing: border-box;\n}\n\nbody {\n    min-height: 100vh;\n    font-family: Arial, sans-serif;\n    background: linear-gradient(135deg, #f5b971, #f7d9a9);\n    color: #252525;\n    padding: 40px 20px;\n    transition: background 0.4s ease;\n}\n\nbody.sunny {\n    background: linear-gradient(135deg, #f5b971, #f7d9a9);\n}\n\nbody.cloudy {\n    background: linear-gradient(135deg, #8eabb8, #d4e0e4);\n}\n\nbody.rainy {\n    background: linear-gradient(135deg, #526b83, #9aabb9);\n}\n\nbody.snowy {\n    background: linear-gradient(135deg, #b7d5e5, #edf5f8);\n}\n\nbody.stormy {\n    background: linear-gradient(135deg, #333b50, #737b91);\n}\n\n.app {\n    max-width: 850px;\n    margin: 0 auto;\n}\n\n.header {\n    margin-bottom: 30px;\n}\n\n.header h1 {\n    font-size: 38px;\n    letter-spacing: -2px;\n}\n\n.header h1 span {\n    color: #e58b38;\n}\n\n.header p {\n    margin-top: 7px;\n    color: #555;\n}\n\n.search-form {\n    display: flex;\n    gap: 10px;\n    margin-bottom: 20px;\n}\n\n.search-form input {\n    flex: 1;\n    padding: 15px;\n    border: none;\n    border-radius: 8px;\n    outline: none;\n    font-size: 15px;\n    background: rgba(255, 255, 255, 0.9);\n}\n\n.search-form input:focus {\n    box-shadow: 0 0 0 2px #e58b38;\n}\n\n.search-form button {\n    padding: 0 25px;\n    border: none;\n    border-radius: 8px;\n    background: #252525;\n    color: white;\n    font-size: 15px;\n    cursor: pointer;\n}\n\n.search-form button:hover {\n    background: #444;\n}\n\n.status {\n    margin-bottom: 15px;\n    color: #333;\n    font-size: 14px;\n}\n\n.weather-container {\n    padding: 30px;\n    border-radius: 14px;\n    background: rgba(255, 255, 255, 0.88);\n    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);\n}\n\n.hidden {\n    display: none;\n}\n\n.weather-top {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-start;\n}\n\n.location-label {\n    color: #888;\n    font-size: 11px;\n    letter-spacing: 1.5px;\n    margin-bottom: 10px;\n}\n\n.weather-top h2 {\n    font-size: 27px;\n}\n\n.description {\n    margin-top: 8px;\n    color: #777;\n    font-size: 14px;\n}\n\n.unit-toggle {\n    display: flex;\n    gap: 5px;\n    padding: 4px;\n    border-radius: 20px;\n    background: #eee;\n}\n\n.unit-toggle button {\n    border: none;\n    border-radius: 20px;\n    padding: 7px 12px;\n    background: transparent;\n    color: #555;\n    cursor: pointer;\n}\n\n.unit-toggle button.active {\n    background: #252525;\n    color: white;\n}\n\n.current-weather {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    margin: 40px 0;\n}\n\n.temperature {\n    display: flex;\n    align-items: center;\n    gap: 15px;\n}\n\n.weather-icon {\n    font-size: 65px;\n}\n\n.temperature h2 {\n    font-size: 65px;\n    font-weight: 400;\n}\n\n.weather-details {\n    display: flex;\n    flex-direction: column;\n    gap: 15px;\n    min-width: 130px;\n}\n\n.weather-details div {\n    display: flex;\n    justify-content: space-between;\n    gap: 20px;\n    font-size: 13px;\n}\n\n.weather-details span {\n    color: #888;\n}\n\n.forecast-section {\n    border-top: 1px solid #ddd;\n    padding-top: 25px;\n}\n\n.forecast-section h3 {\n    font-size: 17px;\n    margin-bottom: 20px;\n}\n\n.forecast {\n    display: flex;\n    justify-content: space-between;\n    gap: 12px;\n}\n\n.forecast-card {\n    flex: 1;\n    text-align: center;\n    padding: 15px 8px;\n    border-radius: 10px;\n    background: #f3f3f3;\n}\n\n.forecast-card p:first-child {\n    font-size: 13px;\n    font-weight: bold;\n    margin-bottom: 12px;\n}\n\n.forecast-card span {\n    display: block;\n    font-size: 27px;\n    margin-bottom: 12px;\n}\n\n.forecast-card p:nth-child(3) {\n    font-size: 11px;\n    color: #777;\n    min-height: 27px;\n}\n\n.forecast-card strong {\n    display: block;\n    margin-top: 10px;\n    font-size: 12px;\n}\n\nfooter {\n    margin-top: 25px;\n    text-align: center;\n    font-size: 12px;\n    color: #444;\n}\n\nfooter a {\n    color: #252525;\n    font-weight: bold;\n    text-decoration: none;\n}\n\nfooter a:hover {\n    text-decoration: underline;\n}\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://odin-weather-app/./src/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k \u003c this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k \u003c modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://odin-weather-app/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://odin-weather-app/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/style.css"
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://odin-weather-app/./src/style.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i \u003c stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i \u003c list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i \u003c lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i \u003c lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://odin-weather-app/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://odin-weather-app/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://odin-weather-app/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://odin-weather-app/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://odin-weather-app/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://odin-weather-app/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n/* harmony import */ var _modules_app_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/app.js */ \"./src/modules/app.js\");\n\n\n\n\n//# sourceURL=webpack://odin-weather-app/./src/index.js?\n}");

/***/ },

/***/ "./src/modules/api.js"
/*!****************************!*\
  !*** ./src/modules/api.js ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   getWeather: () => (/* binding */ getWeather)\n/* harmony export */ });\nconst BASE_URL = \"https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/\";\n\nasync function getWeather(location) {\n    const url = `${BASE_URL}${encodeURIComponent(location)}?unitGroup=metric&include=current,days&contentType=json`;\n\n    const response = await fetch(url);\n\n    if (!response.ok) {\n        throw new Error(\"Unable to find weather for this location.\");\n    }\n\n    const data = await response.json();\n\n    return data;\n}\n\n\n\n\n//# sourceURL=webpack://odin-weather-app/./src/modules/api.js?\n}");

/***/ },

/***/ "./src/modules/app.js"
/*!****************************!*\
  !*** ./src/modules/app.js ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _api_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api.js */ \"./src/modules/api.js\");\n/* harmony import */ var _weather_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./weather.js */ \"./src/modules/weather.js\");\n/* harmony import */ var _dom_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./dom.js */ \"./src/modules/dom.js\");\n\n\n\n\n\nconst weatherForm = document.querySelector(\"#weather-form\");\nconst locationInput = document.querySelector(\"#location-input\");\n\nconst celsiusButton = document.querySelector(\"#celsius\");\nconst fahrenheitButton = document.querySelector(\"#fahrenheit\");\n\nlet currentWeather = null;\nlet currentUnit = \"celsius\";\n\nasync function searchWeather(location) {\n    (0,_dom_js__WEBPACK_IMPORTED_MODULE_2__.displayLoading)();\n\n    try {\n        const data = await (0,_api_js__WEBPACK_IMPORTED_MODULE_0__.getWeather)(location);\n\n        console.log(data);\n\n        const weather = (0,_weather_js__WEBPACK_IMPORTED_MODULE_1__.processWeatherData)(data);\n\n        console.log(weather);\n\n        currentWeather = weather;\n\n        (0,_dom_js__WEBPACK_IMPORTED_MODULE_2__.clearStatus)();\n\n        (0,_dom_js__WEBPACK_IMPORTED_MODULE_2__.displayWeather)(currentWeather, currentUnit);\n    } catch (error) {\n        (0,_dom_js__WEBPACK_IMPORTED_MODULE_2__.displayError)(error.message);\n    }\n}\n\nweatherForm.addEventListener(\"submit\", event => {\n    event.preventDefault();\n\n    const location = locationInput.value.trim();\n\n    if (location === \"\") {\n        return;\n    }\n\n    searchWeather(location);\n});\n\ncelsiusButton.addEventListener(\"click\", () => {\n    currentUnit = \"celsius\";\n\n    (0,_dom_js__WEBPACK_IMPORTED_MODULE_2__.updateUnitButtons)(currentUnit);\n\n    if (currentWeather) {\n        (0,_dom_js__WEBPACK_IMPORTED_MODULE_2__.displayWeather)(currentWeather, currentUnit);\n    }\n});\n\nfahrenheitButton.addEventListener(\"click\", () => {\n    currentUnit = \"fahrenheit\";\n\n    (0,_dom_js__WEBPACK_IMPORTED_MODULE_2__.updateUnitButtons)(currentUnit);\n\n    if (currentWeather) {\n        (0,_dom_js__WEBPACK_IMPORTED_MODULE_2__.displayWeather)(currentWeather, currentUnit);\n    }\n});\n\n\n//# sourceURL=webpack://odin-weather-app/./src/modules/app.js?\n}");

/***/ },

/***/ "./src/modules/dom.js"
/*!****************************!*\
  !*** ./src/modules/dom.js ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   clearStatus: () => (/* binding */ clearStatus),\n/* harmony export */   displayError: () => (/* binding */ displayError),\n/* harmony export */   displayLoading: () => (/* binding */ displayLoading),\n/* harmony export */   displayWeather: () => (/* binding */ displayWeather),\n/* harmony export */   updateUnitButtons: () => (/* binding */ updateUnitButtons)\n/* harmony export */ });\nfunction getTemperature(temperature, unit) {\n    if (unit === \"fahrenheit\") {\n        return Math.round((temperature * 9) / 5 + 32);\n    }\n\n    return Math.round(temperature);\n}\n\nfunction getWeatherIcon(icon) {\n    const icons = {\n        \"clear-day\": \"☀️\",\n        \"clear-night\": \"🌙\",\n        \"partly-cloudy-day\": \"🌤️\",\n        \"partly-cloudy-night\": \"☁️\",\n        \"cloudy\": \"☁️\",\n        \"rain\": \"🌧️\",\n        \"showers-day\": \"🌦️\",\n        \"showers-night\": \"🌧️\",\n        \"thunder-rain\": \"⛈️\",\n        \"thunder-showers-day\": \"⛈️\",\n        \"thunder-showers-night\": \"⛈️\",\n        \"snow\": \"❄️\",\n        \"fog\": \"🌫️\",\n        \"wind\": \"💨\"\n    };\n\n    return icons[icon] || \"🌡️\";\n}\n\nfunction getWeatherTheme(icon) {\n    if (icon.includes(\"thunder\")) {\n        return \"stormy\";\n    }\n\n    if (icon.includes(\"rain\") || icon.includes(\"showers\")) {\n        return \"rainy\";\n    }\n\n    if (icon.includes(\"snow\")) {\n        return \"snowy\";\n    }\n\n    if (icon.includes(\"cloud\") || icon.includes(\"fog\")) {\n        return \"cloudy\";\n    }\n\n    return \"sunny\";\n}\n\nfunction displayWeather(weather, unit) {\n    const weatherContainer = document.querySelector(\"#weather-container\");\n\n    document.querySelector(\"#location\").textContent = weather.location;\n    document.querySelector(\"#description\").textContent =\n        weather.description || weather.current.conditions;\n\n    document.querySelector(\"#weather-icon\").textContent =\n        getWeatherIcon(weather.current.icon);\n\n    document.querySelector(\"#temperature\").textContent =\n        `${getTemperature(weather.current.temperature, unit)}°`;\n\n    document.querySelector(\"#feels-like\").textContent =\n        `${getTemperature(weather.current.feelsLike, unit)}°`;\n\n    document.querySelector(\"#humidity\").textContent =\n        `${weather.current.humidity}%`;\n\n    document.querySelector(\"#wind-speed\").textContent =\n        `${weather.current.windSpeed} km/h`;\n\n    displayForecast(weather.forecast, unit);\n\n    document.body.className = getWeatherTheme(weather.current.icon);\n\n    weatherContainer.classList.remove(\"hidden\");\n}\n\nfunction displayForecast(forecast, unit) {\n    const forecastContainer = document.querySelector(\"#forecast\");\n\n    forecastContainer.innerHTML = \"\";\n\n    forecast.forEach(day => {\n        const forecastCard = document.createElement(\"div\");\n        forecastCard.classList.add(\"forecast-card\");\n\n        const date = new Date(`${day.date}T00:00:00`);\n\n        const dayName = date.toLocaleDateString(\"en-US\", {\n            weekday: \"short\"\n        });\n\n        const dayElement = document.createElement(\"p\");\n        dayElement.textContent = dayName;\n\n        const iconElement = document.createElement(\"span\");\n        iconElement.textContent = getWeatherIcon(day.icon);\n\n        const conditionElement = document.createElement(\"p\");\n        conditionElement.textContent = day.conditions;\n\n        const temperatureElement = document.createElement(\"strong\");\n\n        temperatureElement.textContent =\n            `${getTemperature(day.maxTemperature, unit)}° / ${getTemperature(day.minTemperature, unit)}°`;\n\n        forecastCard.append(\n            dayElement,\n            iconElement,\n            conditionElement,\n            temperatureElement\n        );\n\n        forecastContainer.appendChild(forecastCard);\n    });\n}\n\nfunction displayLoading() {\n    const status = document.querySelector(\"#status\");\n\n    status.textContent = \"Checking the weather...\";\n\n    document.querySelector(\"#weather-container\").classList.add(\"hidden\");\n}\n\nfunction displayError(message) {\n    document.querySelector(\"#status\").textContent = message;\n}\n\nfunction clearStatus() {\n    document.querySelector(\"#status\").textContent = \"\";\n}\n\nfunction updateUnitButtons(unit) {\n    document.querySelector(\"#celsius\").classList.toggle(\n        \"active\",\n        unit === \"celsius\"\n    );\n\n    document.querySelector(\"#fahrenheit\").classList.toggle(\n        \"active\",\n        unit === \"fahrenheit\"\n    );\n}\n\n\n\n\n//# sourceURL=webpack://odin-weather-app/./src/modules/dom.js?\n}");

/***/ },

/***/ "./src/modules/weather.js"
/*!********************************!*\
  !*** ./src/modules/weather.js ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   processWeatherData: () => (/* binding */ processWeatherData)\n/* harmony export */ });\nfunction processWeatherData(data) {\n    const current = data.currentConditions;\n\n    const weather = {\n        location: data.resolvedAddress,\n        description: data.description,\n        current: {\n            temperature: current.temp,\n            feelsLike: current.feelslike,\n            humidity: current.humidity,\n            windSpeed: current.windspeed,\n            conditions: current.conditions,\n            icon: current.icon\n        },\n        forecast: data.days.slice(0, 5).map(day => {\n            return {\n                date: day.datetime,\n                maxTemperature: day.tempmax,\n                minTemperature: day.tempmin,\n                conditions: day.conditions,\n                icon: day.icon\n            };\n        })\n    };\n\n    return weather;\n}\n\n\n\n\n//# sourceURL=webpack://odin-weather-app/./src/modules/weather.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		var getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;