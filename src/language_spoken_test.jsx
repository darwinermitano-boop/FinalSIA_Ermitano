// import the functions 
import {
  capitalize,
  getAlpha2Code,
  countryExtractor,
  countryListLookup,
  getResponse
} from "./language_spoken";

// Calling it() and test for turning country objects into only their names
it("converts array of country data objects to array of countries", () => {
    // sample input object
    const inputObject = [
    { name: "Argentina", capital: "Buenos Aires" },
    { name: "Belize", capital: "Belmopan" },
    { name: "Bolivia", capital: "Sucre" },
  ];

  // call the function with the input object
  const actualValue = countryExtractor(inputObject);

  // assert the output
  expect(actualValue[0]).toEqual("Argentina");
  expect(actualValue).toContain("Belize");
  expect(actualValue[2] === "Bolivia").toBe(true);
  expect(actualValue[3]).toBeUndefined();
});

  // Mock the http-request module
    jest.mock("./utils/http-request", () => ({
  __esModule: true,
  default: jest.fn()
}));

// Import the mocked httpRequest
import httpRequest from "./utils/http-request";

// Test for countryListLookup function
it("returns a list of countries for a given language code", async () => {
  
    // Mock response data
  const mockResponse = {
    data: [
      { name: "Argentina", capital: "Buenos Aires" },
      { name: "Belize", capital: "Belmopan" },
      { name: "Bolivia", capital: "Sucre" },
    ]
  };

    // Set up the mock to return the mock response
    httpRequest.mockResolvedValue(mockResponse);

    // Call the function
    const result = await countryListLookup("es");

    // Assert the output
    expect(result).toEqual(["Argentina", "Belize", "Bolivia"]);
});


