import assert from "node:assert/strict";
import { test } from "node:test";
import { enlaceCorreo, enlaceLlamar, enlaceWhatsapp, telefonoInternacional } from "../formato";

test("un móvil español de 9 cifras lleva el prefijo 34", () => {
  assert.equal(telefonoInternacional("612 34 56 78"), "34612345678");
  assert.equal(enlaceLlamar("612345678"), "tel:+34612345678");
  assert.equal(enlaceWhatsapp("612345678"), "https://wa.me/34612345678");
});

test("un número con prefijo propio se respeta", () => {
  assert.equal(telefonoInternacional("+52 55 1234 5678"), "525512345678");
  assert.equal(telefonoInternacional("0034 612345678"), "34612345678");
});

test("sin número no hay enlace", () => {
  assert.equal(enlaceLlamar(null), null);
  assert.equal(enlaceWhatsapp("sin teléfono"), null);
});

test("solo se enlazan correos con forma de correo", () => {
  assert.equal(enlaceCorreo("hola@coach.es"), "mailto:hola@coach.es");
  assert.equal(enlaceCorreo("javascript:alert(1)"), null);
  assert.equal(enlaceCorreo("hola@coach.es?bcc=otro@x.com"), null);
  assert.equal(enlaceCorreo(null), null);
});
