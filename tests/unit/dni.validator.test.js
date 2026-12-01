// Tests unitarios de isValidDni (regla 1).
// Los casos están en la Tabla 4 del enunciado. Es una función pura: misma entrada, mismo resultado. No necesita mocks.

const isValidDni = require("../../src/utils/dni.validator");
const expectCookies = require("supertest/lib/cookies");

describe("isValidDni", () => {
  //test.todo("escribid aquí vuestros tests");
 /* beforeEach(() => {
    repository.reset();
  });*/

  //validos
  test("Valid dni returns true", () =>{
    const dni = "12345678Z";
    const result = isValidDni(dni);
    expect(result).toBe(true);
  })
  test("Valid dni returns true", () =>{
    const dni = "87654321X";
    const result = isValidDni(dni);
    expect(result).toBe(true);
  })
  test("Valid dni returns true", () =>{
    const dni = "00000000T";
    const result = isValidDni(dni);
    expect(result).toBe(true);
  })
  //valido 2
  test("Valid dni returns true", () =>{
    const dni = "12345678z";
    const result = isValidDni(dni);
    expect(result).toBe(true);
  })
// invalido 3
  test("Valid dni returns true", () =>{
    const dni = "12345678A";
    const result = isValidDni(dni);
    expect(result).toBe(false);
  })
  // invalido 4
  test("Valid dni returns true", () =>{
    const dni = "1234567Z";
    const result = isValidDni(dni);
    expect(result).toBe(false);
  })
  test("Valid dni returns true", () =>{
    const dni = "123456789Z";
    const result = isValidDni(dni);
    expect(result).toBe(false);
  })
// invalido 5
  test("Valid dni returns true", () =>{
    const dni = "12345678";
    const result = isValidDni(dni);
    expect(result).toBe(false);
  })
  test("Valid dni returns true", () =>{
    const dni = "null";
    const result = isValidDni(dni);
    expect(result).toBe(false);
  })
  test("Valid dni returns true", () =>{
    const dni = "undefined";
    const result = isValidDni(dni);
    expect(result).toBe(false);
  })
  

  

});
