import { 
  createApi, fetchBaseQuery,
  type BaseQueryFn, type FetchArgs, type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import type { 
  AdminStats, 
  AuthResponse, 
  Product, 
  ProductInput, 
  User, 
  Analytics 
} from "@/lib/types";
import { useAuthStore } from "./auth-store";

const rawBaseQuery = fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL,
    prepareHeaders: (headers) => {
        const token = useAuthStore.getState().token;
       if (token) headers.set("authorization", `Bearer ${token}`);
        return headers;
    },
});

// An expired or invalid token logs the user out everywhere 
const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extra) => {
    const result = await rawBaseQuery(args, api, extra);
    if (result.error?.status === 401 && useAuthStore.getState().token) {
       console.warn("401 from:", typeof args === "string" ? args : args.url);
      useAuthStore.getState().logout();
    }
    return result;
};

type Credentials = { email: string; password: string };


export const api = createApi({
    reducerPath: "api",
    baseQuery,
    tagTypes: ["Product", "Stats"],
    endpoints: (b) => ({
      signin: b.mutation<AuthResponse, Credentials>({
       query: (body) => ({ url: "/auth/signin", method: "POST", body}),
      }),
      signup: b.mutation<AuthResponse, Credentials & { firstName?: string; lastName?: string }>({
        query: (body) => ({ url: "/auth/signup", method: "POST", body }),
      }),
      getMe: b.query<User, void>({ query: () => "/auth/me" }),
      
      getProducts: b.query<Product[], void>({ 
        query: () => "/products", providesTags: ["Product"] 
    }),
      getProduct: b.query<Product, string>({ 
         query: (slug) => `/products/${slug}`, providesTags: ["Product"] 
    }),
      createProduct: b.mutation<Product, ProductInput>({
       query: (body) => ({ url: "/products", method: "POST", body }),
       invalidatesTags: ["Product", "Stats"],
      }),
      updateProduct: b.mutation<Product, { id: number } & Partial<ProductInput>>({
        query: ({ id, ...body }) => ({ url: `/products/${id}`, method: "PATCH", body }),
        invalidatesTags: ["Product", "Stats"],
      }),
      deleteProduct: b.mutation<{ deleted: boolean }, number>({
         query: (id) => ({ url: `/products/${id}`, method: "DELETE" }),
         invalidatesTags: ["Product", "Stats"],
      }),
      uploadImage: b.mutation<unknown, { id: number; file: File }>({
        query: ({ id, file }) => {
          const body = new FormData();
          body.append("file", file); // must match FileInterceptor('file')
          return { url: `/products/${id}/images`, method: "POST", body };
        },
        invalidatesTags: ["Product"],
      }),
      deleteImage: b.mutation<{ deleted: boolean }, { productId: number; imageId: number }>({
        query: ({ productId, imageId }) => ({ url: `/products/${productId}/images/${imageId}`, method: "DELETE" }),
        invalidatesTags: ["Product"],
      }),

      getStats: b.query<AdminStats, void>({ 
        query: () => "/admin/stats", 
        providesTags: ["Stats"] 
     }),
      getAnalytics: b.query<Analytics, number>({
        query: (days) => `/admin/analytics?days=${days}`,
        providesTags: ["Stats"],
      }),
    }),
});

export const {
  useSigninMutation, useSignupMutation, useGetMeQuery,
  useGetProductsQuery, useGetProductQuery,
  useCreateProductMutation, useUpdateProductMutation, useDeleteProductMutation,
  useUploadImageMutation, useDeleteImageMutation, useGetStatsQuery, useGetAnalyticsQuery
} = api;