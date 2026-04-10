import Decimal from 'decimal.js';

export class Money {
    private readonly value: Decimal;

    constructor(amount: string | number | Decimal) {
        this.value = new Decimal(amount);
    }

    add(other: Money): Money {
        return new Money(this.value.plus(other.value));
    }

    subtract(other: Money): Money {
        return new Money(this.value.minus(other.value));
    }

    multiply(multiplier: number | string): Money {
        return new Money(this.value.mul(multiplier));
    }

    divide(divisor: number | string): Money {
        return new Money(this.value.div(divisor));
    }

    toString(): string {
        return this.value.toFixed(2);
    }

    toNumber(): number {
        return this.value.toNumber();
    }

    toDecimal(): Decimal {
        return this.value;
    }
}
