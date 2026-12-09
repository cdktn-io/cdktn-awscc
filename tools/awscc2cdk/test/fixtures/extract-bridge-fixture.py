#!/usr/bin/env python3
"""Deterministically extract bridge-mini.schema.json, the fixture of bridge-data.test.ts.

Input : ../../../../schemas/schema.json (full provider schema, gitignored; `pnpm schema:fetch`)
Output: ./bridge-mini.schema.json       (committed)

Each resource is copied verbatim from the real awscc schema minus `description` /
`description_kind`, keeping only the top-level attributes listed in RESOURCES (None = all). The
golden under golden/bridge-data and its coverage block reflect exactly this selection.

To change the fixture: edit RESOURCES, run `python3 extract-bridge-fixture.py`, then
`UPDATE_GOLDEN=1 pnpm jest bridge-data.test` and review the golden diff.
`--check` fails if the committed fixture differs from a fresh extraction.
"""
import argparse
import json
import os
import sys

FQPN = "registry.terraform.io/cdktn-io/awscc"

RESOURCES = {
    # composite CFN identifier [VpcCidrBlockId (renamed from Id), VpcId]
    "awscc_ec2_vpc_cidr_block": ["cidr_block", "id", "vpc_cidr_block_id", "vpc_id"],
    # cfnRefIdentifier (PublicIp) differs from the Cloud Control primaryIdentifier [PublicIp, AllocationId]
    "awscc_ec2_eip": None,
    # cfnRefIdentifier [ResourceId] differs from primaryIdentifier [RestApiId, ResourceId]
    "awscc_apigateway_resource": None,
    # writable top-level CFN `Id` (awscc: required session_id); identifier [Arn]; the `Id` property is the session id
    "awscc_glue_session": ["arn", "connections", "id", "role", "session_id", "tags"],
    # composite primaryIdentifier [CatalogId, Name] (aws-service-spec 0.1.222; [Id] before), so Ref is no longer `id`
    "awscc_glue_connection": ["catalog_id", "connection_input", "id", "name"],
    # primaryIdentifier is exactly [Id] with no renamed attribute: Ref/GetAtt Id is awscc's `id`
    # (the Cloud Control identifier); stable across aws-service-spec 0.1.222 to 0.1.240
    "awscc_sagemaker_experiment_trial_component": ["arn", "display_name", "id", "trial_component_name"],
    # awscc renames the reserved CFN property Provider to provider_name; Ref needs a curated override
    "awscc_codepipeline_custom_action_type": ["category", "custom_action_type_id", "id", "provider_name", "version"],
    # cfnRefIdentifier [EventBusName, Name] is composite with an optional part: Ref is conditional
    "awscc_events_rule": ["arn", "event_bus_name", "id", "name"],
    # decompose children of AWS::SQS::QueuePolicy / AWS::SNS::TopicPolicy
    "awscc_sqs_queue_inline_policy": None,
    "awscc_sns_topic_inline_policy": None,
    "awscc_iam_group_policy": None,
    "awscc_iam_instance_profile": ["arn", "id", "instance_profile_name", "roles"],
    "awscc_iam_managed_policy": [
        "attachment_count", "groups", "id", "managed_policy_name", "policy_arn", "policy_document", "roles", "users",
    ],
    "awscc_iam_oidc_provider": ["arn", "client_id_list", "id", "url"],
    "awscc_iam_role": [
        "arn", "assume_role_policy_document", "id", "managed_policy_arns", "policies", "role_id", "role_name", "tags",
    ],
    "awscc_iam_role_policy": None,
    "awscc_iam_user_policy": None,
}

HERE = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.abspath(os.path.join(HERE, "..", "..", "..", ".."))
SCHEMA = os.path.join(REPO_ROOT, "schemas", "schema.json")
OUT = os.path.join(HERE, "bridge-mini.schema.json")


def strip(x):
    if isinstance(x, dict):
        return {k: strip(v) for k, v in x.items() if k not in ("description", "description_kind")}
    if isinstance(x, list):
        return [strip(v) for v in x]
    return x


def build():
    with open(SCHEMA) as fh:
        full = json.load(fh)
    src = full["provider_schemas"][FQPN]["resource_schemas"]
    out = {}
    for name in sorted(RESOURCES):
        if name not in src:
            raise SystemExit("resource %s is not in %s" % (name, SCHEMA))
        res = strip(src[name])
        keep = RESOURCES[name]
        if keep is not None:
            attrs = res["block"]["attributes"]
            missing = [a for a in keep if a not in attrs]
            if missing:
                raise SystemExit("%s has no attribute(s) %s" % (name, missing))
            res["block"]["attributes"] = {a: attrs[a] for a in keep}
        out[name] = res
    return {
        "format_version": full["format_version"],
        "provider_schemas": {FQPN: {"resource_schemas": out}},
        "provider_versions": {FQPN: full["provider_versions"][FQPN]},
    }


def render(doc):
    return json.dumps(doc, indent=1, sort_keys=True) + "\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()
    text = render(build())
    if args.check:
        with open(OUT) as fh:
            if fh.read() != text:
                print("FAIL: %s is out of date; re-run extract-bridge-fixture.py" % OUT, file=sys.stderr)
                return 1
        print("OK: fixture matches the schema")
        return 0
    with open(OUT, "w") as fh:
        fh.write(text)
    print("wrote %s (%d resources)" % (OUT, len(RESOURCES)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
