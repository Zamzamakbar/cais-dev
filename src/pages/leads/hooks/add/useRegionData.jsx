import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBenuaOptions, fetchKecamatanOptions, fetchKelurahanOptions, fetchKotaOptions, fetchNegaraOptions, fetchProvinsiOptions, fetchWilayahOptions } from '@/pages/leads/store/addLeadsSlice';

export const useRegionData = () => {
    const dispatch = useDispatch();
    const { provinsiOptions, kotaOptions, kecamatanOptions, kelurahanOptions,wilayahOptions,benuaOptions,negaraOptions, formData } = useSelector((state) => state.addleads);
    

    // Load semua data region secara berantai
    useEffect(() => {
        dispatch(fetchProvinsiOptions());
        dispatch(fetchWilayahOptions());
        dispatch(fetchBenuaOptions());
        
    }, [dispatch]);

    useEffect(() => {
        if (formData.provinsi) {
            dispatch(fetchKotaOptions(formData.provinsi));
        } else {
            // Reset data turunan jika provinsi dihapus
            dispatch(fetchKotaOptions(null));
        }
    }, [dispatch, formData.provinsi]);

    useEffect(() => {
        if (formData.kota) {
            dispatch(fetchKecamatanOptions(formData.kota));
        } else {
            dispatch(fetchKecamatanOptions(null));
        }
    }, [dispatch, formData.kota]);

    useEffect(() => {
        if (formData.kecamatan) {
            dispatch(fetchKelurahanOptions(formData.kecamatan));
        } else {
            dispatch(fetchKelurahanOptions(null));
        }
    }, [dispatch, formData.kecamatan]);
    useEffect(() => {
        if (formData.benua) {
            dispatch(fetchNegaraOptions(formData.benua));
        } else {
            dispatch(fetchNegaraOptions(null));
        }
    }, [dispatch, formData.benua]);

    return {
        provinsiOptions,
        kotaOptions, 
        kecamatanOptions,
        kelurahanOptions,
        wilayahOptions,
        benuaOptions,
        negaraOptions
    };
};