import type { CategoryDetail, CredentialDetail, CredentialSearchResult, ExportCategory, ProblemDetails, UserProfile, ValidationProblemDetails } from "./responseType.js"

export type ErrorData = Extensions | Errors | Regular

export interface Extensions extends SharedErrorData {
    errorType: 'extensions'
    extensions: Partial<Record<string, number>>
}

interface Errors extends SharedErrorData {
    errorType: 'errors'
    errors: Partial<Record<string, string[]>>
}

interface Regular extends SharedErrorData {
    errorType: 'regular'
}

interface SharedErrorData {
    status: number,
    title: string,
    detail: string,
}


export type ServiceResult<T> = 
    | { valid: true, status: number, data: T }
    | { valid: false, status: number, data: ProblemDetails | ValidationProblemDetails | undefined }

export type HandlerResult<T = unknown> = 
    | { valid: true, data: T }
    | { valid: false, data: ErrorData | null }

export type ResponseFor = {
    "get-user": UserProfile,
    "post-new-user": UserProfile,
    "allCategories": string,
    "create-category": CategoryDetail,
    "get-category": CategoryDetail,
    "edit-category": void,
    "delete-category": void,
    "export-categories": ExportCategory[],
    "getAllCredentials": CredentialDetail[],
    "search-credential": CredentialSearchResult[],
    "get-credential": CredentialDetail,
    "edit-credential": void,
    "delete-credential": void,
    "allCredentials": string,
    "create-credential": CredentialDetail
};
