export const maskMoney = (value: string): string => {
    if (!value) return '';
    const onlyDigits = value.replace(/\D/g, '');
    if (!onlyDigits) return '';

    const numberValue = Number(onlyDigits) / 100;

    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(numberValue);
};