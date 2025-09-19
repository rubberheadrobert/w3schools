import { Locator, expect } from '@playwright/test';

export abstract class Option {
  constructor(protected locator: Locator) {}
  abstract selectAndVerify(): Promise<void>;
}

export class Radio extends Option {
  private allRadioButtons: Locator[];

  constructor(locator: Locator, allRadioButtons: Locator[]) {
    super(locator);
    this.allRadioButtons = allRadioButtons;
  }

  async selectAndVerify(): Promise<void> {
    await expect(this.locator).toBeVisible();
    await this.locator.check();
    await expect(this.locator).toBeChecked();

    for (const btn of this.allRadioButtons) {
      if (btn !== this.locator) {
        await expect(btn).not.toBeChecked();
      }
    }
  }
}

export class Checkbox extends Option {
  async selectAndVerify(): Promise<void> {
    await expect(this.locator).toBeVisible();
    await this.locator.check();
    await expect(this.locator).toBeChecked();
  }
}
