export interface Config {
  responsiveScreenWidth: number;
  responsiveScreenHeight: number;
  baseUrl: string;
  apiKey: string;
  defaultApiKey: string;
  defaultSecretKey: string;
  secretKey: string;
  nonProdApiKey: string;
  nonProdSecretKey: string;
  nonProdIntBaseUrl: string;
  nonProdQaBaseUrl: string;
  paymentIntegration: string;
  merchantId: string;
}

export interface Resources {
  authorisations: string;
  transactions: string;
  fundings: string;
  paymentLinks: string;
  statements: string;
}

export interface State {
  linkIds: string;
}

export const config: Config = {
  responsiveScreenWidth: 600,
  responsiveScreenHeight: 600,
  baseUrl: "https://prod.emea.api.fiservapps.com/sandbox/exp/v1",
  apiKey: "config-apiKey",
  defaultApiKey: "Sxrp8BDCTY3FqekgVIj4GX8Ukdjb67SG",
  defaultSecretKey: "OP3K96BPYbJg8AGxeB03Kgh6zeI2dkYLkMfMdeEdMAe",
  secretKey: "config-secretKey",
  nonProdApiKey: "config-nonProdApiKey",
  nonProdSecretKey: "config-nonProdSecretKey",
  nonProdIntBaseUrl: "https://int.emea.api.fiservapps.com/sandbox/exp/v1",
  nonProdQaBaseUrl: "https://qa.emea.api.fiservapps.com/exp/v1",
  paymentIntegration: "config-paymentIntegration",
  merchantId: "config-merchantId",
}

export const resources: Resources = {
  authorisations: "authorisations",
  transactions: "transactions",
  fundings: "fundings",
  paymentLinks: "payment-links",
  statements: "statements",
}

export const state: State = {
  linkIds: "state-linkIds",
}
