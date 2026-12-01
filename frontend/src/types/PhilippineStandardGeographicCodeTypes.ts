export type PSGCodeRequest = {
    regionCode: string;
    provinceCode: string;
    municipalityCode: string;
}

export type PSGCDropdownProps = {
    setAddressDetail: (value: string) => void;
}