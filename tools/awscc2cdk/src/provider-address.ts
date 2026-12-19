/** Registry source of the awscc provider the bindings are generated from: cdktn-io's distribution. */
export const AWSCC_SOURCE = "cdktn-io/awscc";
/** Key of that provider in `terraform providers schema -json` and in `provider_versions`. */
export const AWSCC_FQPN = `registry.terraform.io/${AWSCC_SOURCE}`;
/**
 * Version constraint the provider class declares, as `terraformProvider: "hashicorp/awscc@~> 1.0"` does for the
 * prebuilt binding. Rendered only when the schema has no exact version; with one, core's class pins that version.
 */
export const AWSCC_VERSION_CONSTRAINT = "~> 1.0";
