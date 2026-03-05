import { describe, expect, test } from "vitest";
import { giphyApi } from "./giphy.api";

describe('giphyApi', () => {

    test('api should be configured correctly',()=> {

        const params = giphyApi.defaults.params; 
        const lang = 'es';
        const apiKey = import.meta.env.VITE_GIPHY_API_KEY;

        expect(giphyApi.defaults.baseURL).toBe('/giphy/v1/gifs');
        expect(params.lang).toBe(lang);
        expect(params.api_key).toBe(apiKey);

        expect(params).toEqual({
            lang:'es',
            api_key:import.meta.env.VITE_GIPHY_API_KEY,
        })

    });

});