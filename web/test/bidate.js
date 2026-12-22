import { expect } from "chai";
import { BiDate } from "../src/types/BiDate.js";

describe("BiDate", () => {
  it("converts a rough month to the middle of that month", () => {
    const date = new BiDate("April 2027", null).toDate();

    expect(date).to.deep.equal(new Date(2027, 3, 15));
  });
});
