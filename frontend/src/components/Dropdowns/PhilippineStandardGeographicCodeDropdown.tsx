import { useState, useEffect } from 'react';
import { Input } from '../../ui/form/Input';
import { Select } from '../../ui/form/Select';

import { useQueryGetRegionListHook } from '../../hooks/PhilippineStandardGeographicCode/useQueryGetRegionListHook';
import { useQueryGetProvinceListHook } from '../../hooks/PhilippineStandardGeographicCode/useQueryGetProvinceListHook';
import { useQueryGetMunicipalityListHook } from '../../hooks/PhilippineStandardGeographicCode/useQueryGetMunicipalityListHook';
import { useQueryGetBarangayListHook } from '../../hooks/PhilippineStandardGeographicCode/useQueryGetBarangayListHook';

import type { PSGCDropdownProps } from '../../types/PhilippineStandardGeographicCodeTypes';

export const PhilippineStandardGeographicCodeDropdown = ({ setAddressDetail }: PSGCDropdownProps) => {

    const [regionCode, setRegionCode] = useState<string>("");
    const [provinceCode, setProvinceCode] = useState<string>("");
    const [municipalityCode, setMunicipalityCode] = useState<string>("");
    const [barangayCode, setBarangayCode] = useState<string>("");

    const { data: regionList = [], isPending: isRegionListPending } = useQueryGetRegionListHook();
    const { data: provinceList = [], isPending: isProvinceListPending } = useQueryGetProvinceListHook({ regionCode });
    const { data: municipalityList = [], isPending: isMunicipalityListPending } = useQueryGetMunicipalityListHook({ provinceCode });
    const { data: barangayList = [], isPending: isBarangayListPending } = useQueryGetBarangayListHook({ provinceCode, municipalityCode });

    const region = regionList.find((region: { reg: number }) => String(region.reg) === regionCode);
    const province = provinceList.find((province: { prv: number }) => String(province.prv) === provinceCode);
    const municipality = municipalityList.find((municipality: { mun: number }) => String(municipality.mun) === municipalityCode);
    const barangay = barangayList.find((barangay: { bgy: number }) => String(barangay.bgy) === barangayCode);

    const fullAddress = barangay && municipality && province && region ? `${barangay.name}, ${municipality.name}, ${province.name}, ${region.name}` : "";

    useEffect(() => {
        setAddressDetail(fullAddress);
    }, [fullAddress, setAddressDetail]);

    return (
        <div className="mt-2 flex flex-col gap-2">
        {/* REGION */}
        <Select 
            value={regionCode} 
            disabled={isRegionListPending}
            onChange={
                (e) => {
                    setRegionCode(e.target.value);
                    setProvinceCode("");
                    setMunicipalityCode("");
                    setBarangayCode("");
                }
            } 
        >
            <option value="">
                {isRegionListPending ? 'Loading Regions...' : 'Select Region'}
            </option>

            {regionList.map((region: { code: string; name: string; reg: number }) => (
                <option key={region.code} value={region.reg}>
                    {region.name}
                </option>
            ))}
        </Select>

        {/* PROVINCE */}
        <Select 
            value={provinceCode}
            disabled={isProvinceListPending || !regionCode}
            onChange={
                (e) => {
                    setProvinceCode(e.target.value);
                    setMunicipalityCode("");
                    setBarangayCode("");
                }
            }
        >
            <option value="">
                {isProvinceListPending ? 'Loading Provinces...' : 'Select Province'}
            </option>

            {provinceList.map((province: { code: string; name: string; reg: number; prv: number }) => (
                <option key={province.code} value={province.prv}>
                    {province.name}
                </option>
            ))}
        </Select>

        {/* MUNICIPALITY */}
        {municipalityList.length === 0 && !isMunicipalityListPending ? (
            <Input
                type="text"
                placeholder="Enter Municipality Manually"
                className="mt-1 w-full p-3"
                value={municipalityCode}
                onChange={(e) => setMunicipalityCode(e.target.value)}
            />
        ) : (
            <Select
                value={municipalityCode}
                disabled={isMunicipalityListPending || !provinceCode}
                onChange={(e) => {
                    setMunicipalityCode(e.target.value);
                    setBarangayCode("");
                }}
            >
                <option value="">
                    {isMunicipalityListPending
                        ? "Loading Municipalities..."
                        : "Select Municipality"}
                </option>

                {municipalityList.map((municipality: {
                    code: string;
                    name: string;
                    mun: number;
                }) => (
                    <option key={municipality.code} value={municipality.mun}>
                        {municipality.name}
                    </option>
                ))}
            </Select>
        )}

        {/* BARANGAY */}
        {barangayList.length === 0 && !isBarangayListPending ? (
            <Input
                type="text"
                placeholder="Enter Barangay Manually"
                className="mt-1 w-full p-3"
                value={barangayCode}
                onChange={(e) => setBarangayCode(e.target.value)}
            />
        ) : (
            <Select
                value={barangayCode}
                onChange={(e) => setBarangayCode(e.target.value)}
                disabled={isBarangayListPending || !municipalityCode}
            >
                <option value="">
                    {isBarangayListPending
                        ? 'Loading Barangays...'
                        : 'Select Barangay'}
                </option>

                {barangayList.map((barangay: {
                    code: string;
                    name: string;
                    bgy: number;
                }) => (
                    <option key={barangay.code} value={barangay.bgy}>
                        {barangay.name}
                    </option>
                ))}
            </Select>
        )}
        
        </div>
    )
}