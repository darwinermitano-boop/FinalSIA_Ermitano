import {
  capitalize,
  getAlpha2Code,
  countryExtractor,
  countryListLookup,
  getResponse
} from "./language_spoken";

it("converts array of country data objects to array of countries", () => {
  const inputObject = [
    { name: "Argentina", capital: "Buenos Aires" },
    { name: "Belize", capital: "Belmopan" },
    { name: "Bolivia", capital: "Sucre" },
  ];

  const actualValue = countryExtractor(inputObject);

  expect(actualValue[0]).toEqual("Argentina");
  expect(actualValue).toContain("Belize");
  expect(actualValue[2] === "Bolivia").toBe(true);
  expect(actualValue[3]).toBeUndefined();
});

jest.mock("./utils/http-request", () => ({
  __esModule: true,
  default: jest.fn()
}));
import httpRequest from "./utils/http-request";

it("returns a list of countries for a given language code", async () => {
  
  const mockResponse = {
    data: [
      { name: "Argentina", capital: "Buenos Aires" },
      { name: "Belize", capital: "Belmopan" },
      { name: "Bolivia", capital: "Sucre" },
    ]
  };

    httpRequest.mockResolvedValue(mockResponse);

    const result = await countryListLookup("es");

    expect(result).toEqual(["Argentina", "Belize", "Bolivia"]);
});


