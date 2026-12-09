'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	jsonToExcel: { path: "/rest/json_to_excel", method: "POST" },
	base64ToImage: { path: "/rest/base64_to_image", method: "POST" },
};

/** JSON 데이터 엑셀 변환 */
function jsonToExcel(input, options) {
	return request(OPS.jsonToExcel, input, options);
}

/** base64 이미지 변환 */
function base64ToImage(input, options) {
	return request(OPS.base64ToImage, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		jsonToExcel: bind(jsonToExcel),
		base64ToImage: bind(base64ToImage),
	};
}

module.exports = jsonToExcel;
module.exports.default = jsonToExcel;
Object.assign(module.exports, { jsonToExcel, base64ToImage, createClient, ApickError });
