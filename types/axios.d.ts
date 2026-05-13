import "axios";

declare module "axios" {
  interface AxiosRequestConfig<D = unknown> {
    authToken?: string | null;
  }

  interface InternalAxiosRequestConfig<D = unknown> {
    authToken?: string | null;
  }
}
