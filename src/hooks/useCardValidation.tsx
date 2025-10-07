import { type Card } from "../types";

type ValidatorFunction = (value: string) => string;

export const useCardValidation = () => {
    const fieldValidators: Record<keyof Card, ValidatorFunction> = {
        number: (value) => value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 '),
        holder: (value) => value.replace(/[^a-zA-Z\s]/g, '').toUpperCase(),
        exp_month: (value) => {
            const cleaned = value.replace(/\D/g, '');
            if (cleaned === '') return '';
            const monthNum = parseInt(cleaned);
            return monthNum > 12 ? '12' : cleaned;
        },
        exp_year: (value) => {
            const cleaned = value.replace(/\D/g, '');
            if (cleaned === '') return '';
            const currentYear = new Date().getFullYear() % 100;
            const yearNum = parseInt(cleaned);
            return yearNum < currentYear && cleaned.length === 2 ? currentYear.toString() : cleaned;
        },
        cvc: (value) => value.replace(/\D/g, '')
    }

    const validateAndFormat = (name: keyof Card, value: string): string => {
        const validator = fieldValidators[name];
        return validator(value);
    }

    return { validateAndFormat }
}