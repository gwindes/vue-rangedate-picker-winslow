(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("vue"));
	else if(typeof define === 'function' && define.amd)
		define("vue-rangedate-picker", ["vue"], factory);
	else if(typeof exports === 'object')
		exports["vue-rangedate-picker"] = factory(require("vue"));
	else
		root["vue-rangedate-picker"] = factory(root["Vue"]);
})(this, (__WEBPACK_EXTERNAL_MODULE__562__) => {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ 825
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `
.input-date[data-v-3fced53c] {
  display: block;
  border: 1px solid #ccc;
  padding: 5px;
  font-size: 14px;
  width: 230px;
  cursor: pointer;
}
.input-date[data-v-3fced53c]::after {
  content: "▼";
  float: right;
  font-size: smaller;
}
.active-preset[data-v-3fced53c] {
  border: 1px solid #0096d9;
  color: #0096d9;
  border-radius: 3px;
}
.months-text[data-v-3fced53c] {
  text-align: center;
  font-weight: bold;
}
.months-text .left[data-v-3fced53c] {
  float: left;
  cursor: pointer;
  width: 16px;
  height: 16px;
  background-image: url("data:image/svg+xml;utf8;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iaXNvLTg4NTktMSI/Pgo8IS0tIEdlbmVyYXRvcjogQWRvYmUgSWxsdXN0cmF0b3IgMTkuMS4wLCBTVkcgRXhwb3J0IFBsdWctSW4gLiBTVkcgVmVyc2lvbjogNi4wMCBCdWlsZCAwKSAgLS0+CjxzdmcgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgdmVyc2lvbj0iMS4xIiBpZD0iQ2FwYV8xIiB4PSIwcHgiIHk9IjBweCIgdmlld0JveD0iMCAwIDMxLjQ5NCAzMS40OTQiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDMxLjQ5NCAzMS40OTQ7IiB4bWw6c3BhY2U9InByZXNlcnZlIiB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4Ij4KPHBhdGggZD0iTTEwLjI3Myw1LjAwOWMwLjQ0NC0wLjQ0NCwxLjE0My0wLjQ0NCwxLjU4NywwYzAuNDI5LDAuNDI5LDAuNDI5LDEuMTQzLDAsMS41NzFsLTguMDQ3LDguMDQ3aDI2LjU1NCAgYzAuNjE5LDAsMS4xMjcsMC40OTIsMS4xMjcsMS4xMTFjMCwwLjYxOS0wLjUwOCwxLjEyNy0xLjEyNywxLjEyN0gzLjgxM2w4LjA0Nyw4LjAzMmMwLjQyOSwwLjQ0NCwwLjQyOSwxLjE1OSwwLDEuNTg3ICBjLTAuNDQ0LDAuNDQ0LTEuMTQzLDAuNDQ0LTEuNTg3LDBsLTkuOTUyLTkuOTUyYy0wLjQyOS0wLjQyOS0wLjQyOS0xLjE0MywwLTEuNTcxTDEwLjI3Myw1LjAwOXoiIGZpbGw9IiMwMDZERjAiLz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPC9zdmc+Cg==");
}
.months-text .right[data-v-3fced53c] {
  float: right;
  cursor: pointer;
  width: 16px;
  height: 16px;
  background-image: url("data:image/svg+xml;utf8;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iaXNvLTg4NTktMSI/Pgo8IS0tIEdlbmVyYXRvcjogQWRvYmUgSWxsdXN0cmF0b3IgMTkuMS4wLCBTVkcgRXhwb3J0IFBsdWctSW4gLiBTVkcgVmVyc2lvbjogNi4wMCBCdWlsZCAwKSAgLS0+CjxzdmcgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgdmVyc2lvbj0iMS4xIiBpZD0iQ2FwYV8xIiB4PSIwcHgiIHk9IjBweCIgdmlld0JveD0iMCAwIDMxLjQ5IDMxLjQ5IiBzdHlsZT0iZW5hYmxlLWJhY2tncm91bmQ6bmV3IDAgMCAzMS40OSAzMS40OTsiIHhtbDpzcGFjZT0icHJlc2VydmUiIHdpZHRoPSIxNnB4IiBoZWlnaHQ9IjE2cHgiPgo8cGF0aCBkPSJNMjEuMjA1LDUuMDA3Yy0wLjQyOS0wLjQ0NC0xLjE0My0wLjQ0NC0xLjU4NywwYy0wLjQyOSwwLjQyOS0wLjQyOSwxLjE0MywwLDEuNTcxbDguMDQ3LDguMDQ3SDEuMTExICBDMC40OTIsMTQuNjI2LDAsMTUuMTE4LDAsMTUuNzM3YzAsMC42MTksMC40OTIsMS4xMjcsMS4xMTEsMS4xMjdoMjYuNTU0bC04LjA0Nyw4LjAzMmMtMC40MjksMC40NDQtMC40MjksMS4xNTksMCwxLjU4NyAgYzAuNDQ0LDAuNDQ0LDEuMTU5LDAuNDQ0LDEuNTg3LDBsOS45NTItOS45NTJjMC40NDQtMC40MjksMC40NDQtMS4xNDMsMC0xLjU3MUwyMS4yMDUsNS4wMDd6IiBmaWxsPSIjMDA2REYwIi8+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+Cjwvc3ZnPgo=");
}
.calendar-root[data-v-3fced53c],
.calendar-title[data-v-3fced53c] {
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
}
.calendar-right-to-left[data-v-3fced53c] {
  margin-left: -460px;
}
.calendar[data-v-3fced53c] {
  display: block;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  width: 700px;
  font-size: 12px;
  height: 300px;
  box-shadow: -3px 4px 12px -1px #ccc;
  background: #fff;
  position: absolute;
  z-index: 9;
}
.calendar-head h2[data-v-3fced53c] {
  padding: 20px 0 0 20px;
  margin: 0;
}
.close[data-v-3fced53c]:hover {
  cursor: pointer;
}
.close[data-v-3fced53c]{
  float: right;
  padding: 0 10px;
  margin-top: -35px;
  font-size: 32px;
  font-weight: normal;
}
.calendar ul[data-v-3fced53c] {
  list-style-type: none;
}
.calendar-wrap[data-v-3fced53c] {
  display: inline-block;
  float: left;
  width: 75%;
  padding: 10px;
}
.calendar-range[data-v-3fced53c] {
  float: left;
  padding: 0 12px;
  border-left: 1px solid #ccc;
  margin: -2px;
}
.calendar-left-mobile[data-v-3fced53c] {
  width: 100% !important;
}
.calendar_month_left[data-v-3fced53c],
.calendar_month_right[data-v-3fced53c] {
  float: left;
  width: 43%;
  padding: 10px;
  margin: 5px;
}
.calendar_weeks[data-v-3fced53c] {
  margin: 0;
  padding: 10px 0;
  width: auto;
}
.calendar_weeks li[data-v-3fced53c] {
  display: inline-block;
  width: 13.6%;
  color: #999;
  text-align: center;
}
.calendar_days[data-v-3fced53c] {
  margin: 0;
  padding: 0;
}
.calendar_days li[data-v-3fced53c] {
  display: inline-block;
  width: 13.6%;
  color: #333;
  text-align: center;
  cursor: pointer;
  line-height: 2em;
}
.calendar_preset li[data-v-3fced53c] {
  line-height: 2.6em;
  width: auto;
  display: block;
}
.calendar_days li[data-v-3fced53c]:hover {
  background: #eee;
  color: #000;
}
li.calendar_days--disabled[data-v-3fced53c]{
   pointer-events: none;
}
li.calendar_days_selected[data-v-3fced53c] {
  background: #005a82;
  color: #fff;
}
li.calendar_days_in-range[data-v-3fced53c] {
  background: #0096d9;
  color: #fff;
}
.calendar_preset[data-v-3fced53c] {
  padding: 0;
}
.calendar_preset li.calendar_preset-ranges[data-v-3fced53c] {
  padding: 0 30px 0 10px;
  margin-bottom: 5px;
  cursor: pointer;
  margin-top: 1px;
}
.calendar_preset li.calendar_preset-ranges[data-v-3fced53c]:hover {
  background: #eee;
}
.calendar-mobile[data-v-3fced53c] {
  width: 260px;
  z-index: 1;
  box-shadow: none;
}
.calendar-range-mobile[data-v-3fced53c] {
  width: 90%;
  padding: 2px;
  border-left: none;
  margin: -20px 0;
}
.calendar-btn-apply[data-v-3fced53c] {
  width: 100%;
  background: #f7931e;
  color: #fff;
  border: none;
  padding: 5px;
  font-size: 14px;
}
`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 314
(module) {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ },

/***/ 601
(module) {

"use strict";


module.exports = function (i) {
  return i[1];
};

/***/ },

/***/ 639
(module, exports, __webpack_require__) {

var __WEBPACK_AMD_DEFINE_RESULT__;(function (main) {
  'use strict';

  /**
   * Parse or format dates
   * @class fecha
   */
  var fecha = {};
  var token = /d{1,4}|M{1,4}|YY(?:YY)?|S{1,3}|Do|ZZ|([HhMsDm])\1?|[aA]|"[^"]*"|'[^']*'/g;
  var twoDigits = /\d\d?/;
  var threeDigits = /\d{3}/;
  var fourDigits = /\d{4}/;
  var word = /[0-9]*['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+|[\u0600-\u06FF\/]+(\s*?[\u0600-\u06FF]+){1,2}/i;
  var literal = /\[([^]*?)\]/gm;
  var noop = function () {
  };

  function shorten(arr, sLen) {
    var newArr = [];
    for (var i = 0, len = arr.length; i < len; i++) {
      newArr.push(arr[i].substr(0, sLen));
    }
    return newArr;
  }

  function monthUpdate(arrName) {
    return function (d, v, i18n) {
      var index = i18n[arrName].indexOf(v.charAt(0).toUpperCase() + v.substr(1).toLowerCase());
      if (~index) {
        d.month = index;
      }
    };
  }

  function pad(val, len) {
    val = String(val);
    len = len || 2;
    while (val.length < len) {
      val = '0' + val;
    }
    return val;
  }

  var dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var monthNamesShort = shorten(monthNames, 3);
  var dayNamesShort = shorten(dayNames, 3);
  fecha.i18n = {
    dayNamesShort: dayNamesShort,
    dayNames: dayNames,
    monthNamesShort: monthNamesShort,
    monthNames: monthNames,
    amPm: ['am', 'pm'],
    DoFn: function DoFn(D) {
      return D + ['th', 'st', 'nd', 'rd'][D % 10 > 3 ? 0 : (D - D % 10 !== 10) * D % 10];
    }
  };

  var formatFlags = {
    D: function(dateObj) {
      return dateObj.getDate();
    },
    DD: function(dateObj) {
      return pad(dateObj.getDate());
    },
    Do: function(dateObj, i18n) {
      return i18n.DoFn(dateObj.getDate());
    },
    d: function(dateObj) {
      return dateObj.getDay();
    },
    dd: function(dateObj) {
      return pad(dateObj.getDay());
    },
    ddd: function(dateObj, i18n) {
      return i18n.dayNamesShort[dateObj.getDay()];
    },
    dddd: function(dateObj, i18n) {
      return i18n.dayNames[dateObj.getDay()];
    },
    M: function(dateObj) {
      return dateObj.getMonth() + 1;
    },
    MM: function(dateObj) {
      return pad(dateObj.getMonth() + 1);
    },
    MMM: function(dateObj, i18n) {
      return i18n.monthNamesShort[dateObj.getMonth()];
    },
    MMMM: function(dateObj, i18n) {
      return i18n.monthNames[dateObj.getMonth()];
    },
    YY: function(dateObj) {
      return String(dateObj.getFullYear()).substr(2);
    },
    YYYY: function(dateObj) {
      return pad(dateObj.getFullYear(), 4);
    },
    h: function(dateObj) {
      return dateObj.getHours() % 12 || 12;
    },
    hh: function(dateObj) {
      return pad(dateObj.getHours() % 12 || 12);
    },
    H: function(dateObj) {
      return dateObj.getHours();
    },
    HH: function(dateObj) {
      return pad(dateObj.getHours());
    },
    m: function(dateObj) {
      return dateObj.getMinutes();
    },
    mm: function(dateObj) {
      return pad(dateObj.getMinutes());
    },
    s: function(dateObj) {
      return dateObj.getSeconds();
    },
    ss: function(dateObj) {
      return pad(dateObj.getSeconds());
    },
    S: function(dateObj) {
      return Math.round(dateObj.getMilliseconds() / 100);
    },
    SS: function(dateObj) {
      return pad(Math.round(dateObj.getMilliseconds() / 10), 2);
    },
    SSS: function(dateObj) {
      return pad(dateObj.getMilliseconds(), 3);
    },
    a: function(dateObj, i18n) {
      return dateObj.getHours() < 12 ? i18n.amPm[0] : i18n.amPm[1];
    },
    A: function(dateObj, i18n) {
      return dateObj.getHours() < 12 ? i18n.amPm[0].toUpperCase() : i18n.amPm[1].toUpperCase();
    },
    ZZ: function(dateObj) {
      var o = dateObj.getTimezoneOffset();
      return (o > 0 ? '-' : '+') + pad(Math.floor(Math.abs(o) / 60) * 100 + Math.abs(o) % 60, 4);
    }
  };

  var parseFlags = {
    D: [twoDigits, function (d, v) {
      d.day = v;
    }],
    Do: [new RegExp(twoDigits.source + word.source), function (d, v) {
      d.day = parseInt(v, 10);
    }],
    M: [twoDigits, function (d, v) {
      d.month = v - 1;
    }],
    YY: [twoDigits, function (d, v) {
      var da = new Date(), cent = +('' + da.getFullYear()).substr(0, 2);
      d.year = '' + (v > 68 ? cent - 1 : cent) + v;
    }],
    h: [twoDigits, function (d, v) {
      d.hour = v;
    }],
    m: [twoDigits, function (d, v) {
      d.minute = v;
    }],
    s: [twoDigits, function (d, v) {
      d.second = v;
    }],
    YYYY: [fourDigits, function (d, v) {
      d.year = v;
    }],
    S: [/\d/, function (d, v) {
      d.millisecond = v * 100;
    }],
    SS: [/\d{2}/, function (d, v) {
      d.millisecond = v * 10;
    }],
    SSS: [threeDigits, function (d, v) {
      d.millisecond = v;
    }],
    d: [twoDigits, noop],
    ddd: [word, noop],
    MMM: [word, monthUpdate('monthNamesShort')],
    MMMM: [word, monthUpdate('monthNames')],
    a: [word, function (d, v, i18n) {
      var val = v.toLowerCase();
      if (val === i18n.amPm[0]) {
        d.isPm = false;
      } else if (val === i18n.amPm[1]) {
        d.isPm = true;
      }
    }],
    ZZ: [/([\+\-]\d\d:?\d\d|Z)/, function (d, v) {
      if (v === 'Z') v = '+00:00';
      var parts = (v + '').match(/([\+\-]|\d\d)/gi), minutes;

      if (parts) {
        minutes = +(parts[1] * 60) + parseInt(parts[2], 10);
        d.timezoneOffset = parts[0] === '+' ? minutes : -minutes;
      }
    }]
  };
  parseFlags.dd = parseFlags.d;
  parseFlags.dddd = parseFlags.ddd;
  parseFlags.DD = parseFlags.D;
  parseFlags.mm = parseFlags.m;
  parseFlags.hh = parseFlags.H = parseFlags.HH = parseFlags.h;
  parseFlags.MM = parseFlags.M;
  parseFlags.ss = parseFlags.s;
  parseFlags.A = parseFlags.a;


  // Some common format strings
  fecha.masks = {
    default: 'ddd MMM DD YYYY HH:mm:ss',
    shortDate: 'M/D/YY',
    mediumDate: 'MMM D, YYYY',
    longDate: 'MMMM D, YYYY',
    fullDate: 'dddd, MMMM D, YYYY',
    shortTime: 'HH:mm',
    mediumTime: 'HH:mm:ss',
    longTime: 'HH:mm:ss.SSS'
  };

  /***
   * Format a date
   * @method format
   * @param {Date|number} dateObj
   * @param {string} mask Format of the date, i.e. 'mm-dd-yy' or 'shortDate'
   */
  fecha.format = function (dateObj, mask, i18nSettings) {
    var i18n = i18nSettings || fecha.i18n;

    if (typeof dateObj === 'number') {
      dateObj = new Date(dateObj);
    }

    if (Object.prototype.toString.call(dateObj) !== '[object Date]' || isNaN(dateObj.getTime())) {
      throw new Error('Invalid Date in fecha.format');
    }

    mask = fecha.masks[mask] || mask || fecha.masks['default'];

    var literals = [];

    // Make literals inactive by replacing them with ??
    mask = mask.replace(literal, function($0, $1) {
      literals.push($1);
      return '??';
    });
    // Apply formatting rules
    mask = mask.replace(token, function ($0) {
      return $0 in formatFlags ? formatFlags[$0](dateObj, i18n) : $0.slice(1, $0.length - 1);
    });
    // Inline literal values back into the formatted value
    return mask.replace(/\?\?/g, function() {
      return literals.shift();
    });
  };

  /**
   * Parse a date string into an object, changes - into /
   * @method parse
   * @param {string} dateStr Date string
   * @param {string} format Date parse format
   * @returns {Date|boolean}
   */
  fecha.parse = function (dateStr, format, i18nSettings) {
    var i18n = i18nSettings || fecha.i18n;

    if (typeof format !== 'string') {
      throw new Error('Invalid format in fecha.parse');
    }

    format = fecha.masks[format] || format;

    // Avoid regular expression denial of service, fail early for really long strings
    // https://www.owasp.org/index.php/Regular_expression_Denial_of_Service_-_ReDoS
    if (dateStr.length > 1000) {
      return false;
    }

    var isValid = true;
    var dateInfo = {};
    format.replace(token, function ($0) {
      if (parseFlags[$0]) {
        var info = parseFlags[$0];
        var index = dateStr.search(info[0]);
        if (!~index) {
          isValid = false;
        } else {
          dateStr.replace(info[0], function (result) {
            info[1](dateInfo, result, i18n);
            dateStr = dateStr.substr(index + result.length);
            return result;
          });
        }
      }

      return parseFlags[$0] ? '' : $0.slice(1, $0.length - 1);
    });

    if (!isValid) {
      return false;
    }

    var today = new Date();
    if (dateInfo.isPm === true && dateInfo.hour != null && +dateInfo.hour !== 12) {
      dateInfo.hour = +dateInfo.hour + 12;
    } else if (dateInfo.isPm === false && +dateInfo.hour === 12) {
      dateInfo.hour = 0;
    }

    var date;
    if (dateInfo.timezoneOffset != null) {
      dateInfo.minute = +(dateInfo.minute || 0) - +dateInfo.timezoneOffset;
      date = new Date(Date.UTC(dateInfo.year || today.getFullYear(), dateInfo.month || 0, dateInfo.day || 1,
        dateInfo.hour || 0, dateInfo.minute || 0, dateInfo.second || 0, dateInfo.millisecond || 0));
    } else {
      date = new Date(dateInfo.year || today.getFullYear(), dateInfo.month || 0, dateInfo.day || 1,
        dateInfo.hour || 0, dateInfo.minute || 0, dateInfo.second || 0, dateInfo.millisecond || 0);
    }
    return date;
  };

  /* istanbul ignore next */
  if ( true && module.exports) {
    module.exports = fecha;
  } else if (true) {
    !(__WEBPACK_AMD_DEFINE_RESULT__ = (function () {
      return fecha;
    }).call(exports, __webpack_require__, exports, module),
		__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else // removed by dead control flow
{}
})(this);


/***/ },

/***/ 462
(module, __unused_webpack_exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(825);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.id, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = (__webpack_require__(534)/* ["default"] */ .A)
var update = add("54dfd78a", content, false, {});
// Hot Module Replacement
if(false) // removed by dead control flow
{}

/***/ },

/***/ 534
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ addStylesClient)
});

;// ./node_modules/vue-style-loader/lib/listToStyles.js
/**
 * Translates the list format produced by css-loader into something
 * easier to manipulate.
 */
function listToStyles (parentId, list) {
  var styles = []
  var newStyles = {}
  for (var i = 0; i < list.length; i++) {
    var item = list[i]
    var id = item[0]
    var css = item[1]
    var media = item[2]
    var sourceMap = item[3]
    var part = {
      id: parentId + ':' + i,
      css: css,
      media: media,
      sourceMap: sourceMap
    }
    if (!newStyles[id]) {
      styles.push(newStyles[id] = { id: id, parts: [part] })
    } else {
      newStyles[id].parts.push(part)
    }
  }
  return styles
}

;// ./node_modules/vue-style-loader/lib/addStylesClient.js
/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
  Modified by Evan You @yyx990803
*/



var hasDocument = typeof document !== 'undefined'

if (typeof DEBUG !== 'undefined' && DEBUG) {
  if (!hasDocument) {
    throw new Error(
    'vue-style-loader cannot be used in a non-browser environment. ' +
    "Use { target: 'node' } in your Webpack config to indicate a server-rendering environment."
  ) }
}

/*
type StyleObject = {
  id: number;
  parts: Array<StyleObjectPart>
}

type StyleObjectPart = {
  css: string;
  media: string;
  sourceMap: ?string
}
*/

var stylesInDom = {/*
  [id: number]: {
    id: number,
    refs: number,
    parts: Array<(obj?: StyleObjectPart) => void>
  }
*/}

var head = hasDocument && (document.head || document.getElementsByTagName('head')[0])
var singletonElement = null
var singletonCounter = 0
var isProduction = false
var noop = function () {}
var options = null
var ssrIdKey = 'data-vue-ssr-id'

// Force single-tag solution on IE6-9, which has a hard limit on the # of <style>
// tags it will allow on a page
var isOldIE = typeof navigator !== 'undefined' && /msie [6-9]\b/.test(navigator.userAgent.toLowerCase())

function addStylesClient (parentId, list, _isProduction, _options) {
  isProduction = _isProduction

  options = _options || {}

  var styles = listToStyles(parentId, list)
  addStylesToDom(styles)

  return function update (newList) {
    var mayRemove = []
    for (var i = 0; i < styles.length; i++) {
      var item = styles[i]
      var domStyle = stylesInDom[item.id]
      domStyle.refs--
      mayRemove.push(domStyle)
    }
    if (newList) {
      styles = listToStyles(parentId, newList)
      addStylesToDom(styles)
    } else {
      styles = []
    }
    for (var i = 0; i < mayRemove.length; i++) {
      var domStyle = mayRemove[i]
      if (domStyle.refs === 0) {
        for (var j = 0; j < domStyle.parts.length; j++) {
          domStyle.parts[j]()
        }
        delete stylesInDom[domStyle.id]
      }
    }
  }
}

function addStylesToDom (styles /* Array<StyleObject> */) {
  for (var i = 0; i < styles.length; i++) {
    var item = styles[i]
    var domStyle = stylesInDom[item.id]
    if (domStyle) {
      domStyle.refs++
      for (var j = 0; j < domStyle.parts.length; j++) {
        domStyle.parts[j](item.parts[j])
      }
      for (; j < item.parts.length; j++) {
        domStyle.parts.push(addStyle(item.parts[j]))
      }
      if (domStyle.parts.length > item.parts.length) {
        domStyle.parts.length = item.parts.length
      }
    } else {
      var parts = []
      for (var j = 0; j < item.parts.length; j++) {
        parts.push(addStyle(item.parts[j]))
      }
      stylesInDom[item.id] = { id: item.id, refs: 1, parts: parts }
    }
  }
}

function createStyleElement () {
  var styleElement = document.createElement('style')
  styleElement.type = 'text/css'
  head.appendChild(styleElement)
  return styleElement
}

function addStyle (obj /* StyleObjectPart */) {
  var update, remove
  var styleElement = document.querySelector('style[' + ssrIdKey + '~="' + obj.id + '"]')

  if (styleElement) {
    if (isProduction) {
      // has SSR styles and in production mode.
      // simply do nothing.
      return noop
    } else {
      // has SSR styles but in dev mode.
      // for some reason Chrome can't handle source map in server-rendered
      // style tags - source maps in <style> only works if the style tag is
      // created and inserted dynamically. So we remove the server rendered
      // styles and inject new ones.
      styleElement.parentNode.removeChild(styleElement)
    }
  }

  if (isOldIE) {
    // use singleton mode for IE9.
    var styleIndex = singletonCounter++
    styleElement = singletonElement || (singletonElement = createStyleElement())
    update = applyToSingletonTag.bind(null, styleElement, styleIndex, false)
    remove = applyToSingletonTag.bind(null, styleElement, styleIndex, true)
  } else {
    // use multi-style-tag mode in all other cases
    styleElement = createStyleElement()
    update = applyToTag.bind(null, styleElement)
    remove = function () {
      styleElement.parentNode.removeChild(styleElement)
    }
  }

  update(obj)

  return function updateStyle (newObj /* StyleObjectPart */) {
    if (newObj) {
      if (newObj.css === obj.css &&
          newObj.media === obj.media &&
          newObj.sourceMap === obj.sourceMap) {
        return
      }
      update(obj = newObj)
    } else {
      remove()
    }
  }
}

var replaceText = (function () {
  var textStore = []

  return function (index, replacement) {
    textStore[index] = replacement
    return textStore.filter(Boolean).join('\n')
  }
})()

function applyToSingletonTag (styleElement, index, remove, obj) {
  var css = remove ? '' : obj.css

  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = replaceText(index, css)
  } else {
    var cssNode = document.createTextNode(css)
    var childNodes = styleElement.childNodes
    if (childNodes[index]) styleElement.removeChild(childNodes[index])
    if (childNodes.length) {
      styleElement.insertBefore(cssNode, childNodes[index])
    } else {
      styleElement.appendChild(cssNode)
    }
  }
}

function applyToTag (styleElement, obj) {
  var css = obj.css
  var media = obj.media
  var sourceMap = obj.sourceMap

  if (media) {
    styleElement.setAttribute('media', media)
  }
  if (options.ssrId) {
    styleElement.setAttribute(ssrIdKey, obj.id)
  }

  if (sourceMap) {
    // https://developer.chrome.com/devtools/docs/javascript-debugging
    // this makes source maps inside style tags work properly in Chrome
    css += '\n/*# sourceURL=' + sourceMap.sources[0] + ' */'
    // http://stackoverflow.com/a/26603875
    css += '\n/*# sourceMappingURL=data:application/json;base64,' + btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))) + ' */'
  }

  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild)
    }
    styleElement.appendChild(document.createTextNode(css))
  }
}


/***/ },

/***/ 562
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE__562__;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/concatenation wrap */
/******/ 	// wrap a concatenated module body as a lazy, memoized accessor; mod is
/******/ 	// set before the body runs so re-entrant calls (require cycles) observe
/******/ 	// the partial exports like Node.js
/******/ 	__webpack_require__.cw = (body) => {
/******/ 		var mod;
/******/ 		return () => {
/******/ 			if (body) {
/******/ 				var fn = body;
/******/ 				body = 0;
/******/ 				mod = { exports: {} };
/******/ 				fn.call(mod.exports, mod, mod.exports);
/******/ 			}
/******/ 			return mod.exports;
/******/ 		};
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
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ RangedatePicker)
});

// MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper_namespaceFn = /*#__PURE__*/__webpack_require__.cw((__unused_webpack_module, exports) => {
var __webpack_unused_export__;

__webpack_unused_export__ = ({ value: true });
// runtime helper for setting properties on components
// in a tree-shakable way
exports.A = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
        target[key] = val;
    }
    return target;
};

});

;// ./node_modules/@babel/runtime/helpers/esm/typeof.js
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
;
;// ./node_modules/@babel/runtime/helpers/esm/toPrimitive.js

function toPrimitive(t, e) {
  if ("object" != _typeof(t) || !t) return t;
  var r;
  if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
    var i = r.call(t, e || "default");
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === e ? String : Number)(t);
}
;
;// ./node_modules/@babel/runtime/helpers/esm/toPropertyKey.js


function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}
;
;// ./node_modules/@babel/runtime/helpers/esm/defineProperty.js

function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[r] = t, e;
}
;
// EXTERNAL MODULE: external {"commonjs":"vue","commonjs2":"vue","amd":"vue","root":"Vue","window":"Vue"}
var external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_ = __webpack_require__(562);
;// ./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[6].use[0]!./src/RangedatePicker.vue?vue&type=template&id=3fced53c&scoped=true


var _hoisted_1 = {
  "class": "calendar-root"
};
var _hoisted_2 = {
  key: 0,
  "class": "calendar-head"
};
var _hoisted_3 = {
  "class": "calendar-wrap"
};
var _hoisted_4 = {
  "class": "months-text"
};
var _hoisted_5 = ["innerHTML", "onClick"];
var _hoisted_6 = {
  key: 1,
  "class": "calendar_month_right"
};
var _hoisted_7 = {
  "class": "months-text"
};
var _hoisted_8 = ["innerHTML", "onClick"];
var _hoisted_9 = {
  "class": "calendar_preset"
};
var _hoisted_10 = ["onClick"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)("div", _hoisted_1, [(0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("div", {
    "class": "input-date",
    onClick: _cache[0] || (_cache[0] = function ($event) {
      return _ctx.toggleCalendar();
    })
  }, (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.toDisplayString)(_ctx.getDateString(_ctx.dateRange.start)) + " - " + (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.toDisplayString)(_ctx.getDateString(_ctx.dateRange.end)), 1 /* TEXT */), _ctx.isOpen ? ((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)("div", {
    key: 0,
    "class": (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.normalizeClass)(["calendar", {
      'calendar-mobile ': _ctx.isCompact,
      'calendar-right-to-left': _ctx.isRighttoLeft
    }])
  }, [!_ctx.isCompact ? ((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)("div", _hoisted_2, [(0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("h2", null, (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.toDisplayString)(_ctx.captions.title), 1 /* TEXT */), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("i", {
    "class": "close",
    onClick: _cache[1] || (_cache[1] = function ($event) {
      return _ctx.toggleCalendar();
    })
  }, "×")])) : (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createCommentVNode)("v-if", true), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("div", _hoisted_3, [_ctx.showMonth ? ((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)("div", {
    key: 0,
    "class": (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.normalizeClass)(["calendar_month_left", {
      'calendar-left-mobile': _ctx.isCompact
    }])
  }, [(0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("div", _hoisted_4, [(0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("i", {
    "class": "left",
    onClick: _cache[2] || (_cache[2] = function () {
      return _ctx.goPrevMonth && _ctx.goPrevMonth.apply(_ctx, arguments);
    })
  }), _ctx.isCompact ? ((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)("i", {
    key: 0,
    "class": "right",
    onClick: _cache[3] || (_cache[3] = function () {
      return _ctx.goNextMonth && _ctx.goNextMonth.apply(_ctx, arguments);
    })
  })) : (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createCommentVNode)("v-if", true), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createTextVNode)(" " + (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.toDisplayString)(_ctx.monthsLocale[_ctx.activeMonthStart] + ' ' + _ctx.activeYearStart), 1 /* TEXT */)]), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("ul", {
    "class": (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.normalizeClass)(_ctx.s.daysWeeks)
  }, [((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(true), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)(external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.Fragment, null, (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.renderList)(_ctx.shortDaysLocale, function (item) {
    return (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)("li", {
      key: item
    }, (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.toDisplayString)(item), 1 /* TEXT */);
  }), 128 /* KEYED_FRAGMENT */))], 2 /* CLASS */), ((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)(external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.Fragment, null, (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.renderList)(6, function (r) {
    return (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("ul", {
      "class": (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.normalizeClass)([_ctx.s.days]),
      key: r
    }, [((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(true), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)(external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.Fragment, null, (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.renderList)(_ctx.numOfDays, function (i) {
      return (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)("li", {
        "class": (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.normalizeClass)([_defineProperty(_defineProperty(_defineProperty({}, _ctx.s.daysSelected, _ctx.isDateSelected(r, i, 'first', _ctx.startMonthDay, _ctx.endMonthDate)), _ctx.s.daysInRange, _ctx.isDateInRange(r, i, 'first', _ctx.startMonthDay, _ctx.endMonthDate)), _ctx.s.dateDisabled, _ctx.isDateDisabled(r, i, _ctx.startMonthDay, _ctx.endMonthDate))]),
        key: i,
        innerHTML: _ctx.getDayCell(r, i, _ctx.startMonthDay, _ctx.endMonthDate),
        onClick: function onClick($event) {
          return _ctx.selectFirstItem(r, i);
        }
      }, null, 10 /* CLASS, PROPS */, _hoisted_5);
    }), 128 /* KEYED_FRAGMENT */))], 2 /* CLASS */);
  }), 64 /* STABLE_FRAGMENT */))], 2 /* CLASS */)) : (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createCommentVNode)("v-if", true), !_ctx.isCompact ? ((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)("div", _hoisted_6, [(0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("div", _hoisted_7, [(0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createTextVNode)((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.toDisplayString)(_ctx.monthsLocale[_ctx.startNextActiveMonth] + ' ' + _ctx.activeYearEnd) + " ", 1 /* TEXT */), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("i", {
    "class": "right",
    onClick: _cache[4] || (_cache[4] = function () {
      return _ctx.goNextMonth && _ctx.goNextMonth.apply(_ctx, arguments);
    })
  })]), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("ul", {
    "class": (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.normalizeClass)(_ctx.s.daysWeeks)
  }, [((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(true), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)(external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.Fragment, null, (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.renderList)(_ctx.shortDaysLocale, function (item) {
    return (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)("li", {
      key: item
    }, (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.toDisplayString)(item), 1 /* TEXT */);
  }), 128 /* KEYED_FRAGMENT */))], 2 /* CLASS */), ((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)(external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.Fragment, null, (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.renderList)(6, function (r) {
    return (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("ul", {
      "class": (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.normalizeClass)([_ctx.s.days]),
      key: r
    }, [((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(true), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)(external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.Fragment, null, (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.renderList)(_ctx.numOfDays, function (i) {
      return (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)("li", {
        "class": (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.normalizeClass)([_defineProperty(_defineProperty(_defineProperty({}, _ctx.s.daysSelected, _ctx.isDateSelected(r, i, 'second', _ctx.startNextMonthDay, _ctx.endNextMonthDate)), _ctx.s.daysInRange, _ctx.isDateInRange(r, i, 'second', _ctx.startNextMonthDay, _ctx.endNextMonthDate)), _ctx.s.dateDisabled, _ctx.isDateDisabled(r, i, _ctx.startNextMonthDay, _ctx.endNextMonthDate))]),
        key: i,
        innerHTML: _ctx.getDayCell(r, i, _ctx.startNextMonthDay, _ctx.endNextMonthDate),
        onClick: function onClick($event) {
          return _ctx.selectSecondItem(r, i);
        }
      }, null, 10 /* CLASS, PROPS */, _hoisted_8);
    }), 128 /* KEYED_FRAGMENT */))], 2 /* CLASS */);
  }), 64 /* STABLE_FRAGMENT */))])) : (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createCommentVNode)("v-if", true)]), !_ctx.showMonth || !_ctx.isCompact ? ((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)("div", {
    key: 1,
    "class": (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.normalizeClass)(["calendar-range", {
      'calendar-range-mobile ': _ctx.isCompact
    }])
  }, [(0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("ul", _hoisted_9, [((0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(true), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)(external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.Fragment, null, (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.renderList)(_ctx.finalPresetRanges, function (item, idx) {
    return (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.openBlock)(), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementBlock)("li", {
      "class": (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.normalizeClass)(["calendar_preset-ranges", {
        'active-preset': _ctx.presetActive === item.label
      }]),
      key: idx,
      onClick: function onClick($event) {
        return _ctx.updatePreset(item);
      }
    }, (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.toDisplayString)(item.label), 11 /* TEXT, CLASS, PROPS */, _hoisted_10);
  }), 128 /* KEYED_FRAGMENT */)), (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("li", null, [(0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createElementVNode)("button", {
    "class": "calendar-btn-apply",
    onClick: _cache[5] || (_cache[5] = function ($event) {
      return _ctx.setDateValue();
    })
  }, (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.toDisplayString)(_ctx.captions.ok_button), 1 /* TEXT */)])])], 2 /* CLASS */)) : (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createCommentVNode)("v-if", true)], 2 /* CLASS */)) : (0,external_commonjs_vue_commonjs2_vue_amd_vue_root_Vue_window_Vue_.createCommentVNode)("v-if", true)]);
}
;// ./src/RangedatePicker.vue?vue&type=template&id=3fced53c&scoped=true

// EXTERNAL MODULE: ./node_modules/fecha/fecha.js
var fecha = __webpack_require__(639);
var fecha_default = /*#__PURE__*/__webpack_require__.n(fecha);
;// ./node_modules/babel-loader/lib/index.js!./src/js/rangedate-picker.js?vue&type=script&lang=js&external

var defaultConfig = {};
var defaultI18n = 'EN';
var availableMonths = {
  EN: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ES: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
  ID: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
  FR: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
  GA: ['Eanáir', 'Feabhra', 'Márta', 'Aibreán', 'Bealtaine', 'Meitheamh', 'Lúil', 'Lúnasa', 'Meán Fómhair', 'Deireadh Fómhair', 'Samhain', 'Nollaig'],
  NL: ['Januari', 'Februari', 'Maart', 'April', 'Mei', 'Juni', 'Juli', 'Augustus', 'September', 'Oktober', 'November', 'December']
};
var availableShortDays = {
  EN: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  ES: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sab'],
  ID: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
  FR: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
  GA: ['Dom', 'Lua', 'Mái', 'Céa', 'Déa', 'hAo', 'Sat'],
  NL: ['Zon', 'Maa', 'Din', 'Woe', 'Don', 'Vri', 'Zat']
};
var presetRangeLabel = {
  EN: {
    today: 'Today',
    thisMonth: 'This Month',
    lastMonth: 'Last Month',
    lastSevenDays: 'Last 7 Days',
    lastThirtyDays: 'Last 30 Days'
  },
  ES: {
    today: 'Hoy',
    thisMonth: 'Este Mes',
    lastMonth: 'Último Mes',
    lastSevenDays: 'Últimos 7 Días',
    lastThirtyDays: 'Últimos 30 Días'
  },
  ID: {
    today: 'Hari ini',
    thisMonth: 'Bulan ini',
    lastMonth: 'Bulan lalu',
    lastSevenDays: '7 Hari Terakhir',
    lastThirtyDays: '30 Hari Terakhir'
  },
  FR: {
    today: "Aujourd'hui",
    thisMonth: 'Ce Mois',
    lastMonth: 'Mois Dernier',
    lastSevenDays: '7 Derniers Jours',
    lastThirtyDays: '30 Derniers Jours'
  },
  GA: {
    today: "Innui",
    thisMonth: 'Mí',
    lastMonth: 'Mí ó Shin',
    lastSevenDays: 'Na 7 Lá Seo Caite',
    lastThirtyDays: 'Na 30 Lá Seo Caite'
  },
  NL: {
    today: 'Vandaag',
    thisMonth: 'Deze Maand',
    lastMonth: 'Afgelopen Maand',
    lastSevenDays: 'Laatste 7 Dagen',
    lastThirtyDays: 'Laatste 30 Dagen'
  }
};
var defaultCaptions = {
  'title': 'Choose Dates',
  'ok_button': 'Apply'
};
var defaultStyle = {
  daysWeeks: 'calendar_weeks',
  days: 'calendar_days',
  daysSelected: 'calendar_days_selected',
  daysInRange: 'calendar_days_in-range',
  firstDate: 'calendar_month_left',
  secondDate: 'calendar_month_right',
  presetRanges: 'calendar_preset-ranges',
  dateDisabled: 'calendar_days--disabled'
};
var defaultPresets = function defaultPresets() {
  var i18n = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : defaultI18n;
  return {
    today: function today() {
      var n = new Date();
      var startToday = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 0, 0);
      var endToday = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 23, 59);
      return {
        label: presetRangeLabel[i18n].today,
        active: false,
        dateRange: {
          start: startToday,
          end: endToday
        }
      };
    },
    thisMonth: function thisMonth() {
      var n = new Date();
      var startMonth = new Date(n.getFullYear(), n.getMonth(), 2);
      var endMonth = new Date(n.getFullYear(), n.getMonth() + 1, 1);
      return {
        label: presetRangeLabel[i18n].thisMonth,
        active: false,
        dateRange: {
          start: startMonth,
          end: endMonth
        }
      };
    },
    lastMonth: function lastMonth() {
      var n = new Date();
      var startMonth = new Date(n.getFullYear(), n.getMonth() - 1, 2);
      var endMonth = new Date(n.getFullYear(), n.getMonth(), 1);
      return {
        label: presetRangeLabel[i18n].lastMonth,
        active: false,
        dateRange: {
          start: startMonth,
          end: endMonth
        }
      };
    }
    /* last7days: function () {
      // todo: fix how last N days is calculated since this is wrong and doesn't calculate properly due to start/end of months add/subtracting dates doesn't change the current month
      const n = new Date()
      const start = new Date(n.getFullYear(), n.getMonth(), n.getDate() - 6)
      const end = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1)
      return {
        label: presetRangeLabel[i18n].lastSevenDays,
        active: false,
        dateRange: {
          start: start,
          end: end
        }
      }
    },
    last30days: function () {
      // todo: fix how last N days is calculated since this is wrong and doesn't calculate properly due to start/end of months add/subtracting dates doesn't change the current month
      const n = new Date()
      const start = new Date(n.getFullYear(), n.getMonth(), n.getDate() - 29)
      const end = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1)
      return {
        label: presetRangeLabel[i18n].lastThirtyDays,
        active: false,
        dateRange: {
          start: start,
          end: end
        }
      }
    } */
  };
};
/* harmony default export */ const rangedate_pickervue_type_script_lang_js_external = ({
  name: 'vue-rangedate-picker',
  emits: ['selected'],
  props: {
    configs: {
      type: Object,
      "default": function _default() {
        return defaultConfig;
      }
    },
    i18n: {
      type: String,
      "default": defaultI18n
    },
    months: {
      type: Array,
      "default": function _default() {
        return null;
      }
    },
    shortDays: {
      type: Array,
      "default": function _default() {
        return null;
      }
    },
    // options for captions are: title, ok_button
    captions: {
      type: Object,
      "default": function _default() {
        return defaultCaptions;
      }
    },
    format: {
      type: String,
      "default": 'DD MMM YYYY'
    },
    styles: {
      type: Object,
      "default": function _default() {}
    },
    initRange: {
      type: Object,
      "default": function _default() {
        return null;
      }
    },
    startActiveMonth: {
      type: Number,
      "default": new Date().getMonth()
    },
    startActiveYear: {
      type: Number,
      "default": new Date().getFullYear()
    },
    presetRanges: {
      type: Object,
      "default": function _default() {
        return null;
      }
    },
    compact: {
      type: String,
      "default": 'false'
    },
    righttoleft: {
      type: String,
      "default": 'false'
    }
  },
  data: function data() {
    return {
      dateRange: {},
      numOfDays: 7,
      isFirstChoice: true,
      isOpen: false,
      presetActive: '',
      showMonth: false,
      activeMonthStart: this.startActiveMonth,
      activeYearStart: this.startActiveYear,
      activeYearEnd: this.startActiveYear
    };
  },
  created: function created() {
    if (this.initRange) {
      this.dateRange = this.initRange;
    }
    if (this.isCompact) {
      this.isOpen = true;
    }
    if (this.activeMonthStart === 11) this.activeYearEnd = this.activeYearStart + 1;
  },
  watch: {
    startNextActiveMonth: function startNextActiveMonth(value) {
      if (value === 0) this.activeYearEnd = this.activeYearStart + 1;
    }
  },
  computed: {
    monthsLocale: function monthsLocale() {
      return this.months || availableMonths[this.i18n];
    },
    shortDaysLocale: function shortDaysLocale() {
      return this.shortDays || availableShortDays[this.i18n];
    },
    s: function s() {
      return Object.assign({}, defaultStyle, this.styles);
    },
    startMonthDay: function startMonthDay() {
      return new Date(this.activeYearStart, this.activeMonthStart, 1).getDay();
    },
    startNextMonthDay: function startNextMonthDay() {
      return new Date(this.activeYearStart, this.startNextActiveMonth, 1).getDay();
    },
    endMonthDate: function endMonthDate() {
      return new Date(this.activeYearEnd, this.startNextActiveMonth, 0).getDate();
    },
    endNextMonthDate: function endNextMonthDate() {
      return new Date(this.activeYearEnd, this.activeMonthStart + 2, 0).getDate();
    },
    startNextActiveMonth: function startNextActiveMonth() {
      return this.activeMonthStart >= 11 ? 0 : this.activeMonthStart + 1;
    },
    finalPresetRanges: function finalPresetRanges() {
      var tmp = {};
      var presets = this.presetRanges || defaultPresets(this.i18n);
      for (var i in presets) {
        var item = presets[i];
        var plainItem = item;
        if (typeof item === 'function') {
          plainItem = item();
        }
        tmp[i] = plainItem;
      }
      return tmp;
    },
    isCompact: function isCompact() {
      return this.compact === 'true';
    },
    isRighttoLeft: function isRighttoLeft() {
      return this.righttoleft === 'true';
    }
  },
  methods: {
    toggleCalendar: function toggleCalendar() {
      if (this.isCompact) {
        this.showMonth = !this.showMonth;
        return;
      }
      this.isOpen = !this.isOpen;
      this.showMonth = !this.showMonth;
      return;
    },
    getDateString: function getDateString(date) {
      var format = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : this.format;
      if (!date) {
        return null;
      }
      var dateparse = new Date(Date.parse(date));
      return fecha_default().format(new Date(dateparse.getFullYear(), dateparse.getMonth(), dateparse.getDate() - 1), format);
    },
    getDayIndexInMonth: function getDayIndexInMonth(r, i, startMonthDay) {
      var date = this.numOfDays * (r - 1) + i;
      return date - startMonthDay;
    },
    getDayCell: function getDayCell(r, i, startMonthDay, endMonthDate) {
      var result = this.getDayIndexInMonth(r, i, startMonthDay);
      // bound by > 0 and < last day of month
      return result > 0 && result <= endMonthDate ? result : '&nbsp;';
    },
    getNewDateRange: function getNewDateRange(result, activeMonth, activeYear) {
      var newData = {};
      var key = 'start';
      if (!this.isFirstChoice) {
        key = 'end';
      } else {
        newData['end'] = null;
      }
      var resultDate = new Date(activeYear, activeMonth, result);
      if (!this.isFirstChoice && resultDate < this.dateRange.start) {
        this.isFirstChoice = false;
        return {
          start: resultDate
        };
      }

      // toggle first choice
      this.isFirstChoice = !this.isFirstChoice;
      newData[key] = resultDate;
      return newData;
    },
    selectFirstItem: function selectFirstItem(r, i) {
      var result = this.getDayIndexInMonth(r, i, this.startMonthDay) + 1;
      this.dateRange = Object.assign({}, this.dateRange, this.getNewDateRange(result, this.activeMonthStart, this.activeYearStart));
      if (this.dateRange.start && this.dateRange.end) {
        this.presetActive = '';
        if (this.isCompact) {
          this.showMonth = false;
        }
      }
    },
    selectSecondItem: function selectSecondItem(r, i) {
      var result = this.getDayIndexInMonth(r, i, this.startNextMonthDay) + 1;
      this.dateRange = Object.assign({}, this.dateRange, this.getNewDateRange(result, this.startNextActiveMonth, this.activeYearEnd));
      if (this.dateRange.start && this.dateRange.end) {
        this.presetActive = '';
      }
    },
    isDateSelected: function isDateSelected(r, i, key, startMonthDay, endMonthDate) {
      var result = this.getDayIndexInMonth(r, i, startMonthDay) + 1;
      if (result < 2 || result > endMonthDate + 1) return false;
      var currDate = null;
      if (key === 'first') {
        currDate = new Date(this.activeYearStart, this.activeMonthStart, result);
      } else {
        currDate = new Date(this.activeYearEnd, this.startNextActiveMonth, result);
      }
      return this.dateRange.start && this.dateRange.start.getTime() === currDate.getTime() || this.dateRange.end && this.dateRange.end.getTime() === currDate.getTime();
    },
    isDateInRange: function isDateInRange(r, i, key, startMonthDay, endMonthDate) {
      var result = this.getDayIndexInMonth(r, i, startMonthDay) + 1;
      if (result < 2 || result > endMonthDate + 1) return false;
      var currDate = null;
      if (key === 'first') {
        currDate = new Date(this.activeYearStart, this.activeMonthStart, result);
      } else {
        currDate = new Date(this.activeYearEnd, this.startNextActiveMonth, result);
      }
      return this.dateRange.start && this.dateRange.start.getTime() < currDate.getTime() && this.dateRange.end && this.dateRange.end.getTime() > currDate.getTime();
    },
    isDateDisabled: function isDateDisabled(r, i, startMonthDay, endMonthDate) {
      var result = this.getDayIndexInMonth(r, i, startMonthDay);
      // bound by > 0 and < last day of month
      return !(result > 0 && result <= endMonthDate);
    },
    goPrevMonth: function goPrevMonth() {
      var prevMonth = new Date(this.activeYearStart, this.activeMonthStart, 0);
      this.activeMonthStart = prevMonth.getMonth();
      this.activeYearStart = prevMonth.getFullYear();
      this.activeYearEnd = prevMonth.getFullYear();
    },
    goNextMonth: function goNextMonth() {
      var nextMonth = new Date(this.activeYearEnd, this.startNextActiveMonth, 1);
      this.activeMonthStart = nextMonth.getMonth();
      this.activeYearStart = nextMonth.getFullYear();
      this.activeYearEnd = nextMonth.getFullYear();
    },
    updatePreset: function updatePreset(item) {
      this.presetActive = item.label;
      this.dateRange = item.dateRange;
      // update start active month
      this.activeMonthStart = this.dateRange.start.getMonth();
      this.activeYearStart = this.dateRange.start.getFullYear();
      this.activeYearEnd = this.dateRange.end.getFullYear();
    },
    setDateValue: function setDateValue() {
      this.$emit('selected', this.dateRange);
      if (!this.isCompact) {
        this.toggleCalendar();
      }
    }
  }
});
;// ./src/js/rangedate-picker.js?vue&type=script&lang=js&external
 
// EXTERNAL MODULE: ./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-2.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[6].use[0]!./src/RangedatePicker.vue?vue&type=style&index=0&id=3fced53c&lang=css&scoped=true
var RangedatePickervue_type_style_index_0_id_3fced53c_lang_css_scoped_true = __webpack_require__(462);
;// ./src/RangedatePicker.vue?vue&type=style&index=0&id=3fced53c&lang=css&scoped=true

;// ./node_modules/vue-loader/dist/exportHelper.js
exportHelper_namespaceFn();

;// ./src/RangedatePicker.vue







const __exports__ = /*#__PURE__*/(0,exportHelper_namespaceFn().A)(rangedate_pickervue_type_script_lang_js_external, [['render',render],['__scopeId',"data-v-3fced53c"]])

/* harmony default export */ const RangedatePicker = (__exports__);
})();

__webpack_exports__ = __webpack_exports__["default"];
/******/ 	return __webpack_exports__;
/******/ })()
;
});