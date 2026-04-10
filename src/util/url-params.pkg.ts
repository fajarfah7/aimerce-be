export function getUrlParams(
    params: string | string[] | undefined,
): string | null {
    if (params === undefined) {
        return null;
    }
    if (Array.isArray(params)) {
        // if (params.length > 0 && params[0] !== undefined) {
        //     return params[0];
        // }
        // return null;
        // // THIS IS EQUAL WITH SCRIPT ABOVE
        return params[0] ?? null;
    }
    return params;
}
