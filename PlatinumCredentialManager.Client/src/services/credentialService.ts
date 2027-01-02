import http from "@/interceptors/http.js"
import sendingForm from "@/interceptors/sendingForm.js"
import type { ServiceResult } from "@/types/serviceType.js";
import type { AxiosResponse } from "axios";
import type { CredentialDetail, CredentialSearchResult, ProblemDetails, ValidationProblemDetails } from "@/types/responseType.js";
import axios from "axios";
import type { CredentialForm, SearchQuery } from "@/types/requestType.js";

export async function getAllCredentials(): Promise<ServiceResult<CredentialDetail[]> | undefined> {
    try{
        const response: AxiosResponse<CredentialDetail[], any, {}> = await http.get(`/creds`);
        const { data, status } = response;  
        return {
            data,
            status,
            valid: true,
        };
    } catch (err) {
        if (axios.isAxiosError<ProblemDetails | ValidationProblemDetails>(err)){
            console.log(err.status)
            console.error(err.response);
            return {
                status: Number(err.status),
                data: err.response?.data,
                valid: false
            }
        } else{
            throw(err);
        }
    }
}

export async function getCredential(credId: string | number): Promise<ServiceResult<CredentialDetail> | undefined>{
    try{
        const response: AxiosResponse<CredentialDetail, any, {}> = await http.get(`/creds/${credId}`);
        const { data, status } = response;  
        return {
            data,
            status,
            valid: true,
        };
    } catch (err) {
        if (axios.isAxiosError<ProblemDetails | ValidationProblemDetails>(err)){
            console.log(err.status)
            console.error(err.response);
            return {
                status: Number(err.status),
                data: err.response?.data,
                valid: false
            }
        } else{
            throw(err);
        }
    }
}

export async function postCredential(newData: CredentialForm): Promise<ServiceResult<CredentialDetail> | undefined>{
    try{
        const response: AxiosResponse<CredentialDetail, any, {}> = await http.post(`/creds`, newData);
        const { data, status } = response;  
        return {
            data,
            status,
            valid: true,
        };
    } catch (err) {
        if (axios.isAxiosError<ProblemDetails | ValidationProblemDetails>(err)){
            console.log(err.status)
            console.error(err.response);
            return {
                status: Number(err.status),
                data: err.response?.data,
                valid: false
            }
        } else{
            throw(err);
        }
    }
}

export async function putCredential(credId: string | number, changedData: CredentialForm): Promise<ServiceResult<void> | undefined>{
    try{
        const response: AxiosResponse<void, any, {}> = await http.put(`/creds/${credId}`, changedData);
        const { data, status } = response;  
        return {
            data,
            status,
            valid: true,
        };
    } catch (err) {
        if (axios.isAxiosError<ProblemDetails | ValidationProblemDetails>(err)){
            console.log(err.status)
            console.error(err.response);
            return {
                status: Number(err.status),
                data: err.response?.data,
                valid: false
            }
        } else{
            throw(err);
        }
    }
}

export async function deleteCredential(credId: string | number): Promise<ServiceResult<void> | undefined>{
    try {
        const response: AxiosResponse<void, any, {}> = await http.delete(`/creds/${credId}`);
        const { data, status } = response;  
        return {
            data,
            status,
            valid: true,
        };
    } catch (err) {
        if (axios.isAxiosError<ProblemDetails | ValidationProblemDetails>(err)){
            console.log(err.status)
            console.error(err.response);
            return {
                status: Number(err.status),
                data: err.response?.data,
                valid: false
            }
        } else{
            throw(err);
        }
    }
}

// https://axios.rest/pages/advanced/request-config => for query parameters
export async function searchCredential(queryParams: Partial<SearchQuery>): Promise<ServiceResult<CredentialSearchResult[]> | undefined>{
    try {
        const response: AxiosResponse<CredentialSearchResult[], any, {}> = await http.get(`/creds/search`, { params: queryParams });
        const { data, status } = response; 
        return {
            data,
            status,
            valid: true,
        };
    } catch (err) {
        if (axios.isAxiosError<ProblemDetails | ValidationProblemDetails>(err)){
            console.log(err.status)
            console.error(err.response);
            return {
                status: Number(err.status),
                data: err.response?.data,
                valid: false
            }
        } else{
            throw(err);
        }
    }
}

// https://stackoverflow.com/questions/47630163/axios-post-request-to-send-form-data
export async function importCredentials(file: File, categoryId: string | number): Promise<ServiceResult<string> | undefined>{
    try {
        let bodyFormData: FormData = new FormData();
        bodyFormData.append('file', file);

        const response: AxiosResponse<string, any, {}> = await sendingForm.post(`/creds/import/${categoryId}`, bodyFormData);
        const { data, status } = response;  
        return {
            data,
            status,
            valid: true,
        };
    } catch (err) {
        if (axios.isAxiosError<ProblemDetails | ValidationProblemDetails>(err)){
            console.log(err.status)
            console.error(err.response);
            return {
                status: Number(err.status),
                data: err.response?.data,
                valid: false
            }
        } else{
            throw(err);
        }
    }
}