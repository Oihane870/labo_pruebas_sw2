// Tests del servicio (reglas 1-4 y 8), con el repositorio y el reloj simulados.
// Los casos están en la Tabla 6 del enunciado.
jest.mock("../../src/repositories/votes.repository");
jest.mock("../../src/utils/clock");

const repository = require("../../src/repositories/votes.repository");
const clock = require("../../src/utils/clock");
const service = require("../../src/services/election.service");
const expectCookies = require("supertest/lib/cookies");

describe("Election service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // clearAllMocks borra las llamadas, pero NO los mockReturnValue:
    // conviene dejar aquí el estado de partida de cada mock.
    repository.hasVoted.mockReturnValue(false);
    // Hora por defecto: colegios abiertos. Cambiadla en los tests que lo necesiten.
    clock.now.mockReturnValue(new Date("2026-12-06T12:00:00+01:00"));
  });

  test.todo("escribid aquí vuestros tests");
// caso 1
  test("invalid returns: Invalid DNI"), () =>{
    const result = vote({ dni: "00000000X", candidateId:"latxa" })
    expect(result).toThrow("Invalid DNI save" )

  }
  // caso 2
  test("invalid returns: { message: ..."), () =>{
    const result = vote({ dni: "12345678Z", candidateId:"latxa" })
    expect(result).toBe({ message: "Vote registered", candidateId: "latxa" }
 )

  }
  //caso 3
  test("invalid returns: Invalid DNI"), () =>{
    const result =vote({ dni: "12345678Z", candidateId: "latxa" })
    expect(result).toThrow("Voting is closed" )

  }
  //caso 4
  test("invalid returns: Invalid DNI"), () =>{
    const result =vote({ dni: "12345678Z", candidateId:"latxa" })

    expect(result).toThrow("Voting is closed")

  }
  //caso 5
  test("invalid returns: Invalid DNI"), () =>{
    const result = vote({ dni: "12345678Z", candidateId: "perplexity" })

    expect(result).toThrow("Unknown candidate save" )

  }
  // caso 6
  test("invalid returns: Invalid DNI"), () =>{
    const result = vote({ dni: "12345678Z", candidateId: ""})
    expect(result).toBe({ message: "Voteregistered", candidateId: "" })

  }
  // caso 7
   test("invalid returns: Invalid DNI"), () =>{
    const result = vote({ dni: "12345678Z", candidateId: "latxa" })

    expect(result).toThrow( 'Already voted save' )

  }
  // caso 8
   test("invalid returns: Invalid DNI"), () =>{
    const result = vote({ dni: "12345678z", candidateId: "latxa" })
    expect(result).toBe("12345678Z")

  }
  //caso 9
   test("invalid returns: Invalid DNI"), () =>{
    const result = vote({ dni: "00000000X", candidateId: "latxa" })
    expect(result).toThrow("Voting is closed")

  }
  //caso 10
  test("invalid returns: Invalid DNI"), () =>{
    const result = getResults()
    expect(result).toThrow("Results not available yet")

  }
  //falta mockear las horas en todos

});
