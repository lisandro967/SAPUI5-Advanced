/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["alumno/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
