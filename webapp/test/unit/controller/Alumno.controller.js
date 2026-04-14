/*global QUnit*/

sap.ui.define([
	"alumno/controller/Alumno.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Alumno Controller");

	QUnit.test("I should test the Alumno controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
