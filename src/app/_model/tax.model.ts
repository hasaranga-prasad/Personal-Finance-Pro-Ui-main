export  interface taxSlabs{
  "taxConfigurationId": number;
  "lowerRange": number
  "upperRange":number
  "taxPercentage":number
}
export interface updateTaxConfiguration {
  "taxConfigurationId": any;
  "lowerRange": any
  "upperRange":any
  "taxPercentage":any
}
export interface getTaxConfiguration {
  "taxConfigurationId": any;
}
