// Tests unitarios de filterByThreshold y allocateSeats (reglas 6 y 7).
// Los casos están en la Tabla 5 del enunciado. Son funciones puras: no necesitan mocks.
const { filterByThreshold, allocateSeats } = require("../../src/utils/dhondt");

describe("D'Hondt", () => {
  test.todo("escribid aquí vuestros tests");
//caso1
  test("valid splits return [chatgpt]",() =>{
    
    const result = filterByThreshold({ chatgpt: 98, latxa: 2}, 0, 3)
    expect(result).toEqual(["chatgpt"]);
  } )
//caso 2
  test("valid splits return [chatgpt, latxa]",() =>{
    
    const result = filterByThreshold({ chatgpt: 97, latxa: 3}, 0, 3)
    expect(result).toEqual(["chatgpt", "latxa"]);
  } )
  //caso 3
  test("valid splits return [chatgpt]",() =>{
    
    const result = filterByThreshold({ chatgpt: 60, latxa: 2}, 38, 3)

    expect(result).toEqual(["chatgpt"]);
  } )
  //caso 4
  test("valid splits return []",() =>{
    
    const result = filterByThreshold({}, 0, 3)

    expect(result).toEqual([]);
  } )

  test("valid splits return {}",() =>{
    
    const result = allocateSeats({}, 0, 7, 3)
    expect(result).toEqual({});
  } )
  //caso 5
test("valid splits return { chatgpt: 2, latxa: 1 }",() =>{
    
    const result = allocateSeats({ chatgpt: 100, latxa: 50}, 0, 3, 3)
    expect(result).toEqual({ chatgpt: 2, latxa: 1 });
  } )
//caso 6
  test("valid splits return { gemini: 0, claude: 1 }",() =>{
    
    const result = allocateSeats({ gemini: 10, claude: 10 },0, 1, 3)
    expect(result).toEqual({ gemini: 0, claude: 1 });
  } )
// caso 7
test("valid splits return { chatgpt: 4, claude: 2,deepseek: 1, gemini: 0,latxa: 0 }",() =>{
    
    const result = allocateSeats({ chatgpt: 40, claude: 25,deepseek: 20, gemini: 10, latxa: 5 }, 0,7, 3)
    expect(result).toEqual({ chatgpt: 4, claude: 2,deepseek: 1, gemini: 0,latxa: 0 });
  } )


});
