//logic for calculator, uses state machine to handle calculations

export class Calculator {
  private currentValue: string = "0";
  private previousValue: string = "";
  private operator: string | null = null;
  private waitingForNextNumber: boolean = false;

  public handleButtonPress(value: string): string {
    if (!isNaN(Number(value))) {
      return this.inputDigit(value);
    }

    switch (value) {
      case ".":
        return this.inputDecimal();

      case "+":
      case "-":
      case "×":
      case "÷":
        return this.inputOperator(value);

      case "=":
        return this.calculate();

      case "C":
        return this.clear();

      case "⌫":
        return this.backspace();

      default:
        return this.currentValue;
    }
  }

  private inputDigit(digit: string): string {
    if (this.waitingForNextNumber) {
      this.currentValue = digit;
      this.waitingForNextNumber = false;
    } else {
      this.currentValue =
        this.currentValue === "0" ? digit : this.currentValue + digit;
    }

    return this.currentValue;
  }

  private inputDecimal(): string {
    if (this.waitingForNextNumber) {
      this.currentValue = "0.";
      this.waitingForNextNumber = false;
      return this.currentValue;
    }

    if (!this.currentValue.includes(".")) {
      this.currentValue += ".";
    }

    return this.currentValue;
  }

  private inputOperator(nextOperator: string): string {
    if (this.operator && !this.waitingForNextNumber) {
      this.calculate();
    }

    this.previousValue = this.currentValue;
    this.operator = nextOperator;
    this.waitingForNextNumber = true;

    return this.currentValue;
  }

  private calculate(): string {
    if (!this.operator || this.previousValue === "") {
      return this.currentValue;
    }

    const prev = parseFloat(this.previousValue);
    const current = parseFloat(this.currentValue);

    let result = 0;

    switch (this.operator) {
      case "+":
        result = prev + current;
        break;

      case "-":
        result = prev - current;
        break;

      case "×":
        result = prev * current;
        break;

      case "÷":
        if (current === 0) {
          this.clear();
          return "Error";
        }

        result = prev / current;
        break;
    }

    this.currentValue = Number(result.toFixed(10)).toString();
    this.previousValue = "";
    this.operator = null;
    this.waitingForNextNumber = false;

    return this.currentValue;
  }

  private clear(): string {
    this.currentValue = "0";
    this.previousValue = "";
    this.operator = null;
    this.waitingForNextNumber = false;

    return this.currentValue;
  }

  private backspace(): string {
    if (this.waitingForNextNumber) {
      return this.currentValue;
    }

    if (this.currentValue.length <= 1) {
      this.currentValue = "0";
    } else {
      this.currentValue = this.currentValue.slice(0, -1);
    }

    return this.currentValue;
  }

  public getDisplay(): string {
    return this.currentValue;
  }
}
