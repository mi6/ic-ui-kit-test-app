import View from "../View.tsx";
import { render, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";

describe("View component", () => {
  let container: HTMLElement;
  beforeEach(async () => {
    const renderResult = render(<View />);
    container = renderResult.container;
  });

  afterEach(() => {
    jest.restoreAllMocks();
    localStorage.removeItem("formValues");
  });
  it("renders", async () => {
    expect(container).not.toBeNull();
  });

  it("displays the correct content", async () => {
    const dataTable = await waitFor(() =>
      container.querySelector("ic-data-table"),
    );
    expect(dataTable).not.toBeNull();
  });

  it("displays the first subscription row", async () => {
    await waitFor(() => {
      const firstRow = container
        .querySelector("ic-data-table")
        ?.shadowRoot?.querySelectorAll("tr")[1];
      expect(firstRow).toHaveTextContent(/Coffee lover/i);
    });
  });

  it("includes the saved subscription in the data table", async () => {
    localStorage.setItem(
      "formValues",
      JSON.stringify({
        detailForm: { name: "jane doe", contact: ["Email", "Sms"] },
        coffeeForm: { grind: "filter", variety: "liberica", size: "500" },
        checkoutForm: { dateToStart: "2030-11-01T23:00:00.000Z" },
      }),
    );
    const { container: savedView } = render(<View />);

    await waitFor(() => {
      const table = savedView.querySelector("ic-data-table") as
        | (HTMLElement & { data?: unknown[] })
        | null;
      expect(table?.data).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            name: "Jane doe",
            grind: "Filter",
            variety: "Liberica",
            size: "500g",
            contactBy: "Email, Sms",
          }),
        ]),
      );
    });
  });
});
