import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBenuaOptions, fetchKecamatanOptions, fetchKelurahanOptions, fetchKotaOptions, fetchNegaraOptions, fetchProvinsiOptions, fetchWilayahOptions } from '@/pages/leads/store/leadsViewSlice';

export const useRegionData = () => {
    const dispatch = useDispatch();
    const { provinsiOptions, kotaOptions, kecamatanOptions, kelurahanOptions,wilayahOptions,benuaOptions,negaraOptions, formData } = useSelector((state) => state.leadsview);
    
    useEffect(() => {
        dispatch(fetchProvinsiOptions());
        dispatch(fetchWilayahOptions());
        dispatch(fetchBenuaOptions());
        
    }, [dispatch]);

    useEffect(() => {
        if (formData.provinsi) {
            dispatch(fetchKotaOptions(formData.provinsi));
        } 
    }, [dispatch, formData.provinsi]);

    useEffect(() => {
        if (formData.kota) {
            dispatch(fetchKecamatanOptions(formData.kota));
        } 
    }, [dispatch, formData.kota]);

    useEffect(() => {
        if (formData.kecamatan) {
            dispatch(fetchKelurahanOptions(formData.kecamatan));
        } 
    }, [dispatch, formData.kecamatan]);
    useEffect(() => {
        if (formData.benua) {
            dispatch(fetchNegaraOptions(formData.benua));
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